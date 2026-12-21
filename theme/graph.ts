/**
 * The concept graph: squircle dots, drag, zoom, hover to see neighbours, click to open.
 * Reads the engine's content index, so it always matches the links in the notes.
 */
type Entry = { title: string; links?: string[]; note?: boolean; labels?: string[] }
type Node = {
  id: string
  title: string
  x: number
  y: number
  vx: number
  vy: number
  r: number
  map: boolean
}
declare const fetchData: Promise<Record<string, Entry>>

const strip = (s: string) => s.replace(/^\/+|\/+$/g, "")

export async function drawGraphs() {
  const boxes = [...document.querySelectorAll<HTMLElement>(".inv-graph")]
  if (boxes.length === 0) return
  // Register before waiting: the reader may have left the page by the time the index arrives.
  let gone = false
  const stops: (() => void)[] = []
  window.addCleanup(() => {
    gone = true
    stops.forEach((stop) => stop())
  })
  const index = await fetchData
  if (gone) return
  const here = document.body.dataset.slug ?? "index"
  for (const box of boxes) stops.push(draw(box, index, here))
}

function draw(box: HTMLElement, index: Record<string, Entry>, here: string): () => void {
  const ids = new Set(Object.keys(index).filter((id) => index[id].note))
  const pairs = new Map<string, [string, string]>()
  for (const id of ids)
    for (const l of index[id].links ?? []) {
      const other = strip(l)
      if (other !== id && ids.has(other)) pairs.set([id, other].sort().join("|"), [id, other])
    }
  let links = [...pairs.values()]
  const local = box.dataset.scope === "local"
  let keep = ids
  if (local) {
    keep = new Set([here])
    for (const [a, b] of links) {
      if (a === here) keep.add(b)
      if (b === here) keep.add(a)
    }
    links = links.filter(([a, b]) => keep.has(a) && keep.has(b))
  }

  const degree = new Map<string, number>()
  for (const l of links) for (const id of l) degree.set(id, (degree.get(id) ?? 0) + 1)
  const list = [...keep].sort()
  const nodes: Node[] = list.map((id, i) => {
    // Start on a spiral so the layout is the same on every visit.
    const a = i * 2.4
    const d = 18 * Math.sqrt(i + 0.5)
    return {
      id,
      title: index[id]?.title ?? id,
      x: Math.cos(a) * d * 1.6,
      y: Math.sin(a) * d,
      vx: 0,
      vy: 0,
      r: (local ? 4.5 : 5) + Math.min(6, Math.sqrt(degree.get(id) ?? 0) * 1.5),
      map: index[id]?.labels?.includes("map") ?? false,
    }
  })
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const edges = links.map(([a, b]) => [byId.get(a)!, byId.get(b)!] as const)
  const near = new Map(nodes.map((n) => [n, new Set<Node>([n])]))
  for (const [a, b] of edges) (near.get(a)!.add(b), near.get(b)!.add(a))

  const reach = local ? 62 : 105
  const push = local ? 900 : 3200
  function tick(heat: number) {
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j]
        const dx = a.x - b.x
        const dy = (a.y - b.y) * 1.5 // boxes are wide, so spread sideways
        const d2 = Math.max(60, dx * dx + dy * dy)
        const f = (push * heat) / d2 / Math.sqrt(d2)
        a.vx += dx * f
        a.vy += dy * f
        b.vx -= dx * f
        b.vy -= dy * f
      }
      a.vx -= a.x * 0.012 * heat
      a.vy -= a.y * 0.03 * heat
    }
    for (const [a, b] of edges) {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1
      const f = ((d - reach) / d) * 0.06 * heat
      a.vx += dx * f
      a.vy += dy * f
      b.vx -= dx * f
      b.vy -= dy * f
    }
    for (const n of nodes) {
      if (n !== held) {
        n.x += n.vx
        n.y += n.vy
      }
      n.vx *= 0.6
      n.vy *= 0.6
    }
  }

  box.replaceChildren()
  const canvas = document.createElement("canvas")
  canvas.setAttribute("role", "img")
  canvas.setAttribute(
    "aria-label",
    local
      ? `Notes linked to this one: ${nodes
          .filter((n) => n.id !== here)
          .map((n) => n.title)
          .join(", ")}`
      : "Graph of all notes and the links between them",
  )
  canvas.tabIndex = -1
  box.append(canvas)
  const g = canvas.getContext("2d")!
  let held: Node | undefined
  let hover: Node | undefined
  let view = { x: 0, y: 0, k: 1 }
  let touched = false
  let heat = 0
  let raf = 0

  function fit() {
    const pad = local ? 26 : 56
    const xs = nodes.map((n) => n.x)
    const ys = nodes.map((n) => n.y)
    const w = Math.max(...xs) - Math.min(...xs) || 1
    const h = Math.max(...ys) - Math.min(...ys) || 1
    const k = Math.min(1.5, (box.clientWidth - pad * 2) / w, (box.clientHeight - pad * 1.4) / h)
    view = {
      k,
      x: (-k * (Math.max(...xs) + Math.min(...xs))) / 2,
      y: (-k * (Math.max(...ys) + Math.min(...ys))) / 2 - (local ? 4 : 8),
    }
  }

  function squircle(x: number, y: number, r: number) {
    g.beginPath()
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * Math.PI * 2
      const c = Math.cos(t)
      const s = Math.sin(t)
      g.lineTo(
        x + Math.sign(c) * Math.sqrt(Math.abs(c)) * r,
        y + Math.sign(s) * Math.sqrt(Math.abs(s)) * r,
      )
    }
    g.closePath()
  }

  function render() {
    const css = getComputedStyle(document.documentElement)
    const v = (n: string) => css.getPropertyValue(`--${n}`).trim()
    const dpr = window.devicePixelRatio || 1
    const W = box.clientWidth
    const H = box.clientHeight
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, W, H)
    const X = (n: Node) => W / 2 + view.x + n.x * view.k
    const Y = (n: Node) => H / 2 + view.y + n.y * view.k
    const lit = hover && near.get(hover)!
    for (const [a, b] of edges) {
      const on = hover && (a === hover || b === hover)
      g.strokeStyle = on ? v("accent") : v("muted")
      g.globalAlpha = on ? 1 : hover ? 0.12 : 0.3
      g.lineWidth = 1.2
      g.beginPath()
      g.moveTo(X(a), Y(a))
      g.lineTo(X(b), Y(b))
      g.stroke()
    }
    const size = local ? 11 : 13
    g.font = `${size}px ${v("font")}`
    g.textAlign = "center"
    g.textBaseline = "top"
    const taken: [number, number, number, number][] = []
    const order = [...nodes].sort((a, b) => Number(b === hover) - Number(a === hover) || b.r - a.r)
    for (const n of [...order].reverse()) {
      g.globalAlpha = lit && !lit.has(n) ? 0.3 : 1
      g.fillStyle = n.id === here || n === hover || (!local && n.map) ? v("accent") : v("muted")
      squircle(X(n), Y(n), n.r)
      g.fill()
    }
    // Labels: the most connected notes first, and only where they do not overlap another label.
    for (const n of order) {
      if (local && n !== hover) continue // too small for all of them: point at a dot to read it
      const text = n.title.length > 34 ? n.title.slice(0, 32) + "…" : n.title
      const w = g.measureText(text).width
      const x = Math.min(W - w / 2 - 6, Math.max(w / 2 + 6, X(n)))
      const y = Y(n) + n.r + 5
      const clash = taken.some(
        ([a, b, c, d]) => x - w / 2 < c + 4 && x + w / 2 > a - 4 && y < d && y + size > b,
      )
      if (clash || y + size > H) continue
      taken.push([x - w / 2, y, x + w / 2, y + size])
      g.globalAlpha = lit && !lit.has(n) ? 0.25 : 1
      g.fillStyle = n === hover ? v("text") : v("text2")
      g.fillText(text, x, y)
    }
    g.globalAlpha = 1
  }

  function frame() {
    raf = 0
    if (heat > 0.02) {
      tick(heat)
      heat *= 0.96
      if (!touched) fit()
      raf = requestAnimationFrame(frame)
    }
    render()
  }
  const wake = (h = 0) => {
    heat = Math.max(heat, h)
    if (!raf) raf = requestAnimationFrame(frame)
  }

  const at = (e: PointerEvent | WheelEvent) => {
    const b = canvas.getBoundingClientRect()
    return { x: e.clientX - b.left - b.width / 2, y: e.clientY - b.top - b.height / 2 }
  }
  const find = (p: { x: number; y: number }) => {
    let best: Node | undefined
    let dist = 18
    for (const n of nodes) {
      const d = Math.hypot(p.x - view.x - n.x * view.k, p.y - view.y - n.y * view.k) - n.r
      if (d < dist) ((dist = d), (best = n))
    }
    return best
  }
  let start: { x: number; y: number; vx: number; vy: number } | undefined
  let moved = false
  canvas.onpointerdown = (e) => {
    const p = at(e)
    held = find(p)
    start = { ...p, vx: view.x, vy: view.y }
    moved = false
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    const p = at(e)
    if (start) {
      if (Math.hypot(p.x - start.x, p.y - start.y) > 4) moved = touched = true
      if (!moved) return
      if (held) {
        held.x = (p.x - view.x) / view.k
        held.y = (p.y - view.y) / view.k
        wake(0.4)
      } else {
        view.x = start.vx + p.x - start.x
        view.y = start.vy + p.y - start.y
        wake()
      }
      return
    }
    const n = find(p)
    if (n !== hover) {
      hover = n
      canvas.style.cursor = n ? "pointer" : "grab"
      wake()
    }
  }
  canvas.onpointerup = () => {
    const open = !moved && held && held.id !== here ? held : undefined
    held = start = undefined
    if (open) {
      const root = document.body.dataset.basepath ?? ""
      void window.spaNavigate(new URL(`${root}/${open.id}`, location.origin))
    }
  }
  canvas.onpointercancel = () => (held = start = undefined)
  canvas.onpointerleave = () => {
    if (!start && hover) ((hover = undefined), wake())
  }
  canvas.addEventListener(
    "wheel",
    (e) => {
      // Plain scrolling still scrolls the page; pinch or ⌘/Ctrl + wheel zooms the graph.
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const p = at(e)
      const k = Math.min(4, Math.max(0.2, view.k * Math.exp(-e.deltaY * 0.01)))
      view.x = p.x - ((p.x - view.x) / view.k) * k
      view.y = p.y - ((p.y - view.y) / view.k) * k
      view.k = k
      touched = true
      wake()
    },
    { passive: false },
  )
  canvas.ondblclick = () => {
    touched = false
    fit()
    wake()
  }

  // Settle before the first paint, so the graph does not wobble into place.
  for (let i = 0, h = 1; i < 260; i++, h *= 0.985) tick(h)
  if (nodes.length > 2) {
    // Use the width of the box.
    const span = (v: number[]) => Math.max(...v) - Math.min(...v) || 1
    const want = box.clientWidth / box.clientHeight
    const have = span(nodes.map((n) => n.x)) / span(nodes.map((n) => n.y))
    const stretch = Math.min(1.8, Math.max(1, want / have))
    for (const n of nodes) n.x *= stretch
  }
  fit()
  render()
  const repaint = () => wake()
  const resize = new ResizeObserver(() => {
    if (!touched) fit()
    wake()
  })
  resize.observe(box)
  document.addEventListener("themechange", repaint)
  return () => {
    cancelAnimationFrame(raf)
    resize.disconnect()
    document.removeEventListener("themechange", repaint)
  }
}
