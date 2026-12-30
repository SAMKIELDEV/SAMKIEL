import { useSyncExternalStore } from 'react'
import { MUSIC_TRACKS } from '@/lib/sound-config'
import type { Engine, createEngine } from './engine'

/**
 * The Sound switch's state, shared by every part of the site that makes a sound.
 *
 * Sound starts on for new visitors, unless they turned it off before (remembered in
 * localStorage) or their browser asks to save data. The inline script in app/layout.tsx
 * makes that call before the first paint and sets `html.sound-on`, which this store reads.
 *
 * Browsers only allow audio after a click, tap or key press, so nothing plays until the
 * first pointerdown, keydown, touchend or click anywhere on the page. That gesture starts
 * the AudioContext, then loads the engine (engine.ts, a separate chunk) and fades in the
 * music if a track is set (lib/sound-config.ts). Scrolling and hovering never count.
 * Turning sound on with the switch plays the sound logo; a remembered "on" starts silently.
 */

const KEY = 'samkiel:sound'
const GESTURES = ['pointerdown', 'keydown', 'touchend', 'click'] as const

type Listener = () => void

let started = false
let on = true
let ctx: AudioContext | null = null
// The context has run after a gesture, so the browser lets it resume later without one
let unlocked = false
let unlocking = false
// The context is suspended because we asked: nothing to re-arm
let ours = false
let armed = false
let engine: Engine | null = null
let engineModule: Promise<unknown> | null = null
let factory: typeof createEngine | null = null
const listeners = new Set<Listener>()

const root = () => document.documentElement
const emit = () => listeners.forEach((l) => l())

/** Warms the engine chunk, for example when a pointer reaches the switch. */
export function prefetchSound() {
  engineModule ??= import('./engine').then(
    (m) => {
      factory = m.createEngine
    },
    () => {
      // Offline or blocked: try again next time, and stay quiet meanwhile
      engineModule = null
    },
  )
}

/** The engine, if its chunk is already here: then a gesture can use it without waiting. */
function engineNow(c: AudioContext) {
  if (!engine && factory) {
    engine = factory(c, { wake, idle })
    emit()
  }
  return engine
}

async function loadEngine() {
  if (engine || !ctx) return engine
  prefetchSound()
  await engineModule
  return ctx ? engineNow(ctx) : null
}

/** Resolves true once `c` is running, or false after `ms`. */
function running(c: AudioContext, ms: number) {
  if (c.state === 'running') return Promise.resolve(true)
  return new Promise<boolean>((resolve) => {
    const done = () => {
      window.clearTimeout(timer)
      c.removeEventListener('statechange', check)
      resolve(c.state === 'running')
    }
    const check = () => c.state === 'running' && done()
    const timer = window.setTimeout(done, ms)
    c.addEventListener('statechange', check)
  })
}

/** Creates or resumes the AudioContext. Call it from inside a click, tap or key press. */
function open() {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    // iOS: ambient audio follows the Ring/Silent switch and mixes with the visitor's own music
    const session = (navigator as { audioSession?: { type: string } }).audioSession
    if (session) {
      try {
        session.type = 'ambient'
      } catch {
        // older WebKit
      }
    }
    try {
      ctx = new AC({ latencyHint: 'interactive' })
    } catch {
      return null
    }
    ctx.addEventListener('statechange', onState)
  }
  if (ctx.state !== 'running') {
    ours = false
    ctx.resume().catch(() => {})
  }
  return ctx
}

function wake() {
  if (!ctx || !on || document.hidden) return Promise.resolve(false)
  if (ctx.state === 'running') return Promise.resolve(true)
  ours = false
  ctx.resume().catch(() => {})
  return running(ctx, 800).then((ok) => {
    if (!ok) arm()
    return ok
  })
}

function idle() {
  if (ctx?.state !== 'running') return
  ours = true
  ctx.suspend().catch(() => {})
}

function onState() {
  // iOS suspends or interrupts audio after a lock, a call or time in the background.
  // The next click, tap or key press brings it back.
  if (ctx && ctx.state !== 'running' && on && unlocked && !ours && !document.hidden) arm()
}

function arm() {
  if (armed) return
  armed = true
  for (const type of GESTURES) window.addEventListener(type, onGesture, true)
}

function disarm() {
  if (!armed) return
  armed = false
  for (const type of GESTURES) window.removeEventListener(type, onGesture, true)
}

function onGesture(e: Event) {
  if (!on) return disarm()
  // The switch handles its own clicks
  if (e.target instanceof Element && e.target.closest('[data-sound-toggle]')) return
  // A touch's pointerdown does not count as a gesture yet: wait for its touchend or click
  const activation = (navigator as { userActivation?: { isActive: boolean } }).userActivation
  if (activation && !activation.isActive) return
  const c = open()
  if (!c) return disarm()
  // With a track set the engine chunk is fetched early (see start), so the music can begin inside
  // this gesture, the only place Safari lets a media element start
  engineNow(c)?.music.start()
  if (unlocking) return
  unlocking = true
  void running(c, 1000).then(async (ok) => {
    unlocking = false
    if (!ok || !on) return
    unlocked = true
    disarm()
    emit()
    const e = await loadEngine()
    if (!e || !on || document.hidden) return
    e.unmute()
    e.music.start()
  })
}

