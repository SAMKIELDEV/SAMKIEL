'use client'

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import dynamic from 'next/dynamic'
import { Check, PenLine } from 'lucide-react'
import { Cedarville_Cursive } from 'next/font/google'
import { useSequence, type DemoState } from '@/components/motion/useSequence'
import { ReplayButton } from '@/components/demos/ReplayButton'
import { useSoundReady, withSound } from '@/components/sound/store'
import type { PenHandle } from '@/components/sound/engine'
import { cn } from '@/lib/utils'

// Only this demo uses the handwriting, so it is not preloaded on every page.
const hand = Cedarville_Cursive({ weight: '400', subsets: ['latin'], display: 'swap', preload: false })

// One of Kiv's own daily prompts (kiv/lib/prompts/index.ts), and the app's words once you have checked in
const PROMPT = "What's something small that went well?"
const ENTRY = ['Shipped the draft by noon.', 'Long walk home after,', 'called Mum on the way.', 'Small day. Good day.']
const MS_PER_CHAR = 52
const PAUSE = 280
const START = 500

// Each line starts when the one before it is finished, after a short pause.
const LINES = ENTRY.reduce<{ text: string; delay: number; duration: number }[]>((acc, text) => {
  const prev = acc[acc.length - 1]
  const delay = prev ? prev.delay + prev.duration + PAUSE : START
  return [...acc, { text, delay, duration: text.length * MS_PER_CHAR }]
}, [])
const LAST = LINES[LINES.length - 1]
const SAVED_AT = LAST.delay + LAST.duration + PAUSE
const TIMES = [SAVED_AT + 600] as const

// The visitor's own page loads on the first click of "Try today's prompt", never with the page
const KivYourLine = dynamic(() => import('@/components/demos/KivYourLine').then((m) => m.KivYourLine), { ssr: false })
const prefetchYourLine = () => {
  void import('@/components/demos/KivYourLine')
}

/**
 * Kiv's pen while the entry writes itself, when sound is on: it follows the CSS animation,
 * lifts at each gap between words, and ends on the quietest tok. It fades out if the demo
 * scrolls away, and stops on Replay, when switched off or when the tab is hidden.
 */
function usePen(figure: RefObject<HTMLElement | null>, page: RefObject<HTMLDivElement | null>, state: DemoState | undefined, runId: number) {
  const ready = useSoundReady()
  const playing = state === 'playing'
  // The run that scrolled away: it stays quiet
  const faded = useRef(0)

  useEffect(() => {
    const root = page.current
    const el = figure.current
    if (!ready || !playing || runId === 0 || faded.current === runId || !root || !el) return
    let pen: PenHandle | undefined
    withSound((e) => {
      pen = e.pen(root, 'kiv', '.kiv-saved')
    })
    // useSequence stops watching once the demo starts, so the pen keeps its own eye on it
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting || !pen) return
      faded.current = runId
      pen.stop(0.25)
      pen = undefined
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      pen?.stop(0.04)
    }
  }, [figure, page, ready, playing, runId])
}

/** Today's Kiv entry, written out by hand when scrolled into view. */
export const KivDemo = ({ className }: { className?: string }) => {
  const { ref, state, runId, replay } = useSequence<HTMLElement>(TIMES)
  const page = useRef<HTMLDivElement>(null)
  const replayButton = useRef<HTMLButtonElement>(null)
  const tryButton = useRef<HTMLButtonElement>(null)
  const [yours, setYours] = useState(false)
  usePen(ref, page, state, runId)

  const replaySample = () => {
    setYours(false)
    replay()
  }
  const closeYours = () => {
    setYours(false)
    tryButton.current?.focus()
  }
  // Once the visitor's line is written, focus moves on to Replay (hidden when motion is reduced)
  const written = () => (state === 'static' ? tryButton : replayButton).current?.focus()

  return (
    <figure ref={ref} data-state={state} className={cn('demo kiv-demo flex w-full max-w-[420px] flex-col items-center', className)}>
      <figcaption className="sr-only">
        An example Kiv check-in. Today&apos;s prompt asks for something small that went well, and the answer reads:{' '}
        {ENTRY.join(' ')}
      </figcaption>

      <div className="grid w-full">
        <div
          key={runId}
          ref={page}
          aria-hidden
          className="kiv-page col-start-1 row-start-1 w-full -rotate-1 rounded-[22px] py-7 pl-[3.6rem] pr-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] sm:py-8"
        >
          <div className="flex items-baseline justify-between text-[13px]">
            <span className="font-medium">Today</span>
            <span className="opacity-60">Kiv</span>
          </div>
          <p className="mt-4 text-[17px] font-medium leading-snug tracking-tight">{PROMPT}</p>
          <div className={cn('kiv-lines mt-3', hand.className)}>
            {LINES.map((line) => (
              <span
                key={line.text}
                className="hand-line"
                style={{ '--d': `${line.delay}ms`, '--dur': `${line.duration}ms` } as CSSProperties}
              >
                {line.text}
              </span>
            ))}
          </div>
          <p className="kiv-saved mt-5 flex items-center gap-1.5 text-[13px] opacity-70" style={{ '--d': `${SAVED_AT}ms` } as CSSProperties}>
            <Check size={14} />
            Checked in today
          </p>
        </div>
        {yours && (
          <KivYourLine handClass={hand.className} msPerChar={MS_PER_CHAR} pause={PAUSE} onClose={closeYours} onWritten={written} />
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <ReplayButton ref={replayButton} onClick={replaySample} label="Replay the Kiv entry" className="mt-0" />
        <button
          ref={tryButton}
          type="button"
          onClick={() => (yours ? closeYours() : setYours(true))}
          onPointerEnter={prefetchYourLine}
          onFocus={prefetchYourLine}
          className="kiv-try inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted hover:border-line-strong hover:text-white"
        >
          <PenLine size={14} aria-hidden />
          {yours ? 'Back to the example' : "Try today's prompt"}
        </button>
      </div>
    </figure>
  )
}
