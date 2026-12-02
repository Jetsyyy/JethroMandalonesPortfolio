import { useEffect } from 'react'

/**
 * One document pointer listener for two hover effects:
 *  - `.magnetic` elements lean toward the cursor
 *  - `.glass-hover` cards tilt in 3D under the cursor
 * Inline transforms are used so they win over the `.reveal` transform rules.
 * Fine pointers only; nothing runs for reduced-motion users.
 */
export default function useInteractions() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let mag: HTMLElement | null = null
    let tilt: HTMLElement | null = null

    const release = (el: HTMLElement, transition: string) => {
      el.style.transition = transition
      el.style.transform = ''
      window.setTimeout(() => { if (el !== mag && el !== tilt) el.style.transition = '' }, 650)
    }

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null
      const m = target?.closest?.('.magnetic') as HTMLElement | null
      if (mag && m !== mag) release(mag, 'transform .6s cubic-bezier(.2,.8,.2,1)')
      mag = m
      if (m) {
        const r = m.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
        m.style.transition = 'transform .2s ease-out, background-color .3s, box-shadow .3s, border-color .3s'
        m.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`
      }

      const t = target?.closest?.('.glass-hover') as HTMLElement | null
      if (tilt && t !== tilt) release(tilt, 'transform .6s cubic-bezier(.2,.8,.2,1), border-color .35s, box-shadow .35s')
      tilt = t
      if (t) {
        const r = t.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
        // bigger cards tilt less so text stays readable
        const k = Math.min(1, 380 / Math.max(r.width, r.height))
        t.style.transition = 'transform .15s ease-out, border-color .35s, box-shadow .35s'
        t.style.transform = `perspective(1000px) rotateX(${-py * 9 * k}deg) rotateY(${px * 11 * k}deg) translateY(-4px)`
      }
    }
    const onLeave = () => {
      if (mag) release(mag, 'transform .6s cubic-bezier(.2,.8,.2,1)')
      if (tilt) release(tilt, 'transform .6s cubic-bezier(.2,.8,.2,1)')
      mag = tilt = null
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}
