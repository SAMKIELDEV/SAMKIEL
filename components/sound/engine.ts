import { MUSIC_TRACKS } from '@/lib/sound-config'
import { STOP_DURATION, STOP_TOUCHDOWN, STOP_TOUCHDOWN_SHARE, riseAt } from '@/lib/motion-timing'

/**
 * SAMKIEL's sounds. Every cue is synthesized live with Web Audio, so there are no audio files
 * and no library; only the optional background music streams a file (lib/sound-config.ts).
 *
 * Loaded by store.ts once the Sound switch is on and a click, tap or key press has started audio.
 * Chain: voices and music, then the master gain, a gentle compressor and the speakers. The sound
 * logo peaks near -18 dBFS, the Zox chat cues sit under it, and Kiv's pen is the quietest.
 */

export type Owner = 'zox' | 'kiv' | 'ui'

export interface EngineHost {
  /** Resumes the context after an idle pause. False when the browser wants a new gesture first. */
  wake(): Promise<boolean>
  /** Lets the context sleep while nothing plays, to spare the battery. */
  idle(): void
}

export interface PenHandle {
  stop(fade?: number): void
}

interface Voice {
  owner: Owner
  out: GainNode
  sources: AudioScheduledSourceNode[]
}

const MASTER = 0.9
const MUSIC_LEVEL = 0.34
const MUSIC_CUTOFF = 7000
const MUSIC_FADE_IN = 1.2
const CROSSFADE = 5
const IDLE_MS = 4000

const GESTURES = ['pointerdown', 'keydown', 'touchend', 'click'] as const

const D3 = 146.83
// The tok's level in the sound logo; every other sound sits below it
const TOK = 0.063
// The logo's notes: D4, A4 and E5, stacked fifths
const NOTES = [293.66, 440, 659.25] as const
const SIX_CENTS_FLAT = 2 ** (-6 / 1200)
const SAG = 2 ** (-18 / 1200)

// The write curve of `.hand-line` in app/globals.css
const WRITE = [0.45, 0.1, 0.55, 0.9] as const
// The pen lifts for one character's time at each space (KivDemo writes 52 ms a character)
const LIFT = 0.052

const bezier = (s: number, a: number, b: number) => 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3
const slope = (s: number, a: number, b: number) => 3 * (1 - s) ** 2 * a + 6 * (1 - s) * s * (b - a) + 3 * s * s * (1 - b)

/** The parameter s at which one axis of the write curve reaches `v` (both axes rise steadily). */
function solve(v: number, a: number, b: number) {
  let s = v
  for (let i = 0; i < 6; i++) {
    const d = slope(s, a, b)
    if (Math.abs(d) < 1e-6) break
    s = Math.min(1, Math.max(0, s - (bezier(s, a, b) - v) / d))
  }
  let lo = 0
  let hi = 1
  for (let i = 0; i < 24 && Math.abs(bezier(s, a, b) - v) > 1e-4; i++) {
    s = (lo + hi) / 2
    if (bezier(s, a, b) < v) lo = s
    else hi = s
  }
  return s
}

/** Share of the write time at which the reveal reaches `share` of the line's width. */
const timeAtWidth = (share: number) => bezier(solve(Math.min(1, Math.max(0, share)), WRITE[1], WRITE[3]), WRITE[0], WRITE[2])

/** How fast the reveal moves at `share` of the write time, about 0.2 at the ends and 1.6 mid-line. */
function speedAt(share: number) {
  const s = solve(share, WRITE[0], WRITE[2])
  const dx = slope(s, WRITE[0], WRITE[2])
  return dx > 1e-6 ? slope(s, WRITE[1], WRITE[3]) / dx : 0
}

/** Where the pen lifts in a written line: the centre of every space, as a share of the write time. */
function liftsOf(line: HTMLElement) {
  const text = line.firstChild
  const box = line.getBoundingClientRect()
  if (!(text instanceof Text) || !box.width) return []
  const range = document.createRange()
  const lifts: number[] = []
  for (let i = 0; i < text.data.length; i++) {
    if (text.data[i] !== ' ') continue
    range.setStart(text, i)
    range.setEnd(text, i + 1)
    const r = range.getBoundingClientRect()
    lifts.push(timeAtWidth(((r.left + r.right) / 2 - box.left) / box.width))
  }
  return lifts
}