function onVisibility() {
  if (!ctx || !unlocked || !on) return
  if (document.hidden) {
    engine?.hide()
    window.setTimeout(() => document.hidden && idle(), 320)
  } else if (engine?.music.wanted()) {
    void wake().then((ok) => ok && engine?.music.resume())
  }
}

function onStorage(e: StorageEvent) {
  // Another tab flipped the switch. Turning off silences this tab too; turning on waits for a gesture here.
  if (e.key === KEY && (e.newValue === 'on' || e.newValue === 'off')) setOn(e.newValue === 'on', false)
}

function setOn(next: boolean, remember: boolean) {
  if (next === on) return
  on = next
  root().classList.toggle('sound-on', on)
  if (remember) {
    try {
      localStorage.setItem(KEY, on ? 'on' : 'off')
    } catch {
      // storage blocked: the choice lasts for this page
    }
  }
  if (on) {
    arm()
  } else {
    disarm()
    engine?.mute()
    window.setTimeout(() => !on && idle(), 80)
  }
  emit()
}

function start() {
  if (started) return
  started = true
  on = root().classList.contains('sound-on')
  window.addEventListener('storage', onStorage)
  document.addEventListener('visibilitychange', onVisibility)
  installExtraSounds()
  if (!on) return
  arm()
  // Music has to start inside the first gesture, so fetch its engine straight away:
  // waiting for idle meant a quick first tap found no engine and the track never started.
  if (MUSIC_TRACKS.length) prefetchSound()
}

let extraInstalled = false

/**
 * The everyday cues: a quiet note on hover (mouse only), a soft tok on click, and a short
 * sweep after scrolling a good stretch. All go through withSound, so they only play once
 * sound is on and a first tap or click has unlocked audio; scrolling alone never unlocks it.
 */
function installExtraSounds() {
  if (extraInstalled) return
  extraInstalled = true
  let lastHover = 0
  let lastScrollCue = 0
  let lastY = window.scrollY
  let travelled = 0
  const interactive = (e: Event) =>
    e.target instanceof Element &&
    e.target.closest('a, button, [role="button"]') &&
    !e.target.closest('[data-sound-toggle]')

  window.addEventListener(
    'pointerover',
    (e) => {
      if (e.pointerType !== 'mouse' || !interactive(e)) return
      const now = performance.now()
      if (now - lastHover < 140) return
      lastHover = now
      withSound((engine) => engine.hover())
    },
    { passive: true },
  )
  window.addEventListener(
    'click',
    (e) => {
      if (interactive(e)) withSound((engine) => engine.tap())
    },
    { passive: true, capture: true },
  )
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY
      travelled += Math.abs(y - lastY)
      lastY = y
      const now = performance.now()
      if (travelled > 520 && now - lastScrollCue > 450) {
        const intensity = Math.min(1, travelled / 1600)
        travelled = 0
        lastScrollCue = now
        withSound((engine) => engine.scrollSweep(intensity))
      }
    },
    { passive: true },
  )
}

/**
 * Flips the switch. Turning it on is the visitor's own gesture, so audio starts right away and the
 * sound logo plays, with `button`'s glyph moving in step. Returns the new state.
 */
export function toggleSound(button: HTMLElement) {
  setOn(!on, true)
  if (!on) return false
  const c = open()
  if (!c) return true
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) button.dataset.arming = ''
  // The music, if any, starts inside this click and fades in once the logo has landed
  engineNow(c)?.music.start(0.55)
  void running(c, 1000).then(async (ok) => {
    const e = ok && on ? await loadEngine() : null
    if (!e || !on) {
      delete button.dataset.arming
      return
    }
    unlocked = true
    disarm()
    e.unmute()
    e.logo(button)
    // The music, if any, fades in once the logo has landed
    e.music.start(0.55)
    emit()
  })
  return true
}

function subscribe(listener: Listener) {
  start()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getOn = () => (started ? on : root().classList.contains('sound-on'))
/** True once sound is on, a gesture has started audio and the engine is loaded. */
export const soundReady = () => on && unlocked && engine !== null

/** The switch position. The server renders it on, the most common state. */
export const useSoundOn = () => useSyncExternalStore(subscribe, getOn, () => true)
export const useSoundReady = () => useSyncExternalStore(subscribe, soundReady, () => false)

/** Plays something only when sound is on and audio has started. */
export function withSound(play: (engine: Engine) => void) {
  if (soundReady()) play(engine!)
}

/** The contact form went through: one quiet tok, under 400 ms, so the status line stays clear. */
export const playSent = () => withSound((e) => e.tok(0.6))
