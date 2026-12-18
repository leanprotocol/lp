"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import * as C from "@/content/home-v2"
import "./protocol-flow.css"

/**
 * Home page section 3 (in place of the explainer video since 18 Dec 2026):
 * the Lean Protocol as an animated flowchart.
 *
 * The blood test splits into three tracks, each ends in a consultation, the
 * three meet in root cause analysis, and that leads to the 6 months roadmap.
 * When the section scrolls into view, light runs down each track in turn and
 * every step lights up as it arrives; the story holds, then replays. Tapping
 * a step lights its whole path. Reduced motion shows the finished chart, still.
 *
 * The steps are rendered by React once; their lit / on classes, and the
 * connector paths (measured from the cards), are set by the script below, so
 * React never re-renders mid-animation. Styles: components/protocol-flow.css.
 * Copy and the tag price: content/home-v2.ts (protocolFlow).
 */

type Key = keyof typeof C.protocolFlow.steps
type Shape = "split" | "down" | "merge"

/* from, to, shape, stage (the order the light travels), track (1-3, 0 for the last link) */
const EDGES: Array<[Key, Key, Shape, number, number]> = [
  ["test", "panel", "split", 0, 1], ["test", "history", "split", 0, 2], ["test", "life", "split", 0, 3],
  ["panel", "doctor", "down", 1, 1], ["history", "coach", "down", 1, 2], ["life", "diet", "down", 1, 3],
  ["doctor", "root", "merge", 2, 1], ["coach", "root", "merge", 2, 2], ["diet", "root", "merge", 2, 3],
  ["root", "plan", "down", 3, 0],
]
/* Timeline in ms: the blood test lights, each stage travels in turn, all of it holds, then it loops. */
const STAGE: Array<[number, number]> = [[500, 1550], [1750, 2800], [3000, 4050], [4250, 5300]]
const HOLD = 8200
const FADE = 8900
const LOOP = 9300
const COMET = 70

const ROWS: Array<{ keys: Key[]; wide: boolean }> = [
  { keys: ["test"], wide: true },
  { keys: ["panel", "history", "life"], wide: false },
  { keys: ["doctor", "coach", "diet"], wide: false },
  { keys: ["root"], wide: true },
  { keys: ["plan"], wide: true },
]

const ICONS: Record<Key, ReactNode> = {
  test: (
    <>
      <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" />
      <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  panel: (
    <>
      <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
      <path d="M7 15h10" />
    </>
  ),
  history: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3v2h6V3M8.5 10h7M8.5 14h7M8.5 18h4" />
    </>
  ),
  life: <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />,
  doctor: (
    <>
      <path d="M6 3H5a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M9 15a6 6 0 0 0 12 0v-3" />
      <circle cx="21" cy="10" r="2" />
    </>
  ),
  coach: (
    <>
      <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8M8 12.5h5" />
    </>
  ),
  diet: (
    <>
      <path d="M12 7c-2-2.5-7-2-7 3.5C5 15 8 21 10.5 21c1 0 1-.6 1.5-.6s.5.6 1.5.6C16 21 19 15 19 10.5 19 5 14 4.5 12 7z" />
      <path d="M12 7c0-2 1-3.5 3-4" />
    </>
  ),
  root: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.9-3.9M8.5 11h5M11 8.5v5" />
    </>
  ),
  plan: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M8 14.5l2.5 2.5 5-5" />
    </>
  ),
}

type Api = { toggleFocus: (k: Key) => void; replay: () => void; togglePause: () => boolean }

