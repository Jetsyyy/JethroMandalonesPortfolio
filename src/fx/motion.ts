import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Shared motion state read by the canvas effects every frame:
 *  - `v`: smoothed scroll velocity in px/frame (signed)
 *  - `speed`: 0..1 normalised |v|, handy for "scroll harder, things react more"
 */
export const motion = { v: 0, speed: 0 }

let started = false
function track() {
  if (started) return
  started = true
  let last = window.scrollY
  const loop = () => {
    const y = window.scrollY
    motion.v += ((y - last) - motion.v) * 0.15
    motion.speed = Math.min(1, Math.abs(motion.v) / 40)
    last = y
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}

/**
 * Weighted, inertial page scrolling (Lenis) on mouse/trackpad, plus velocity tracking.
 * Touch keeps native scrolling. Off for reduced-motion users.
 * Full-screen modals carry `data-lenis-prevent` so they scroll natively.
 */
export function useSmoothScroll() {
  useEffect(() => {
    track()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -80 },
      wheelMultiplier: 0.9,
    })
    let raf = 0
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])
}