const settle = <T>(p: Promise<T>) => p.then(() => true, () => false)
const animationNamed = (el: Element, name: string) =>
  el.getAnimations().find((a) => 'animationName' in a && (a as CSSAnimation).animationName === name)

export function createEngine(ctx: AudioContext, host: EngineHost) {
  const master = ctx.createGain()
  master.gain.value = MASTER
  const squeeze = ctx.createDynamicsCompressor()
  squeeze.threshold.value = -16
  squeeze.knee.value = 10
  squeeze.ratio.value = 4
  squeeze.attack.value = 0.003
  squeeze.release.value = 0.2
  master.connect(squeeze)
  squeeze.connect(ctx.destination)

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

  const gain = (value: number, to: AudioNode = master) => {
    const g = ctx.createGain()
    g.gain.value = value
    g.connect(to)
    return g
  }
  const filter = (type: BiquadFilterType, frequency: number, q: number) => {
    const f = ctx.createBiquadFilter()
    f.type = type
    f.frequency.value = frequency
    f.Q.value = q
    return f
  }
  const oscillator = (type: OscillatorType) => {
    const o = ctx.createOscillator()
    o.type = type
    return o
  }
  const noiseSource = (loop = false) => {
    const s = ctx.createBufferSource()
    s.buffer = noise
    s.loop = loop
    return s
  }
  /** Freezes a param at its current value from time `t` (Firefox has no cancelAndHoldAtTime). */
  const hold = (p: AudioParam, t: number) => {
    if (typeof p.cancelAndHoldAtTime === 'function') {
      p.cancelAndHoldAtTime(t)
      return
    }
    const v = p.value
    p.cancelScheduledValues(t)
    p.setValueAtTime(v, t)
  }
  const latency = () => ctx.outputLatency || ctx.baseLatency || 0
  /** The context time whose sound reaches the ear at performance time `perf` (ms). */
  const ctxTimeAt = (perf: number) => ctx.currentTime + (perf - performance.now()) / 1000 - latency()

  // ---------- Voices ----------

  const voices = new Set<Voice>()
  let busyUntil = 0
  let idleTimer = 0

  const armIdle = () => {
    window.clearTimeout(idleTimer)
    idleTimer = window.setTimeout(
      () => {
        if (music.playing() || ctx.state !== 'running') return
        if (ctx.currentTime < busyUntil) armIdle()
        else host.idle()
      },
      Math.max(0, busyUntil - ctx.currentTime) * 1000 + IDLE_MS,
    )
  }

  const keep = (owner: Owner, out: GainNode, sources: AudioScheduledSourceNode[], end: number) => {
    const voice = { owner, out, sources }
    voices.add(voice)
    let left = sources.length
    for (const s of sources) s.onended = () => --left === 0 && voices.delete(voice)
    busyUntil = Math.max(busyUntil, end)
    armIdle()
    return voice
  }

  const fadeOut = (voice: Voice, fade: number) => {
    const t = ctx.currentTime
    hold(voice.out.gain, t)
    voice.out.gain.linearRampToValueAtTime(0, t + fade)
    for (const s of voice.sources) {
      try {
        s.stop(t + fade + 0.02)
      } catch {
        // already stopped
      }
    }
    voices.delete(voice)
  }

  const stopVoices = (which: (owner: Owner) => boolean, fade: number) => {
    for (const v of [...voices]) if (which(v.owner)) fadeOut(v, fade)
  }

  /** Runs `play` once the context is awake; skips it if the browser wants a new gesture. */
  const run = (play: () => void) => {
    if (ctx.state === 'running') play()
    else void host.wake().then((ok) => ok && play())
  }

  /** A soft note: a sine with a quiet triangle layer, gliding up six cents into pitch. */
  const tone = (freq: number, t: number, peak: number, decay: number, owner: Owner) => {
    const out = gain(1)
    const env = gain(0, out)
    const sine = oscillator('sine')
    const triangle = oscillator('triangle')
    const soften = filter('lowpass', 2400, 0.5)
    sine.connect(env)
    triangle.connect(soften)
    soften.connect(gain(0.22, env))
    for (const o of [sine, triangle]) {
      o.frequency.setValueAtTime(freq * SIX_CENTS_FLAT, t)
      o.frequency.exponentialRampToValueAtTime(freq, t + 0.15)
    }
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(peak, t + 0.012)
    env.gain.setTargetAtTime(0, t + 0.012, decay)
    const end = t + 0.012 + decay * 6
    sine.start(t)
    triangle.start(t)
    sine.stop(end)
    triangle.stop(end)
    return keep(owner, out, [sine, triangle], end)
  }

  /**
   * The wooden tok, SAMKIEL's full stop: a sine that drops from twice its pitch in 25 ms, an
   * octave partial so small speakers still hear it, and a 4 ms click of band-passed noise.
   * With `sag`, the tail dips a little flat and recovers, like the dot's overshoot.
   */
  const wood = (t: number, freq: number, peak: number, decay: number, owner: Owner, sag: boolean) => {
    const out = gain(1)
    const body = oscillator('sine')
    const bodyEnv = gain(0, out)
    body.frequency.setValueAtTime(freq * 2, t)
    body.frequency.exponentialRampToValueAtTime(freq, t + 0.025)
    if (sag) {
      body.frequency.linearRampToValueAtTime(freq * SAG, t + 0.07)
      body.frequency.linearRampToValueAtTime(freq, t + 0.14)
    }
    body.connect(bodyEnv)
    bodyEnv.gain.setValueAtTime(0, t)
    bodyEnv.gain.linearRampToValueAtTime(peak, t + 0.002)
    bodyEnv.gain.setTargetAtTime(0, t + 0.002, decay)

    const upper = oscillator('sine')
    const upperEnv = gain(0, out)
    upper.frequency.setValueAtTime(freq * 4, t)
    upper.frequency.exponentialRampToValueAtTime(freq * 2, t + 0.02)
    upper.connect(upperEnv)
    upperEnv.gain.setValueAtTime(peak * 0.32, t)
    upperEnv.gain.setTargetAtTime(0, t, decay * 0.5)

    const click = noiseSource()
    const band = filter('bandpass', 2500, 1.2)
    const clickEnv = gain(0, out)
    click.connect(band)
    band.connect(clickEnv)
    clickEnv.gain.setValueAtTime(peak * 0.7, t)
    clickEnv.gain.linearRampToValueAtTime(0, t + 0.004)

    const end = t + decay * 7
    body.start(t)
    upper.start(t)
    click.start(t, Math.random() * 0.9)
    body.stop(end)
    upper.stop(end)
    click.stop(t + 0.01)
    return keep(owner, out, [body, upper, click], end)
  }

  /** Zox's send: a 90 ms swoop of band-passed noise over a low blip. */
  const send = (level = 1) =>
    run(() => {
      const t = ctx.currentTime + 0.01
      const out = gain(level)
      const swoop = noiseSource()
      const band = filter('bandpass', 1300, 2.4)
      band.frequency.setValueAtTime(1300, t)
      band.frequency.exponentialRampToValueAtTime(3400, t + 0.09)
      const swoopEnv = gain(0, out)
      swoop.connect(band)
      band.connect(swoopEnv)
      swoopEnv.gain.setValueAtTime(0, t)
      swoopEnv.gain.linearRampToValueAtTime(0.046, t + 0.025)
      swoopEnv.gain.linearRampToValueAtTime(0, t + 0.09)

      const blip = oscillator('sine')
      const blipEnv = gain(0, out)
      blip.frequency.setValueAtTime(220, t)
      blip.frequency.exponentialRampToValueAtTime(294, t + 0.05)
      blip.connect(blipEnv)
      blipEnv.gain.setValueAtTime(0, t)
      blipEnv.gain.linearRampToValueAtTime(0.02, t + 0.004)
      blipEnv.gain.setTargetAtTime(0, t + 0.004, 0.02)

      swoop.start(t, Math.random() * 0.8)
      swoop.stop(t + 0.1)
      blip.start(t)
      blip.stop(t + 0.12)
      keep('zox', out, [swoop, blip], t + 0.12)
    })

  // ---------- Kiv's pen ----------

  /** One written line: looped noise through a scratchy band and a quieter paper band, cut into strokes. */
  const penLine = (start: number, duration: number, lifts: number[], owner: Owner) => {
    const now = ctx.currentTime + 0.02
    const end = start + duration
    if (end < now + 0.06) return null
    const step = 0.005
    const count = Math.max(2, Math.ceil(duration / step))
    const dt = duration / count

    // Strokes of 60 to 140 ms, about nine a second, so it reads as cursive rather than hiss
    const strokes: number[] = []
    for (let t = 0; t < duration; t += 0.06 + Math.random() * 0.08) strokes.push(t)
    strokes.push(duration)

    const curve = new Float32Array(count + 1)
    let k = 0
    for (let i = 0; i <= count; i++) {
      const t = i * dt
      while (k < strokes.length - 2 && t >= strokes[k + 1]) k++
      const x = (t - strokes[k]) / Math.max(0.001, strokes[k + 1] - strokes[k])
      const shape = x < 0.12 ? 0.3 + 0.7 * (x / 0.12) : x > 0.85 ? 0.3 + 0.7 * ((1 - x) / 0.15) : 1 - 0.15 * ((x - 0.12) / 0.73)
      const speed = 0.55 + 0.45 * Math.min(1, speedAt(t / duration) / 1.6)
      let lift = 1
      for (const at of lifts) lift = Math.min(lift, Math.max(0, (Math.abs(t - at * duration) - LIFT / 2) / 0.015))
      const edge = Math.min(1, t / 0.01, (duration - t) / 0.015)
      curve[i] = Math.max(0, shape * speed * lift * edge * (0.82 + Math.random() * 0.36))
    }

    // If the line is already under way (sound came on mid-run), start from now
    const first = start < now ? Math.ceil((now - start) / dt) : 0
    if (count - first < 2) return null
    const from = start + first * dt

    const out = gain(1)
    const env = gain(0, out)
    const src = noiseSource(true)
    const scratch = filter('bandpass', 3400, 0.9)
    const paper = filter('bandpass', 800, 0.8)
    src.connect(scratch)
    src.connect(paper)
    scratch.connect(gain(0.0185, env))
    paper.connect(gain(0.008, env))
    env.gain.setValueAtTime(0, Math.max(ctx.currentTime, from - 0.01))
    env.gain.setValueCurveAtTime(curve.subarray(first), from, end - from)
    // The nib changes direction with each stroke
    for (const s of strokes) {
      if (start + s > now) scratch.frequency.setTargetAtTime(2900 + Math.random() * 1100, start + s, 0.008)
    }

    const sources: AudioScheduledSourceNode[] = [src]
    // A faint pen-down tick as each line starts
    if (start > now) {
      const tick = noiseSource()
      const band = filter('bandpass', 1800, 1.5)
      const tickEnv = gain(0, out)
      tick.connect(band)
      band.connect(tickEnv)
      tickEnv.gain.setValueAtTime(0.018, start)
      tickEnv.gain.linearRampToValueAtTime(0, start + 0.003)
      tick.start(start, Math.random() * 0.9)
      tick.stop(start + 0.01)
      sources.push(tick)
    }
    src.start(from, Math.random() * 0.9)
    src.stop(end + 0.03)
    return keep(owner, out, sources, end + 0.03)
  }

  /**
   * Writes every `.hand-line` in `root` with the pen, in step with its CSS `write` animation,
   * then plays the quietest tok when the `closing` element fades in.
   */
  const pen = (root: HTMLElement, owner: Owner, closing?: string): PenHandle => {
    let stopped = false
    const mine: Voice[] = []
    const handle = {
      stop(fade = 0.04) {
        stopped = true
        for (const v of mine) if (voices.has(v)) fadeOut(v, fade)
      },
    }
    claim(owner)
    run(async () => {
      const lines = [...root.querySelectorAll<HTMLElement>('.hand-line')]
      if (!lines.length) return
      // Measure the real handwriting, which is proportional and may load late
      await settle(document.fonts.load(`24px ${getComputedStyle(lines[0]).fontFamily}`))
      for (const line of lines) {
        const write = animationNamed(line, 'write')
        if (!write || !(await settle(write.ready)) || stopped) continue
        const timing = write.effect?.getTiming()
        if (!timing || write.startTime === null) continue
        const start = ctxTimeAt(Number(write.startTime) + Number(timing.delay ?? 0))
        const voice = penLine(start, Number(timing.duration) / 1000, liftsOf(line), owner)
        if (voice) mine.push(voice)
      }
      const close = closing ? root.querySelector(closing) : null
      const fade = close ? animationNamed(close, 'fade-up') : undefined
      if (!fade || !(await settle(fade.ready)) || stopped || fade.startTime === null) return
      const t = ctxTimeAt(Number(fade.startTime) + Number(fade.effect?.getTiming().delay ?? 0))
      if (t > ctx.currentTime) mine.push(wood(t, D3, TOK * 0.21, 0.04, owner, true))
    })
    return handle
  }

  /** A quiet page turn: a sweep of filtered noise. */
  const pageTurn = () =>
    run(() => {
      const t = ctx.currentTime + 0.01
      const out = gain(1)
      const src = noiseSource()
      const low = filter('highpass', 350, 0.7)
      const band = filter('bandpass', 700, 0.8)
      band.frequency.setValueAtTime(700, t)
      band.frequency.exponentialRampToValueAtTime(2600, t + 0.2)
      band.frequency.exponentialRampToValueAtTime(1200, t + 0.5)
      const env = gain(0, out)
      src.connect(low)
      low.connect(band)
      band.connect(env)
      env.gain.setValueAtTime(0, t)
      env.gain.linearRampToValueAtTime(0.026, t + 0.12)
      env.gain.setTargetAtTime(0, t + 0.18, 0.09)
      src.start(t, Math.random() * 0.4)
      src.stop(t + 0.75)
      keep('ui', out, [src], t + 0.75)
    })


  /** Hovering a link or button: one very quiet high note, well under the music. */
  const hover = () => run(() => tone(1567.98, ctx.currentTime + 0.005, 0.007, 0.025, 'ui'))

  /** Clicking a link or button: a soft, low tok, quieter than the logo's. */
  const tap = () => run(() => wood(ctx.currentTime + 0.005, 220, TOK * 0.4, 0.035, 'ui', false))

  /** Scrolling a good stretch: a short sweep of filtered noise, louder the further travelled. */
  const scrollSweep = (intensity = 0.5) =>
    run(() => {
      const t = ctx.currentTime + 0.01
      const out = gain(1)
      const src = noiseSource()
      const band = filter('bandpass', 520, 0.9)
      band.frequency.setValueAtTime(520, t)
      band.frequency.exponentialRampToValueAtTime(1500, t + 0.16)
      const env = gain(0, out)
      src.connect(band)
      band.connect(env)
      env.gain.setValueAtTime(0, t)
      env.gain.linearRampToValueAtTime(0.006 + 0.014 * Math.min(1, Math.max(0, intensity)), t + 0.05)
      env.gain.setTargetAtTime(0, t + 0.05, 0.05)
      src.start(t, Math.random() * 0.6)
      src.stop(t + 0.35)
      keep('ui', out, [src], t + 0.35)
    })

  /** Only one demo makes sound at a time: a demo that starts silences the other. */
  const claim = (owner: Owner) => stopVoices((o) => o !== owner && o !== 'ui', 0.06)

  // ---------- The sound logo ----------

  /**
   * Plays when the visitor turns sound on with the switch: D4, A4 and E5 rise on the words'
   * stagger, then the tok lands with the full stop. The switch glyph moves on the same clock,
   * and with motion allowed a heading's full stop on screen drops in again with it.
   */
  const logo = (button?: HTMLElement) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let touchdown = STOP_TOUCHDOWN
    let replay: Animation | undefined
    const dot = reduced ? null : document.querySelector('h1 .full-stop')
    const box = dot?.getBoundingClientRect()
    if (dot && box && box.bottom > 0 && box.top < window.innerHeight) {
      replay = animationNamed(dot, 'stop-in')
      const timing = replay?.effect?.getTiming()
      if (timing) touchdown = Number(timing.delay ?? 0) + STOP_TOUCHDOWN_SHARE * Number(timing.duration)
    }

    const lead = 0.03
    const t0 = ctx.currentTime + lead
    NOTES.forEach((freq, i) => tone(freq, t0 + riseAt(i) / 1000, 0.024, 0.16, 'ui'))
    wood(t0 + touchdown / 1000, D3, TOK, 0.045, 'ui', true)

    // When t0 reaches the ear, in page time
    const heard = performance.now() + (lead + latency()) * 1000
    if (replay) {
      replay.cancel()
      replay.play()
      replay.startTime = heard
    }
    if (button) {
      button.style.setProperty('--glyph-stop', `${Math.round(touchdown - STOP_TOUCHDOWN_SHARE * STOP_DURATION)}ms`)
      window.setTimeout(
        () => {
          delete button.dataset.arming
          if (reduced) return
          button.dataset.landing = ''
          window.setTimeout(() => delete button.dataset.landing, touchdown + 900)
        },
        Math.max(0, heard - performance.now()),
      )
    }
    return t0
  }

  // ---------- Music ----------

  const music = (() => {
    const tracks = MUSIC_TRACKS
    const bus = gain(0)
    const lowpass = filter('lowpass', MUSIC_CUTOFF, 0.707)
    lowpass.connect(bus)
    const rise = new Float32Array(32).map((_, i) => Math.sin((i / 31) * (Math.PI / 2)))
    const fall = rise.slice().reverse()

    interface Deck {
      el: HTMLAudioElement
      level: GainNode
      track: number
    }
    let decks: Deck[] = []
    let live = 0
    let mixTimer = 0
    let pauseTimer = 0
    let wanted = false
    let playing = false

    const deck = (track: number): Deck => {
      const el = new Audio()
      el.crossOrigin = 'anonymous'
      el.preload = 'none'
      el.src = tracks[track].src
      const level = gain(0, lowpass)
      ctx.createMediaElementSource(el).connect(level)
      const d = { el, level, track }
      el.addEventListener('timeupdate', () => {
        if (d === decks[live]) nearEnd(d)
      })
      el.addEventListener('ended', () => {
        if (d === decks[live]) crossfade()
      })
      el.addEventListener('playing', () => {
        if (d === decks[live]) playing = true
      })
      el.addEventListener('pause', () => {
        if (d === decks[live]) playing = false
      })
      return d
    }

    const nearEnd = (d: Deck) => {
      const left = d.el.duration - d.el.currentTime
      if (!Number.isFinite(left)) return
      const next = decks[1 - live]
      if (left < 30 && next.el.preload !== 'auto') {
        next.el.preload = 'auto'
        next.el.load()
      }
      if (left <= CROSSFADE + 0.3) crossfade()
    }

    /** Hands over to the other deck (the next track, or the same one again) with an equal-power fade. */
    const crossfade = () => {
      if (mixTimer) return
      const from = decks[live]
      const to = decks[1 - live]
      const t = ctx.currentTime
      to.el.currentTime = 0
      void to.el.play().catch(() => {})
      to.level.gain.cancelScheduledValues(t)
      to.level.gain.setValueCurveAtTime(rise, t, CROSSFADE)
      from.level.gain.cancelScheduledValues(t)
      from.level.gain.setValueCurveAtTime(fall, t, CROSSFADE)
      live = 1 - live
      mixTimer = window.setTimeout(() => {
        mixTimer = 0
        from.el.pause()
        from.track = (decks[live].track + 1) % tracks.length
        from.el.preload = 'none'
        from.el.src = tracks[from.track].src
      }, CROSSFADE * 1000 + 100)
    }

    // The low-pass opens a little as the visitor scrolls faster, and settles once they stop
    let lastY = 0
    let lastT = 0
    let settleTimer = 0
    const onScroll = () => {
      const y = window.scrollY
      const now = performance.now()
      const dt = now - lastT
      if (dt > 0 && dt < 250) {
        // About 7.4 kHz at a slow scroll, 8.8 kHz at 1,500 px/s, and never past 10.6 kHz
        const speed = Math.abs(y - lastY) / (dt / 1000)
        const open = 1 - Math.exp(-Math.max(0, speed - 60) / 1800)
        lowpass.frequency.setTargetAtTime(MUSIC_CUTOFF * 2 ** (0.6 * open), ctx.currentTime, 0.12)
      }
      lastY = y
      lastT = now
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => lowpass.frequency.setTargetAtTime(MUSIC_CUTOFF, ctx.currentTime, 0.5), 200)
    }

    const fadeTo = (value: number, at: number, seconds: number) => {
      const g = bus.gain
      const t = Math.max(at, ctx.currentTime)
      hold(g, t)
      g.linearRampToValueAtTime(value, t + seconds)
    }

    // A browser that refused play() (Safari wants it inside a gesture) gets another try on the next one
    let retry: ((e: Event) => void) | null = null
    const clearRetry = () => {
      if (retry) for (const type of GESTURES) window.removeEventListener(type, retry, true)
      retry = null
    }
    const retryOnGesture = () => {
      if (retry) return
      retry = (e) => {
        if (e.target instanceof Element && e.target.closest('[data-sound-toggle]')) return
        const activation = (navigator as { userActivation?: { isActive: boolean } }).userActivation
        if (activation && !activation.isActive) return
        clearRetry()
        void host.wake()
        resume(ctx.currentTime, MUSIC_FADE_IN)
      }
      for (const type of GESTURES) window.addEventListener(type, retry, true)
    }

    const resume = (at = ctx.currentTime, fade = 1) => {
      if (!wanted || !decks.length) return
      window.clearTimeout(pauseTimer)
      const d = decks[live]
      const track = tracks[d.track]
      if ('mediaSession' in navigator && 'MediaMetadata' in window) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: track.artist, album: 'SAMKIEL' })
      }
      void d.el.play().then(
        () => fadeTo(MUSIC_LEVEL, at, fade),
        (err: unknown) => {
          if (wanted && err instanceof DOMException && err.name === 'NotAllowedError') retryOnGesture()
        },
      )
      lastT = 0
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    const pause = (fade = 0.25) => {
      if (!decks.length) return
      fadeTo(0, ctx.currentTime, fade)
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(pauseTimer)
      pauseTimer = window.setTimeout(() => {
        decks.forEach((d) => d.el.pause())
        armIdle()
      }, fade * 1000 + 30)
    }

    return {
      /**
       * Fades the music in over about two seconds, `delay` seconds from now. Does nothing without tracks.
       * Call it inside the gesture where possible: Safari only lets a media element start there.
       */
      start(delay = 0) {
        if (!tracks.length) return
        wanted = true
        if (!decks.length) {
          decks = [deck(0), deck(1 % tracks.length)]
          decks[0].el.preload = 'auto'
          decks[0].level.gain.value = 1
        }
        // Also when already playing: a pause still fading out is called off
        resume(ctx.currentTime + delay, MUSIC_FADE_IN)
      },
      resume: () => resume(ctx.currentTime, 1),
      pause,
      stop() {
        wanted = false
        clearRetry()
        pause(0.04)
      },
      playing: () => playing,
      wanted: () => wanted,
    }
  })()

  // Nothing plays yet: let the context sleep unless something does
  armIdle()

  return {
    logo,
    /** The tok on its own, as when the contact form reports the message sent. */
    tok: (level = 1) => run(() => wood(ctx.currentTime + 0.01, D3, TOK * level, 0.045, 'ui', true)),
    send,
    /** The reply lands: a low wooden pop in the tok's tone. */
    pop: (level = 1) => run(() => wood(ctx.currentTime + 0.01, 220, 0.022 * level, 0.03, 'zox', false)),
    /** One of the logo's notes, very quiet: a summary point lands. */
    note: (i: 0 | 1 | 2, level = 1) => run(() => tone(NOTES[i], ctx.currentTime + 0.01, 0.0145 * level, 0.05, 'zox')),
    pen,
    pageTurn,
    hover,
    tap,
    scrollSweep,
    claim,
    music,
    /** Switching off: everything goes quiet within 40 ms and nothing scheduled plays. */
    mute() {
      const t = ctx.currentTime
      hold(master.gain, t)
      master.gain.linearRampToValueAtTime(0, t + 0.04)
      stopVoices(() => true, 0.04)
      music.stop()
    },
    unmute() {
      const t = ctx.currentTime
      master.gain.cancelScheduledValues(t)
      master.gain.setValueAtTime(MASTER, t)
    },
    /** The tab is hidden: cues stop and the music pauses until the visitor comes back. */
    hide() {
      stopVoices(() => true, 0.04)
      music.pause()
    },
  }
}

export type Engine = ReturnType<typeof createEngine>