export function ProtocolFlow() {
  const F = C.protocolFlow
  const shellRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const edgesRef = useRef<SVGGElement>(null)
  const api = useRef<Api | null>(null)
  const [paused, setPaused] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const shell = shellRef.current
    const chart = chartRef.current
    const svg = svgRef.current
    const gEdges = edgesRef.current
    if (!shell || !chart || !svg || !gEdges) return

    const NS = "http://www.w3.org/2000/svg"
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setStill(reduce)

    type EdgeEl = { g: SVGGElement; fill: SVGPathElement; comet: SVGPathElement; head: SVGCircleElement; len: number; stage: number; to: Key }
    let edges: EdgeEl[] = []
    let now0 = 0
    let t0 = 0
    let running = false
    let isPaused = false
    let started = false
    let focus: Key | null = null
    let raf = 0
    let alive = true // false once unmounted, so a late font-load callback draws nothing

    const node = (k: Key) => chart.querySelector<HTMLElement>(`[data-k="${k}"]`)!
    const nodes = () => Array.from(chart.querySelectorAll<HTMLElement>("[data-k]"))

    // Rounded right-angle route: down, across, down.
    const route = (x1: number, y1: number, x2: number, y2: number, my: number) => {
      if (Math.abs(x1 - x2) < 1) return `M${x1} ${y1} V${y2}`
      const s = Math.sign(x2 - x1)
      const r = Math.min(16, Math.abs(x2 - x1) / 2, my - y1, y2 - my)
      return `M${x1} ${y1} V${my - r} Q${x1} ${my} ${x1 + s * r} ${my} H${x2 - s * r} Q${x2} ${my} ${x2} ${my + r} V${y2}`
    }

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
    const clamp = (x: number) => Math.max(0, Math.min(1, x))
    const currentT = () => (reduce ? LOOP : !started ? 0 : isPaused ? t0 : performance.now() - now0)

    // Draw the state of the story at time t.
    function paint(t: number) {
      const fade = !reduce && t > HOLD ? clamp((t - HOLD) / (FADE - HOLD)) : 0
      const lit = new Set<Key>()
      if (reduce || (t >= 120 && t < FADE)) lit.add("test")
      for (const e of edges) {
        const [s, f] = STAGE[e.stage]
        const p = reduce ? 1 : ease(clamp((t - s) / (f - s)))
        e.fill.style.strokeDashoffset = String(e.len * (1 - p))
        e.fill.style.strokeOpacity = String(1 - fade)
        const moving = p > 0 && p < 1
        e.comet.style.opacity = moving ? "1" : "0"
        e.head.style.opacity = moving ? "1" : "0"
        if (moving) {
          const h = p * e.len
          e.comet.style.strokeDashoffset = String(COMET - h)
          const pt = e.fill.getPointAtLength(h)
          e.head.setAttribute("cx", String(pt.x))
          e.head.setAttribute("cy", String(pt.y))
        }
        const done = p >= 1 && fade < 0.5
        e.g.classList.toggle("pf-done", done)
        if (done) lit.add(e.to)
      }
      for (const n of nodes()) n.classList.toggle("pf-lit", lit.has(n.dataset.k as Key))
    }

    function draw() {
      const box = chart!.getBoundingClientRect()
      svg!.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`)
      const R = (k: Key) => {
        const b = node(k).getBoundingClientRect()
        return { l: b.left - box.left, w: b.width, cx: b.left - box.left + b.width / 2, top: b.top - box.top, bot: b.bottom - box.top }
      }
      gEdges!.replaceChildren()
      edges = EDGES.map(([a, b, shape, stage, tr]) => {
        const A = R(a)
        const B = R(b)
        const my = (A.bot + B.top) / 2
        // the three tracks enter root cause analysis side by side
        const x2 = shape === "merge" ? B.l + B.w * (tr === 1 ? 0.3 : tr === 2 ? 0.5 : 0.7) : shape === "down" ? A.cx : B.cx
        const d = route(A.cx, A.bot, x2, B.top - 4, my)
        const g = document.createElementNS(NS, "g")
        g.setAttribute("class", "pf-edge")
        g.dataset.a = a
        g.dataset.b = b
        const mk = (tag: string, cls: string) => {
          const el = document.createElementNS(NS, tag)
          el.setAttribute("class", cls)
          if (tag === "path") el.setAttribute("d", d)
          g.appendChild(el)
          return el
        }
        mk("path", "pf-trk")
        const fill = mk("path", "pf-fill") as SVGPathElement
        const comet = mk("path", "pf-comet") as SVGPathElement
        const head = mk("circle", "pf-head") as SVGCircleElement
        head.setAttribute("r", "3.6")
        gEdges!.appendChild(g)
        const len = fill.getTotalLength()
        fill.style.strokeDasharray = `${len} ${len}`
        comet.style.strokeDasharray = `${COMET} ${len + COMET}`
        return { g, fill, comet, head, len, stage, to: b }
      })
      paint(currentT())
      markFocus()
    }

    function frame() {
      if (!running) return
      if (!isPaused) {
        let t = performance.now() - now0
        if (t >= LOOP) {
          now0 = performance.now()
          t = 0
        }
        paint(t)
      }
      raf = requestAnimationFrame(frame)
    }
    function play(fromStart: boolean) {
      if (reduce) return
      if (fromStart) {
        now0 = performance.now()
        started = true
      }
      if (!running) {
        running = true
        raf = requestAnimationFrame(frame)
      }
    }
    function stop() {
      running = false
      cancelAnimationFrame(raf)
    }

    // Tap a step: light the whole path through it, dim the rest.
    const linked = (k: Key) => {
      const on = new Set<Key>([k])
      for (const dir of [0, 1] as const) {
        const q: Key[] = [k]
        while (q.length) {
          const cur = q.shift()!
          for (const e of EDGES) {
            const from = e[dir]
            const to = e[1 - dir] as Key
            if (from === cur && !on.has(to)) {
              on.add(to)
              q.push(to)
            }
          }
        }
      }
      return on
    }
    function markFocus() {
      const on = focus ? linked(focus) : null
      chart!.classList.toggle("pf-focus", !!focus)
      for (const n of nodes()) {
        const k = n.dataset.k as Key
        n.classList.toggle("pf-on", !!on && on.has(k))
        n.setAttribute("aria-pressed", String(focus === k))
      }
      for (const e of edges) {
        const a = e.g.dataset.a as Key
        const b = e.g.dataset.b as Key
        e.g.classList.toggle("pf-on", !!on && on.has(a) && on.has(b))
      }
    }

    api.current = {
      toggleFocus(k) {
        focus = focus === k ? null : k
        markFocus()
      },
      replay() {
        focus = null
        markFocus()
        if (isPaused) api.current?.togglePause()
        play(true)
      },
      togglePause() {
        isPaused = !isPaused
        if (isPaused) t0 = performance.now() - now0
        else now0 = performance.now() - t0
        shell!.classList.toggle("pf-paused", isPaused)
        setPaused(isPaused)
        return isPaused
      },
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focus) {
        focus = null
        markFocus()
      }
    }
    document.addEventListener("keydown", onKey)

    // Start the story when the section comes into view; rest while it is off screen.
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) play(!started)
        else stop()
      },
      { threshold: 0.3 },
    )
    io.observe(chart)
    const ro = new ResizeObserver(draw)
    ro.observe(chart)
    document.fonts?.ready.then(() => alive && draw())

    return () => {
      alive = false
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("keydown", onKey)
      api.current = null
    }
  }, [])

  const tagPrice = `\u20B9${F.priceTag.toLocaleString("en-IN")}`

  return (
    <section id={F.id} className="bg-lp-bg px-4 pb-[clamp(56px,8vw,96px)] pt-[clamp(48px,7vw,80px)]">
      <div className="mx-auto max-w-[1080px]">
        <div className="mb-[clamp(20px,3vw,30px)] flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h2 className="m-0 font-extrabold leading-[1.05] tracking-[-0.03em] text-lp-dark" style={{ fontSize: "clamp(30px,4vw,54px)" }}>
              {F.headingLead}{" "}
              <span className="font-serif italic tracking-normal text-lp-green">{F.headingAccent}</span>
            </h2>
            <p className="m-0 mt-2 text-[16px] text-lp-dark/60">{F.sub}</p>
          </div>
          {!still && (
            <div className="flex gap-2.5">
              <button type="button" className="pf-btn" onClick={() => api.current?.replay()}>
                {F.replay}
              </button>
              <button
                type="button"
                className="pf-btn"
                aria-pressed={paused}
                onClick={() => setPaused(api.current?.togglePause() ?? false)}
              >
                {paused ? F.play : F.pause}
              </button>
            </div>
          )}
        </div>

        <figure className="m-0">
          <div ref={shellRef} className="pf-shell">
            <i className="pf-cn pf-tl" />
            <i className="pf-cn pf-bl" />
            <i className="pf-cn pf-br" />
            <span className="pf-eyelet" aria-hidden="true" />
            <div className="pf-tag" role="img" aria-label={`Price: ${tagPrice}`}>
              <svg viewBox="0 0 110 164">
                <defs>
                  <linearGradient id="pf-gold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#DECB97" />
                    <stop offset=".5" stopColor="#C9A84C" />
                    <stop offset="1" stopColor="#A69047" />
                  </linearGradient>
                  <linearGradient id="pf-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#F9F7F2" />
                    <stop offset=".5" stopColor="#C9A84C" />
                    <stop offset="1" stopColor="#837941" />
                  </linearGradient>
                  <linearGradient id="pf-gleam" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#F9F7F2" stopOpacity="0" />
                    <stop offset=".5" stopColor="#F9F7F2" stopOpacity=".55" />
                    <stop offset="1" stopColor="#F9F7F2" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="pf-tagclip">
                    <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" />
                  </clipPath>
                </defs>
                <path d="M55 1 C49 17 47 36 55 56" fill="none" stroke="#F9F7F2" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M55 1 C61 15 63 38 55 56" fill="none" stroke="#A8BEB7" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M30 40 H80 L106 66 V152 Q106 160 98 160 H12 Q4 160 4 152 V66 Z" fill="url(#pf-gold)" />
                <g clipPath="url(#pf-tagclip)">
                  <rect className="pf-shine" x="10" y="20" width="44" height="170" fill="url(#pf-gleam)" style={{ transformBox: "view-box" }} />
                </g>
                <path d="M32.5 46 H77.5 L100 68 V150 Q100 154 96 154 H14 Q10 154 10 150 V68 Z" fill="none" stroke="#193231" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="3.5 3" />
                <circle cx="55" cy="58" r="10" fill="none" stroke="url(#pf-ring)" strokeWidth="3.4" />
                <circle cx="55" cy="58" r="6.8" fill="#193231" />
                <text x="55" y="114" textAnchor="middle" fontWeight="800" fontSize="27" letterSpacing="-.6" fill="#F9F7F2" fillOpacity=".45">
                  {tagPrice}
                </text>
                <text x="55" y="113" textAnchor="middle" fontWeight="800" fontSize="27" letterSpacing="-.6" fill="#193231">
                  {tagPrice}
                </text>
                <line x1="26" y1="128" x2="84" y2="128" stroke="#193231" strokeOpacity=".5" strokeWidth="1.3" />
              </svg>
            </div>

            <div ref={chartRef} className="pf-chart" role="group" aria-label={F.headingLead + " " + F.headingAccent}>
              <svg ref={svgRef} className="pf-lines" aria-hidden="true">
                <defs>
                  <filter id="pf-glow" filterUnits="userSpaceOnUse" x="-200" y="-200" width="5000" height="8000">
                    <feGaussianBlur stdDeviation="3.2" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <marker id="pf-mdim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto">
                    <path d="M0 0 L10 5 L0 10 Z" fill="rgba(201,168,76,.5)" />
                  </marker>
                  <marker id="pf-mgold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                    <path d="M0 0 L10 5 L0 10 Z" fill="#C9A84C" />
                  </marker>
                </defs>
                <g ref={edgesRef} />
              </svg>

              {ROWS.flatMap((row) =>
                row.keys.map((k) => (
                  <button
                    key={k}
                    id={`pf-${k}`}
                    data-k={k}
                    type="button"
                    aria-pressed="false"
                    className={row.wide ? "pf-node pf-wide" : "pf-node"}
                    onClick={() => api.current?.toggleFocus(k)}
                  >
                    <span className="pf-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {ICONS[k]}
                      </svg>
                    </span>
                    {F.steps[k]}
                  </button>
                )),
              )}
            </div>
          </div>
          <figcaption className="sr-only">{F.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
