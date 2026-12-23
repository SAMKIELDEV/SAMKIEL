'use client'

import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { Cedarville_Cursive } from 'next/font/google'
import { useSequence } from '@/components/motion/useSequence'
import { ReplayButton } from '@/components/demos/ReplayButton'
import { cn } from '@/lib/utils'

// Only this demo uses the handwriting, so it is not preloaded on every page.
const hand = Cedarville_Cursive({ weight: '400', subsets: ['latin'], display: 'swap', preload: false })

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

/** Today's Kiv entry, written out by hand when scrolled into view. */
export const KivDemo = ({ className }: { className?: string }) => {
  const { ref, state, runId, replay } = useSequence<HTMLElement>(TIMES)

  return (
    <figure ref={ref} data-state={state} className={cn('demo kiv-demo flex w-full max-w-[420px] flex-col items-center', className)}>
      <figcaption className="sr-only">
        An example Kiv check-in. Today&apos;s prompt asks what made the day feel good, and the answer is written by hand:{' '}
        {ENTRY.join(' ')}
      </figcaption>

      <div
        key={runId}
        aria-hidden
        className="kiv-page w-full -rotate-1 rounded-[22px] py-7 pl-[3.6rem] pr-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] sm:py-8"
      >
        <div className="flex items-baseline justify-between text-[13px]">
          <span className="font-medium">Today</span>
          <span className="opacity-60">Kiv</span>
        </div>
        <p className="mt-4 text-[17px] font-medium leading-snug tracking-tight">What made today feel good?</p>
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
          Saved. See you tomorrow.
        </p>
      </div>

      <ReplayButton onClick={replay} label="Replay the Kiv entry" />
    </figure>
  )
}
