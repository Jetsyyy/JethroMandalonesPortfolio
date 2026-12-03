import { useEffect, useRef, useState } from 'react'

/**
 * Custom cursor (dot + lagging ring that grows over anything clickable and can show a
 * label from `data-cursor`) plus an ice-shard burst on every click/tap.
 * The cursor only runs on fine pointers; the click burst runs everywhere. Both skip
 * reduced-motion users.
 */
type Spark = { x: number; y: number; a: number; born: number; len: number; c: string }
const SPARK_COLORS = ['243,242,239', '221,220,217', '171,170,167', '196,195,192']
const HOVERABLE = 'a, button, [role="tab"], [data-cursor], summary, label, select'

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [label, setLabel] = useState('')
  const [fine] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // cursor
  useEffect(() => {
    if (!fine || reduced) return
    const d = dot.current!, r = ring.current!
    document.documentElement.classList.add('has-cursor')
    let x = -100, y = -100, rx = x, ry = y, raf = 0
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX; y = e.clientY
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`
      r.classList.remove('is-gone'); d.classList.remove('is-gone')
      const t = (e.target as Element | null)?.closest?.(HOVERABLE)
      const typing = (e.target as Element | null)?.closest?.('input, textarea')
      r.classList.toggle('is-hover', !!t && !typing)
      r.classList.toggle('is-text', !!typing)
      d.classList.toggle('is-text', !!typing)
      setLabel(t?.getAttribute('data-cursor') ?? '')
    }
    const loop = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const out = (e: MouseEvent) => { if (!e.relatedTarget) { r.classList.add('is-gone'); d.classList.add('is-gone') } }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('mouseout', out)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('mouseout', out)
    }
  }, [fine, reduced])

  // click sparks
  useEffect(() => {
    if (reduced) return
    const c = canvas.current!, ctx = c.getContext('2d')!
    let sparks: Spark[] = [], raf = 0
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      c.width = innerWidth * dpr; c.height = innerHeight * dpr
      c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t: number) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      sparks = sparks.filter((s) => t - s.born < 520)
      for (const s of sparks) {
        const k = (t - s.born) / 520
        const ease = 1 - (1 - k) ** 3
        const d0 = 6 + ease * 34, d1 = d0 + s.len * (1 - k)
        ctx.strokeStyle = `rgba(${s.c},${1 - k})`
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(s.x + Math.cos(s.a) * d0, s.y + Math.sin(s.a) * d0)
        ctx.lineTo(s.x + Math.cos(s.a) * d1, s.y + Math.sin(s.a) * d1)
        ctx.stroke()
      }
      raf = sparks.length ? requestAnimationFrame(draw) : 0
    }
    const burst = (e: PointerEvent) => {
      const now = performance.now()
      for (let i = 0; i < 9; i++) {
        sparks.push({
          x: e.clientX, y: e.clientY, born: now,
          a: (i / 9) * Math.PI * 2 + Math.random() * 0.3,
          len: 8 + Math.random() * 10,
          c: SPARK_COLORS[i % SPARK_COLORS.length],
        })
      }
      if (!raf) raf = requestAnimationFrame(draw)
    }
    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointerdown', burst, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', size)
      window.removeEventListener('pointerdown', burst)
    }
  }, [reduced])

  if (reduced) return null
  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[200]" />
      {fine && (
        <>
          <div ref={ring} aria-hidden className="cursor-ring is-gone">
            <span className="cursor-label">{label}</span>
          </div>
          <div ref={dot} aria-hidden className="cursor-dot is-gone" />
        </>
      )}
    </>
  )
}
