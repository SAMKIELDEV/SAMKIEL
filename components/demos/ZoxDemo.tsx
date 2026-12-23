'use client'

import { Mic, Paperclip } from 'lucide-react'
import { useSequence } from '@/components/motion/useSequence'
import { ReplayButton } from '@/components/demos/ReplayButton'
import { cn } from '@/lib/utils'

// When each part of the chat appears, in ms after the demo comes into view:
// 1 the PDF is sent, 2 it is read, 3 Zox is typing, 4 the reply starts,
// 5–7 the three points, 8 the follow-up question.
const TIMES = [350, 1150, 1550, 3150, 3650, 4150, 4650, 5750] as const

const POINTS = [
  'Price settles where supply meets demand.',
  'A price cap below that point causes shortages.',
  'Exam tip: practise drawing both curves.',
]

const Ticks = ({ read }: { read: boolean }) => (
  <svg viewBox="0 0 16 10" width="16" height="10" aria-hidden className={read ? 'opacity-90' : 'opacity-50'}>
    <path d="M1 5.2l3.1 3.1L10.4 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    {read && <path d="M7.4 8.3L13.7 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
  </svg>
)

/** A Zox conversation that plays out like a real WhatsApp chat when scrolled into view. */
export const ZoxDemo = ({ className }: { className?: string }) => {
  const { ref, step, state, runId, replay } = useSequence<HTMLElement>(TIMES)
  const on = (n: number) => step >= n

  return (
    <figure ref={ref} data-state={state} className={cn('demo flex w-full max-w-[380px] flex-col items-center', className)}>
      <figcaption className="sr-only">
        An example chat with Zox on WhatsApp. A student sends lecture notes as a PDF and asks for a summary. Zox replies
        with the three key points and offers a short quiz.
      </figcaption>

      <div
        key={runId}
        aria-hidden
        className="w-full overflow-hidden rounded-[28px] border border-line bg-bg shadow-[0_40px_80px_-32px_rgb(0_0_0/0.85)]"
      >
        <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative icon */}
          <img src="/assets/zox-icon.svg" alt="" width={36} height={36} className="h-9 w-9 rounded-full bg-surface-2 p-1.5" />
          <div className="leading-tight">
            <p className="text-[15px] text-white">Zox</p>
            <p className={cn('text-xs transition-colors', step === 3 ? 'text-accent' : 'text-dim')}>
              {step === 3 ? 'typing…' : 'online'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 px-3 pb-4 pt-3 text-[13.5px] leading-snug">
          <p className="mx-auto mb-1 rounded-full bg-surface px-3 py-1 text-[11px] text-dim">Today</p>

          <div className="bit ml-auto w-[80%] rounded-2xl rounded-br-md bg-accent p-1.5 text-bg" data-on={on(1)}>
            <div className="flex items-center gap-3 rounded-xl bg-black/10 p-2.5">
              <span className="grid h-10 w-8 shrink-0 place-items-center rounded-md bg-bg text-[9px] font-semibold tracking-wide text-accent">
                PDF
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">lecture-notes.pdf</span>
                <span className="block text-[11px] opacity-70">12 pages • 2.4 MB</span>
              </span>
            </div>
            <p className="px-1.5 pt-2">Summarize this for me</p>
            <p className="flex items-center justify-end gap-1 px-1 text-[10px] opacity-75">
              09:41 <Ticks read={on(2)} />
            </p>
          </div>

          {/* Zox types in the spot where its reply will land */}
          <div className="grid">
            <div
              className="bit col-start-1 row-start-1 flex h-10 w-fit items-center gap-1 self-start rounded-2xl rounded-bl-md bg-surface-2 px-3.5"
              data-on={step === 3}
            >
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
            <div className="bit col-start-1 row-start-1 w-[88%] rounded-2xl rounded-bl-md bg-surface-2 px-3 py-2.5 text-text" data-on={on(4)}>
              <p>Here&apos;s lecture-notes.pdf in three points:</p>
              <ol className="mt-1.5 space-y-1">
                {POINTS.map((point, i) => (
                  <li key={point} className="bit flex gap-2" data-on={on(5 + i)}>
                    <span className="text-accent">{i + 1}.</span>
                    {point}
                  </li>
                ))}
              </ol>
              <p className="mt-1 text-right text-[10px] text-dim">09:42</p>
            </div>
          </div>

          <div className="bit w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-surface-2 px-3 py-2.5 text-text" data-on={on(8)}>
            Want a quick 5-question quiz on it?
            <span className="ml-2 text-[10px] text-dim">09:42</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-line px-3 py-2.5">
          <span className="flex flex-1 items-center gap-2 rounded-full bg-surface px-4 py-2 text-[13px] text-dim">
            <Paperclip size={14} />
            Message
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-bg">
            <Mic size={16} />
          </span>
        </div>
      </div>

      <ReplayButton onClick={replay} label="Replay the Zox chat" />
    </figure>
  )
}
