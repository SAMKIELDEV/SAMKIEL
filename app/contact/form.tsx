'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { briefFromSearch, budgets, timelines, topics } from '@/lib/contact'
import { playSent } from '@/components/sound/store'

type Status = { kind: 'idle' | 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

const field =
  'w-full rounded-xl border border-line-strong bg-surface px-4 py-3 text-base text-white placeholder:text-dim transition-colors focus:border-accent focus:outline-none'
const label = 'mb-2 block text-sm font-medium text-text'
// Shown only as the page's #target, after a post made without scripts
const outcome = 'hidden rounded-xl border px-4 py-3 text-sm target:block focus:outline-none'

export const ContactForm = () => {
  const [topic, setTopic] = useState<string>(topics[0])
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const nameRef = useRef<HTMLInputElement>(null)
  const timelineRef = useRef<HTMLSelectElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  // Arriving from the home page's "Finish the sentence" (/contact?kind=…&for=…&when=…):
  // start the message with their sentence, set the timeline, and begin at Name. Reading
  // the URL here, not on the server, keeps this page static.
  useEffect(() => {
    const brief = briefFromSearch(window.location.search)
    if (!brief) return
    if (timelineRef.current) timelineRef.current.value = brief.timeline
    if (messageRef.current && !messageRef.current.value) messageRef.current.value = brief.message
    nameRef.current?.focus()
  }, [])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form))
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(json.error || 'Your message did not send. Please try again.')
      form.reset()
      setTopic(topics[0])
      setStatus({ kind: 'sent' })
      playSent()
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' })
    }
  }

  const isProject = topic === topics[0]

  return (
    // Without scripts the browser posts the fields itself and comes back to #sent or #not-sent
    <form method="post" action="/api/contact" onSubmit={onSubmit} className="space-y-5">
      <p id="sent" tabIndex={-1} className={`${outcome} border-line-strong text-text`}>
        Thanks, your message is in. We&apos;ll reply by email.
      </p>
      <p id="not-sent" tabIndex={-1} className={`${outcome} border-accent text-accent`}>
        Your message did not send. Please try again or email hello@samkiel.tech.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input ref={nameRef} id="name" name="name" required autoComplete="name" maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className={label}>What&apos;s it about?</label>
        <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      {isProject && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="budget" className={label}>Budget</label>
            <select id="budget" name="budget" defaultValue={budgets[0]} className={field}>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="timeline" className={label}>Timeline</label>
            <select ref={timelineRef} id="timeline" name="timeline" defaultValue={timelines[0]} className={field}>
              {timelines.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className={label}>
          {isProject ? 'What are you building?' : 'Your message'}
        </label>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          placeholder={isProject ? 'The problem, who it is for, and anything you already have.' : ''}
          className={`${field} resize-y`}
        />
      </div>

      {/* Honeypot for bots; hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 text-sm font-medium text-bg transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.kind === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status.kind === 'sent' && <span className="text-text">Thanks, your message is in. We&apos;ll reply by email.</span>}
          {status.kind === 'error' && <span className="text-accent">{status.message}</span>}
        </p>
      </div>
    </form>
  )
}
