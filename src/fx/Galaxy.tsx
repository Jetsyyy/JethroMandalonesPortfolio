import { useEffect, useRef } from 'react'
import Smoke from './Smoke'
import { motion } from './motion'

/**
 * Fixed smoky backdrop: WebGL smoke, embers rising through it (they speed up and flare when
 * you scroll fast, and drift with scroll parallax), soft fog banks and a vignette.
 */
const STAR_COLORS = ['255,255,255', '255,179,122', '255,154,92', '143,142,139', '255,200,150']

type Star = { x: number; y: number; r: number; depth: number; phase: number; speed: number; c: string }
type Meteor = { x: number; y: number; vx: number; vy: number; life: number; max: number }

const METEORS = false // shooting stars off: the smoky look wants stillness

export default function Galaxy() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, raf = 0
    let stars: Star[] = []
    const meteors: Meteor[] = []
    let nextMeteor = performance.now() + 2500

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(160, Math.round((w * h) / 9000))
      stars = Array.from({ length: count }, () => {
        const depth = Math.random()
        const ember = Math.random() < 0.6
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.4 + depth * (ember ? 1.6 : 1.1),
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.8,
          c: ember ? STAR_COLORS[1 + Math.floor(Math.random() * 2)] : Math.random() < 0.5 ? STAR_COLORS[0] : STAR_COLORS[3],
        }
      })
    }

    let prev = performance.now()
    const draw = (t: number) => {
      const dt = Math.min(50, t - prev) / 16.7
      prev = t
      ctx.clearRect(0, 0, w, h)
      const scroll = window.scrollY
      const boost = 1 + motion.speed * 6 // embers rush when you scroll fast
      for (const s of stars) {
        if (!reduced) {
          // rise, sway, wrap around
          s.y -= (0.15 + s.depth * 0.55) * s.speed * 0.5 * boost * dt
          s.x += Math.sin(t * 0.0006 * s.speed + s.phase) * 0.25 * dt
          if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w }
        }
        const y = (((s.y - scroll * (0.04 + s.depth * 0.12)) % (h + 20)) + h + 20) % (h + 20) - 10
        const flicker = reduced ? 0.7 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.004 * s.speed + s.phase))
        const a = Math.min(1, flicker * (0.4 + s.depth * 0.6) * (1 + motion.speed * 0.8))
        if (s.depth > 0.6 && s.c !== STAR_COLORS[0] && s.c !== STAR_COLORS[3]) {
          // soft halo on near embers
          ctx.beginPath()
          ctx.fillStyle = `rgba(${s.c},${a * 0.12})`
          ctx.arc(s.x, y, s.r * 4, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.beginPath()
        ctx.fillStyle = `rgba(${s.c},${a})`
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduced && METEORS) {
        if (t > nextMeteor) {
          const fromLeft = Math.random() < 0.5
          meteors.push({
            x: fromLeft ? Math.random() * w * 0.4 : w * 0.6 + Math.random() * w * 0.4,
            y: Math.random() * h * 0.4,
            vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 5),
            vy: 3 + Math.random() * 2.5,
            life: 0,
            max: 55 + Math.random() * 30,
          })
          nextMeteor = t + 3500 + Math.random() * 6000
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i]
          m.x += m.vx; m.y += m.vy; m.life++
          const fade = 1 - m.life / m.max
          const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14)
          g.addColorStop(0, `rgba(248,247,244,${fade})`)
          g.addColorStop(0.3, `rgba(255,154,92,${fade * 0.6})`)
          g.addColorStop(1, 'rgba(143,142,139,0)')
          ctx.strokeStyle = g
          ctx.lineWidth = 1.6
          ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke()
          if (m.life >= m.max) meteors.splice(i, 1)
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }

    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)
    const onResize = () => { resize(); if (reduced) draw(0) }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    const onScroll = () => { if (reduced) draw(0) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* aurora nebula clouds */}
      <div className="nebula absolute -left-[15vw] top-[5vh] h-[55vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,154,92,.16),transparent)] blur-3xl [animation:drift-a_26s_ease-in-out_infinite]" />
      <div className="nebula absolute -right-[10vw] top-[35vh] h-[60vh] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(143,142,139,.13),transparent)] blur-3xl [animation:drift-b_32s_ease-in-out_infinite]" />
      <div className="nebula absolute bottom-[-10vh] left-[20vw] h-[45vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,200,150,.07),transparent)] blur-3xl [animation:drift-a_38s_ease-in-out_infinite_reverse]" />
      <div className="nebula absolute left-[35vw] top-[-15vh] h-[40vh] w-[40vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,122,61,.14),transparent)] blur-3xl [animation:drift-b_30s_ease-in-out_infinite]" />
      {/* smoky base: petrol-to-steel atmosphere like a misty ocean at night */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(81,80,77,.35),transparent_60%),radial-gradient(90%_60%_at_50%_110%,rgba(146,145,142,.22),transparent_70%)]" />
      <Smoke className="absolute inset-0" />
      {/* embers rising through the smoke */}
      <canvas ref={ref} className="absolute inset-0 opacity-80" />
      {/* drifting fog banks */}
      <div className="mist absolute -left-[20vw] top-[18vh] h-[38vh] w-[90vw] rounded-[50%] bg-[radial-gradient(closest-side,rgba(204,203,200,.10),transparent)] blur-2xl [animation:fog-a_48s_ease-in-out_infinite]" />
      <div className="mist absolute -right-[25vw] top-[52vh] h-[42vh] w-[95vw] rounded-[50%] bg-[radial-gradient(closest-side,rgba(183,182,179,.09),transparent)] blur-2xl [animation:fog-b_60s_ease-in-out_infinite]" />
      {/* misty floor glow */}
      <div className="absolute inset-x-0 bottom-0 h-[35vh] bg-gradient-to-t from-[rgba(163,162,159,.10)] to-transparent" />
      {/* soft vignette so content stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(17,16,13,.75))]" />
    </div>
  )
}
