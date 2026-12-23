'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

export type DemoState = 'idle' | 'playing' | 'done' | 'static'

const REDUCED = '(prefers-reduced-motion: reduce)'
const subscribeNothing = () => () => {}
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/**
 * Steps a demo through its timeline once it is scrolled into view.
 *
 * `times` holds the ms offset of steps 1..n and must be a module-level constant.
 * Before hydration `state` is undefined and CSS keeps the parts hidden (see `.demo`
 * in globals.css). With reduced motion the demo shows its last step and never moves.
 */
export function useSequence<T extends HTMLElement>(times: readonly number[]) {
  const ref = useRef<T>(null)
  const last = times.length
  const hydrated = useSyncExternalStore(subscribeNothing, () => true, () => false)
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false)
  const [run, setRun] = useState({ id: 0, step: last })
  const timers = useRef<number[]>([])

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout)
    setRun((r) => ({ id: r.id + 1, step: 0 }))
    timers.current = times.map((at, i) => window.setTimeout(() => setRun((r) => ({ ...r, step: i + 1 })), at))
  }, [times])

  useEffect(() => {
    const el = ref.current
    if (!hydrated || reduced || !el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        play()
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hydrated, reduced, play])

  useEffect(() => {
    const pending = timers
    return () => pending.current.forEach(clearTimeout)
  }, [])

  const state: DemoState | undefined = !hydrated
    ? undefined
    : reduced
      ? 'static'
      : run.id === 0
        ? 'idle'
        : run.step < last
          ? 'playing'
          : 'done'

  return { ref, step: reduced ? last : run.step, state, runId: run.id, replay: play }
}
