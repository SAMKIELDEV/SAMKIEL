'use client'

import { useEffect } from 'react'

/**
 * Eases wheel scrolling with Lenis. Touch keeps native scrolling, and nothing loads
 * when the visitor prefers reduced motion. Lenis is fetched after hydration so it
 * never competes with the first paint.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stop: (() => void) | undefined
    let cancelled = false
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      const lenis = new Lenis({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true })
      stop = () => lenis.destroy()
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return null
}
