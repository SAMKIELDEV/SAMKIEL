'use client'

import { useEffect } from 'react'

// The sticky header covers the top 64 px, so "in view" starts below it.
const HEADER = 64
const STEPS = Array.from({ length: 21 }, (_, i) => i / 20)

/**
 * Lands each `[data-land]` element once: the first time it is fully in view, it gets
 * `data-landed`, which plays its CSS (see app/home.css), and is never watched again.
 * Elements taller than the screen land once they fill it. Renders nothing.
 *
 * Server markup has `data-land=""`; this marks each one `armed` while it waits, so CSS
 * can tell "waiting to be seen" from "scripts never ran" (which shows everything after 5 s).
 */
export function LandOnView() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = [...document.querySelectorAll<HTMLElement>('[data-land]:not([data-landed])')]
    if (!targets.length) return
    const land = (el: HTMLElement) => {
      el.dataset.landed = ''
      observer.unobserve(el)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const screen = entry.rootBounds?.height ?? window.innerHeight - HEADER
          const whole = entry.intersectionRatio > 0.98
          const fills = entry.intersectionRect.height >= screen - 2
          if (whole || fills) land(entry.target as HTMLElement)
        }
      },
      { rootMargin: `-${HEADER}px 0px 0px 0px`, threshold: STEPS },
    )
    for (const el of targets) {
      el.dataset.land = 'armed'
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return null
}
