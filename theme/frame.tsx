import type { PageFrame, PageFrameProps } from "../quartz/components/frames"
import type { QuartzPluginData } from "../quartz/plugins/vfile"
import { resolveRelative, simplifySlug, type FullSlug } from "../quartz/util/path"
import { isNoteSlug } from "./is-note"
import { settings } from "./settings"

type Note = QuartzPluginData

const labelsOf = (f: Note): string[] => {
  const l = (f.frontmatter as Record<string, unknown> | undefined)?.labels
  return Array.isArray(l) ? l.map(String) : typeof l === "string" ? [l] : []
}
const titleOf = (f: Note) => f.frontmatter?.title ?? f.slug ?? ""
const dateOf = (f: Note) => f.dates?.created?.getTime() ?? 0

const DateOf = ({ note }: { note: Note }) => {
  const d = note.dates?.created
  if (!d) return null
  return (
    <time datetime={d.toISOString().slice(0, 10)}>
      {d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })}
    </time>
  )
}

const notesIn = (all: Note[]) =>
  all
    .filter((f) => isNoteSlug(f.slug ?? "index") && !(f as { unlisted?: boolean }).unlisted)
    .sort(
      (a, b) =>
        dateOf(b) - dateOf(a) ||
        Number(labelsOf(b).includes("map")) - Number(labelsOf(a).includes("map")) ||
        titleOf(a).localeCompare(titleOf(b)),
    )

/** The map that lists this note, which the header names after the site. */
const parentOf = (page: Note, notes: Note[]) => {
  if (labelsOf(page).includes("map")) return undefined
  const here = simplifySlug(page.slug!)
  return notes.find((n) => labelsOf(n).includes("map") && n.links?.includes(here))
}

/** How many pairs of notes are linked, in either direction. */
const linkCount = (notes: Note[]) => {
  const slugs = new Set(notes.map((n) => simplifySlug(n.slug!)))
  const pairs = new Set<string>()
  for (const n of notes) {
    const from = simplifySlug(n.slug!)
    for (const l of n.links ?? [])
      if (l !== from && slugs.has(l)) pairs.add([from, l].sort().join("|"))
  }
  return pairs.size
}

const Chips = ({ labels }: { labels: string[] }) => (
  <>
    {labels.map((l) => (
      <span class="chip">{l}</span>
    ))}
  </>
)

export const InvariantFrame: PageFrame = {
  name: "invariant",
  render({
    componentData,
    header,
    beforeBody,
    pageBody: Content,
    afterBody,
    right,
  }: PageFrameProps) {
    const page = componentData.fileData
    const slug = page.slug as FullSlug
    const site = componentData.cfg.pageTitle
    const notes = notesIn(componentData.allFiles)
    const isHome = slug === "index"
    const isNote = isNoteSlug(slug)

    // The 404 page is served at any depth, so it needs links from the root.
    const root =
      slug === "404" ? "/" : isHome ? "./" : "../".repeat(slug.split("/").length - 1) || "./"
    const to = (target: string) => (isHome && target.startsWith("#") ? target : root + target)
    const link = (f: Note) => (slug === "404" ? `/${f.slug}` : resolveRelative(slug, f.slug!))

    const parent = isNote ? parentOf(page, notes) : undefined
    const here = simplifySlug(slug)
    const others = notes.filter((n) => n.slug !== slug)
    const linked = others.some(
      (n) => n.links?.includes(here) || page.links?.includes(simplifySlug(n.slug!)),
    )
    const showGraph = linkCount(notes) >= settings.graphMinLinks
    const maps = notes.filter((n) => labelsOf(n).includes("map"))
    const tags = isNote ? (page.frontmatter?.tags ?? []) : []

    return (
      <div class="inv" data-kind={isHome ? "home" : isNote ? "note" : "page"}>
        <a class="skip" href="#content">
          Skip to content
        </a>
        <header class="inv-header">
          <div class="inv-path">
            <a class="wordmark" href={root}>
              {site}
            </a>
            {parent && (
              <>
                <span class="sep" aria-hidden="true">
                  /
                </span>
                <a href={link(parent)}>{titleOf(parent)}</a>
              </>
            )}
          </div>
          <nav aria-label="Main">
            {settings.nav
              .filter((n) => showGraph || n.to !== "#graph")
              .map((n) => {
                const current =
                  n.to === "about/"
                    ? slug === "about/index"
                    : n.to === "#concepts" && (isHome || isNote)
                return (
                  <a href={to(n.to)} aria-current={current ? "page" : undefined}>
                    {n.text}
                  </a>
                )
              })}
          </nav>
          <div class="inv-tools">
            {header.map((C) => (
              <C {...componentData} />
            ))}
          </div>
        </header>

        <div class="inv-body">
          <main id="content">
            <div class="popover-hint">
              <h1 class="article-title">{isHome ? site : titleOf(page)}</h1>
              {isNote && page.frontmatter?.subtitle && (
                <p class="article-subtitle">{String(page.frontmatter.subtitle)}</p>
              )}
              {isNote && (
                <div class="note-meta">
                  <DateOf note={page} />
                  <Chips labels={labelsOf(page)} />
                  {tags.map((t) => (
                    <a class="tag" href={to(`tags/${t}`)}>
                      #{t}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {beforeBody.map((C) => (
              <C {...componentData} />
            ))}
            <Content {...componentData} />
            {isHome && (
              <>
                <section id="concepts">
                  <h2 class="eyebrow">Recent</h2>
                  <ul class="recent">
                    {notes.slice(0, settings.recentLimit).map((n) => (
                      <li>
                        <a class="internal" href={link(n)}>
                          {titleOf(n)}
                        </a>
                        <DateOf note={n} />
                        {n.frontmatter?.description && <p>{n.frontmatter.description}</p>}
                        {labelsOf(n).length > 0 && (
                          <div class="chips">
                            <Chips labels={labelsOf(n)} />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
                {showGraph && (
                  <section id="graph">
                    <h2 class="eyebrow">The graph</h2>
                    <div class="inv-graph" data-scope="all" />
                  </section>
                )}
              </>
            )}
            {afterBody.map((C) => (
              <C {...componentData} />
            ))}
          </main>
          {isNote && (
            <aside aria-label="About this note">
              {maps.length > 0 && (
                <section class="maps">
                  <h2 class="eyebrow">Concepts</h2>
                  {maps.slice(0, 8).map((m) => (
                    <a
                      href={link(m)}
                      aria-current={m.slug === slug || m.slug === parent?.slug ? "true" : undefined}
                    >
                      {titleOf(m)}
                    </a>
                  ))}
                </section>
              )}
              {linked && (
                <section>
                  <h2 class="eyebrow">Local graph</h2>
                  <div class="inv-graph" data-scope="local" />
                </section>
              )}
              {right.map((C) => (
                <C {...componentData} />
              ))}
            </aside>
          )}
        </div>

        <footer class="inv-footer">
          <div>
            <span>© {settings.owner}</span>
            <span class="links">
              {settings.footer.map((f) => (
                <a href={f.href ?? to(f.to!)} data-router-ignore={f.to ? "" : undefined}>
                  {f.text}
                </a>
              ))}
            </span>
          </div>
        </footer>
      </div>
    )
  },
}
