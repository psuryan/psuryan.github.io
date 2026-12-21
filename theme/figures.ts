/**
 * Interactive figures are plain HTML files in content/figures/, each in its own iframe so its code
 * cannot clash with the page. This hands every figure the site's colours and fonts, tells it when
 * the reader switches between light and dark, and gives the frame the height the figure needs.
 *
 * Inside a figure: use var(--bg), var(--accent), … and, if you paint on a canvas, repaint on the
 * document's "themechange" event.
 */
const VARS = [
  "bg",
  "surface",
  "tint",
  "border",
  "text",
  "text2",
  "muted",
  "accent",
  "accent2",
  "hl",
  "font",
]

export function syncFigures() {
  for (const frame of document.querySelectorAll<HTMLIFrameElement>("figure.interactive iframe")) {
    let sizes: ResizeObserver | undefined

    const paint = () => {
      const doc = frame.contentDocument
      if (!doc?.documentElement) return
      const css = getComputedStyle(document.documentElement)
      for (const v of VARS)
        doc.documentElement.style.setProperty(`--${v}`, css.getPropertyValue(`--${v}`))
      const theme = document.documentElement.getAttribute("saved-theme") ?? "light"
      doc.documentElement.dataset.theme = theme
      doc.documentElement.style.colorScheme = theme
      doc.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }))
    }
    const ready = () => {
      const doc = frame.contentDocument
      if (!doc?.body || doc.URL === "about:blank") return
      paint()
      const fit = () =>
        (frame.style.height = `${Math.ceil(doc.body.getBoundingClientRect().height)}px`)
      sizes?.disconnect()
      sizes = new ResizeObserver(fit)
      sizes.observe(doc.body)
      fit()
    }

    frame.addEventListener("load", ready)
    document.addEventListener("themechange", paint)
    if (frame.contentDocument?.readyState === "complete") ready()
    window.addCleanup(() => {
      sizes?.disconnect()
      frame.removeEventListener("load", ready)
      document.removeEventListener("themechange", paint)
    })
  }
}
