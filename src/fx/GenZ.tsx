import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUp } from 'lucide-react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ───────── Scramble: text decodes from glyphs when it scrolls into view ───────── */
const GLYPHS = '!<>-_\\/[]{}=+*^?#01アイウ'

export function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [out, setOut] = useState(text)

  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now(), dur = 900
      const tick = (t: number) => {
        const k = Math.min(1, (t - start) / dur)
        const done = Math.floor(k * text.length)
        setOut(text.split('').map((ch, i) => (i < done || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [text])

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  )
}

/* ───────── Sticker: tilted, draggable badge. Drag it anywhere; double-click snaps it back ───────── */
type Tone = 'ice' | 'aqua' | 'outline'
export function Sticker({ children, tone = 'ice', rotate = -6, className = '', style }: {
  children: React.ReactNode; tone?: Tone; rotate?: number; className?: string; style?: CSSProperties
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)
  const [dragging, setDragging] = useState(false)

  const apply = (lift: boolean) => {
    const el = ref.current
    if (el) el.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) rotate(${lift ? rotate / 2 : rotate}deg) scale(${lift ? 1.12 : 1})`
  }
  useEffect(() => apply(dragging))

  return (
    <span
      ref={ref}
      data-cursor="drag"
      className={`sticker sticker-${tone} ${dragging ? 'is-dragging' : ''} ${className}`}
      style={style}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.current.x, oy: pos.current.y }
        setDragging(true)
        apply(true)
      }}
      onPointerMove={(e) => {
        if (!drag.current) return
        pos.current = { x: drag.current.ox + e.clientX - drag.current.sx, y: drag.current.oy + e.clientY - drag.current.sy }
        apply(true)
      }}
      onPointerUp={() => { drag.current = null; setDragging(false); apply(false) }}
      onPointerCancel={() => { drag.current = null; setDragging(false); apply(false) }}
      onDoubleClick={() => { pos.current = { x: 0, y: 0 }; apply(false) }}
    >
      {children}
    </span>
  )
}

/* ───────── Ticker: crossed tape strips that skew with scroll speed ───────── */
export function Ticker({ items, alt, className = '' }: { items: string[]; alt?: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    let last = window.scrollY, skew = 0, raf = 0
    const loop = () => {
      const y = window.scrollY
      const target = Math.max(-7, Math.min(7, (y - last) * 0.22))
      last = y
      skew += (target - skew) * 0.12
      el.style.setProperty('--skew', `${skew.toFixed(2)}deg`)
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) { last = window.scrollY; raf = requestAnimationFrame(loop) }
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  const strip = (words: string[], reverse: boolean, tone: string) => {
    const loop = [...words, ...words, ...words, ...words]
    return (
      <div className={`tape ${tone}`}>
        <div className={`tape-track ${reverse ? 'reverse' : ''}`}>
          {loop.map((w, i) => (
            <span key={i} aria-hidden={i >= words.length} className="tape-item">
              {w}<span className="tape-star">✦</span>
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className={`ticker relative z-10 overflow-hidden py-14 ${className}`} role="marquee" aria-label={items.join(', ')}>
      <div className="ticker-a">{strip(items, false, 'tape-solid')}</div>
      {alt && <div className="ticker-b">{strip(alt, true, 'tape-glass')}</div>}
    </div>
  )
}

/* ───────── Floating dock: availability status + back-to-top with progress ring ───────── */
export function Dock() {
  const [p, setP] = useState(0)
  const [show, setShow] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setP(max > 0 ? scrollY / max : 0)
      setShow(scrollY > innerHeight * 1.2)
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on) }
  }, [])

  const C = 2 * Math.PI * 20
  return (
    <div className={`fixed bottom-4 right-4 z-40 flex items-center gap-2 transition-all duration-500 sm:bottom-6 sm:right-6 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <a href="#contact" data-cursor="say hi" className="glass hidden items-center gap-2 !rounded-full px-4 py-2.5 font-mono text-[11px] text-ink transition hover:border-lime/50 sm:flex">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
        </span>
        open to work
      </a>
      <a href="#top" aria-label="Back to top" data-cursor="top" className="magnetic glass relative grid h-12 w-12 place-items-center !rounded-full text-mint transition hover:text-lime">
        <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,179,122,.12)" strokeWidth="2" />
          <circle cx="24" cy="24" r="20" fill="none" stroke="url(#dock-g)" strokeWidth="2" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
          <defs>
            <linearGradient id="dock-g" x1="0" x2="1"><stop offset="0" stopColor="#8F8E8B" /><stop offset="1" stopColor="#FFC896" /></linearGradient>
          </defs>
        </svg>
        <ArrowUp size={18} />
      </a>
    </div>
  )
}

/* ───────── Rolling label for buttons: text slides up and a copy rolls in on hover ───────── */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-text={children}>{children}</span>
    </span>
  )
}
