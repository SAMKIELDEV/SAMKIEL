'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react'
import { withSound } from '@/components/sound/store'
import type { PenHandle } from '@/components/sound/engine'
import { localDay, promptForDay } from '@/lib/kiv-prompts'
import { cn } from '@/lib/utils'

interface Line {
  text: string
  delay: number
  duration: number
}

interface KivYourLineProps {
  /** The handwriting face's class from KivDemo, so the font is declared once. */
  handClass: string
  msPerChar: number
  pause: number
  /** Escape: back to the example entry. */
  onClose: () => void
  /** The line is written and the field is gone: KivDemo moves focus on. */
  onWritten: () => void
}

const START = 250
const KIV_URL = 'https://kiv.samkiel.tech'
// At most three lines: a long answer is written a little smaller rather than spill down the page
const MAX_LINES = 3
const SCALES = [1, 0.9, 0.8, 0.7]

// Cedarville Cursive draws Latin letters only; any other script or emoji is written in Geist italic instead
const LATIN = /^[\s\u0020-\u024F\u1E00-\u1EFF\u2000-\u206F\u20A0-\u20BF\u2100-\u214F]*$/

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The prompt changes at the visitor's own midnight
function subscribeDay(onChange: () => void) {
  let timer = 0
  const arm = () => {
    const now = new Date()
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    timer = window.setTimeout(() => {
      onChange()
      arm()
    }, midnight.getTime() - now.getTime() + 1000)
  }
  arm()
  return () => window.clearTimeout(timer)
}

/** Breaks the text into lines that fit `width` in `font`, on spaces, or inside a word too long for a line. */
function splitLines(text: string, font: string, width: number) {
  const g = document.createElement('canvas').getContext('2d')
  if (!g) return [text]
  g.font = font
  const fits = (s: string) => g.measureText(s).width <= width
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (fits(next)) {
      line = next
      continue
    }
    if (line) lines.push(line)
    line = ''
    for (const ch of word) {
      if (line && !fits(line + ch)) {
        lines.push(line)
        line = ''
      }
      line += ch
    }
  }
  if (line) lines.push(line)
  return lines
}

/**
 * "Try today's prompt": a fresh page turns over Kiv's example entry with one of Kiv's real prompts.
 * The visitor types one line, presses Enter, and the pen writes it out. Nothing is stored or sent:
 * the text lives in this component's state and is gone when the page closes.
 */
export const KivYourLine = ({ handClass, msPerChar, pause, onClose, onWritten }: KivYourLineProps) => {
  const id = useId()
  const day = useSyncExternalStore(subscribeDay, localDay, () => null)
  const page = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [lines, setLines] = useState<Line[] | null>(null)
  const [plain, setPlain] = useState(false)
  // The written lines' size relative to the page's handwriting
  const [size, setSize] = useState(1)

  useEffect(() => {
    input.current?.focus()
    if (!reducedMotion()) withSound((e) => e.pageTurn())
  }, [])

  // The pen writes the visitor's words when sound is on (no motion, no pen)
  useEffect(() => {
    const root = page.current
    if (!lines || !root || reducedMotion()) return
    let pen: PenHandle | undefined
    withSound((e) => {
      pen = e.pen(root, 'kiv', '.kiv-saved')
    })
    return () => pen?.stop(0.04)
  }, [lines])

  const write = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = input.current?.value.replace(/\s+/g, ' ').trim()
    const area = box.current
    if (!text || !area) return
    const style = getComputedStyle(area)
    const latin = LATIN.test(text)
    // Other scripts and emoji are set in Geist italic at 0.8 of the handwriting's size
    const base = latin ? 1 : 0.8
    const fontAt = (scale: number) => {
      const px = parseFloat(style.fontSize) * base * scale
      return latin ? `${px}px ${style.fontFamily}` : `italic ${px}px ${getComputedStyle(document.body).fontFamily}`
    }
    // Measure the real handwriting, which may still be loading
    if (latin) await document.fonts.load(fontAt(1)).catch(() => [])
    let scale = 1
    let parts: string[] = []
    for (scale of SCALES) {
      parts = splitLines(text, fontAt(scale), area.clientWidth - 4)
      if (parts.length <= MAX_LINES) break
    }
    setPlain(!latin)
    setSize(base * scale)
    setLines(
      parts.reduce<Line[]>((acc, part) => {
        const prev = acc[acc.length - 1]
        const delay = prev ? prev.delay + prev.duration + pause : START
        return [...acc, { text: part, delay, duration: [...part].length * msPerChar }]
      }, []),
    )
    onWritten()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Escape') return
    e.stopPropagation()
    onClose()
  }

  const last = lines?.[lines.length - 1]
  const noteAt = last ? last.delay + last.duration + pause : 0
  // Once the field is gone, the prompt is plain text rather than its label
  const Prompt = lines ? 'p' : 'label'

  return (
    <div
      ref={page}
      onKeyDown={onKeyDown}
      className="kiv-page kiv-yours col-start-1 row-start-1 w-full rotate-[0.6deg] rounded-[22px] py-7 pl-[3.6rem] pr-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] sm:py-8"
    >
      <div className="flex items-baseline justify-between text-[13px]">
        <span className="font-medium">Today</span>
        <span className="text-ink/80">Kiv</span>
      </div>
      <form onSubmit={write} className="mt-4">
        <Prompt htmlFor={lines ? undefined : id} className="block min-h-[1.375em] text-[17px] font-medium leading-snug tracking-tight">
          {day === null ? '' : promptForDay(day)}
        </Prompt>
        <p className="mt-1 text-[13px] text-ink/80">One of Kiv&apos;s questions. A new one tomorrow.</p>
        <div ref={box} className={cn('kiv-lines mt-3', handClass)}>
          {lines ? (
            lines.map((line, i) => (
              <span
                key={`${i}-${line.text}`}
                className={cn('hand-line', plain && 'kiv-plain')}
                style={{ '--d': `${line.delay}ms`, '--dur': `${line.duration}ms`, fontSize: size === 1 ? undefined : `${size}em` } as CSSProperties}
              >
                {line.text}
              </span>
            ))
          ) : (
            <input
              ref={input}
              id={id}
              name="line"
              type="text"
              maxLength={75}
              enterKeyHint="done"
              autoComplete="off"
              autoCapitalize="sentences"
              placeholder="One short line"
              className="kiv-input placeholder:text-ink/60"
            />
          )}
        </div>
        {!lines && (
          <button type="submit" className="mt-3 min-h-10 text-[13px] font-medium underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
            Write it
          </button>
        )}
      </form>
      {lines && (
        <p className="kiv-saved mt-5 text-[13px] text-ink/80" style={{ '--d': `${noteAt}ms` } as CSSProperties}>
          Nothing was sent or saved. Kiv keeps the real ones.{' '}
          <a
            href={KIV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
          >
            Keep going in Kiv
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
      <p role="status" className="sr-only">
        {lines ? 'Written. Nothing was sent or saved.' : ''}
      </p>
    </div>
  )
}
