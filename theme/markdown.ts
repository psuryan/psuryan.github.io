import type { Element, ElementContent, Root } from "hast"
import { SKIP, visit } from "unist-util-visit"
import type { VFile } from "vfile"
import type { QuartzTransformerPlugin } from "../quartz/plugins/types"
// @ts-ignore bundled to a string by the engine's inline-script loader
import clientScript from "./client.inline"
import { isNoteSlug } from "./is-note"
import { pathToRoot, type FullSlug } from "../quartz/util/path"

/**
 * Additions to ordinary Obsidian Markdown:
 *
 *   ![[figures/name.html|Caption]]   an interactive figure, on a line of its own
 *   ![[figures/name.html#part|Caption]]   the same, opened at "#part" (or "?view=…#part")
 *   [text](figures/name.html?view=…)  a link to a figure, opened in its own tab
 *   $$ … $$ on one line                   display maths, as in Obsidian
 *   text[^1] … [^1]: note            a footnote, shown as a sidenote where there is room
 */
export const InvariantMarkdown: QuartzTransformerPlugin = () => ({
  name: "InvariantMarkdown",
  textTransform(_ctx, src) {
    return mapOutsideCode(src, (line) =>
      // the Markdown parser needs the $$ of display maths on lines of their own
      line
        .replace(/^(\s*)\$\$((?:(?!\$\$).)+)\$\$\s*$/, "$1$$$$\n$1$2\n$1$$$$")
        .replace(
          /^!\[\[([^\]|#?]+\.html)((?:\?[^\]|#]*)?(?:#[^\]|]*)?)(?:\|(.*))?\]\]\s*$/,
          (_m, file: string, part: string, caption?: string) => {
            const title = (caption ?? "Interactive figure")
              .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
              .replace(/[<>"&$*_`]/g, "")
            const cap = caption ? `<figcaption>\n\n${caption}\n\n</figcaption>` : ""
            return `\n<figure class="interactive"><iframe data-figure="${attr(file.trim() + part)}" title="${title}"></iframe>${cap}</figure>\n`
          },
        )
        // the engine would turn "?view=a&b=c" into part of a page name, so these skip its link handling
        .replace(
          /\[([^\]]+)\]\(\/?((?:figures|attachments|files)\/[^)\s]+\.html(?:[?#][^)\s]*)?)\)/g,
          (_m, text: string, target: string) =>
            `<a data-figure-link="${attr(target)}" target="_blank" rel="noopener">${text}</a>`,
        ),
    )
  },
  htmlPlugins(ctx) {
    return [
      () => (tree: Root, file: VFile) => {
        addSidenotes(tree)
        finishFigures(tree, file, ctx.allFiles)
      },
    ]
  },
  // The graph needs to know which pages are notes and which of them are maps.
  extendContentIndex({ fileData }) {
    const labels = (fileData.frontmatter as Record<string, unknown> | undefined)?.labels
    return {
      note: isNoteSlug(fileData.slug ?? "index"),
      ...(labels ? { labels: [labels].flat() } : {}),
    }
  },
  externalResources() {
    return {
      js: [
        {
          script: clientScript,
          loadTime: "afterDOMReady",
          contentType: "inline",
          moduleType: "module",
        },
      ],
    }
  },
})

const attr = (s: string) => s.replace(/&amp;/g, "&").replace(/&/g, "&amp;").replace(/"/g, "&quot;")

function mapOutsideCode(src: string, fn: (line: string) => string): string {
  let fence: string | undefined
  return src
    .split("\n")
    .map((line) => {
      const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1]
      if (mark) {
        if (!fence) fence = mark
        else if (mark[0] === fence[0] && mark.length >= fence.length) fence = undefined
        return line
      }
      return fence ? line : fn(line)
    })
    .join("\n")
}

/** Puts a copy of each footnote next to its reference; CSS decides which of the two shows. */
function addSidenotes(tree: Root) {
  const notes = new Map<string, ElementContent[]>()
  visit(tree, "element", (el: Element) => {
    if (
      el.tagName === "li" &&
      typeof el.properties?.id === "string" &&
      /fn-/.test(el.properties.id)
    ) {
      notes.set(el.properties.id, inline(structuredClone(el.children)))
      return SKIP
    }
  })
  if (notes.size === 0) return
  visit(tree, "element", (el: Element, index, parent) => {
    if (el.tagName !== "sup" || index === undefined || !parent) return
    const ref = el.children.find(
      (c): c is Element => c.type === "element" && c.properties?.dataFootnoteRef !== undefined,
    )
    const body = notes.get(String(ref?.properties.href ?? "").slice(1))
    if (!ref || !body) return
    // Obsidian writes [1]; a plain superscript 1 is quieter.
    const number = ref.children
      .map((c) => (c.type === "text" ? c.value : ""))
      .join("")
      .replace(/[[\]]/g, "")
    ref.children = [{ type: "text", value: number }]
    parent.children.splice(index + 1, 0, {
      type: "element",
      tagName: "span",
      properties: { className: ["sidenote"], role: "note" },
      children: [
        {
          type: "element",
          tagName: "span",
          properties: { className: ["sidenote-number"] },
          children: [{ type: "text", value: number }],
        },
        { type: "text", value: " " },
        ...structuredClone(body),
      ],
    })
    return index + 2
  })
}

/** A sidenote sits inside a paragraph, so its own paragraphs become spans. */
function inline(nodes: ElementContent[]): ElementContent[] {
  return nodes.flatMap((n): ElementContent[] => {
    if (n.type !== "element") return n.type === "text" && !n.value.trim() ? [] : [n]
    if (n.properties?.dataFootnoteBackref !== undefined) return []
    if (n.tagName === "p" || n.tagName === "div") {
      n.tagName = "span"
      n.properties = { className: ["sidenote-p"] }
    }
    delete n.properties?.id
    n.children = inlineKeepSpace(n.children)
    return [n]
  })
}
const inlineKeepSpace = (nodes: ElementContent[]) =>
  nodes.filter((n) => !(n.type === "element" && n.properties?.dataFootnoteBackref !== undefined))

/** Points figures and figure links at their files, relative to the page. */
function finishFigures(tree: Root, file: VFile, allFiles: readonly string[]) {
  const known = new Set(allFiles.filter((f) => f.endsWith(".html")).map((f) => f.toLowerCase()))
  const root = pathToRoot((file.data.slug ?? "index") as FullSlug)
  visit(tree, "element", (el: Element) => {
    const attr = el.tagName === "iframe" ? "dataFigure" : el.tagName === "a" ? "dataFigureLink" : ""
    const target = attr ? el.properties?.[attr] : undefined
    if (typeof target !== "string") return
    const href = `${root}/${encodeURI(target).replace(/%25/g, "%")}`
    if (el.tagName === "iframe") el.properties.src = href
    else el.properties.href = href
    const name = decodeURI(target.replace(/[?#].*$/, "")).toLowerCase()
    if (!known.has(name)) console.warn(`\n⚠ ${file.data.relativePath}: "${name}" is not in content/`)
  })
}
