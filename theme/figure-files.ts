import fs from "node:fs/promises"
import path from "node:path"
import type { QuartzEmitterPlugin } from "../quartz/plugins/types"
import { slugifyFilePath, type FilePath } from "../quartz/util/path"

const oldAddresses = [
  ["productivity/2020/12/05/Tiddlywiki", "/tiddlywiki.html"],
]

/**
 * Copies the figures to the site with their .html extension. The engine's own copy drops it, and
 * GitHub Pages would then offer the figure as a download instead of showing it.
 *
 * Also writes the old blog's addresses that an alias in a post cannot, because aliases are lowercased.
 */
export const FigureFiles: QuartzEmitterPlugin = () => ({
  name: "FigureFiles",
  async emit(ctx) {
    const written: FilePath[] = []
    for (const file of ctx.allFiles) {
      if (!file.endsWith(".html")) continue
      const slug = slugifyFilePath(file as FilePath).replace(/\.html$/, "")
      const dest = path.join(ctx.argv.output, `${slug}.html`) as FilePath
      await fs.mkdir(path.dirname(dest), { recursive: true })
      await fs.copyFile(path.join(ctx.argv.directory, file), dest)
      written.push(dest)
    }
    for (const [old, page] of oldAddresses) {
      const dest = path.join(ctx.argv.output, old, "index.html") as FilePath
      await fs.mkdir(path.dirname(dest), { recursive: true })
      await fs.writeFile(
        dest,
        `<!DOCTYPE html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${page}"><meta http-equiv="refresh" content="0; url=${page}">\n`,
      )
      written.push(dest)
    }
    return written
  },
})
