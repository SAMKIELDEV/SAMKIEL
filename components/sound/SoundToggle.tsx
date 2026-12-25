'use client'

import { useRef, useState, type CSSProperties } from 'react'
import { prefetchSound, toggleSound, useSoundOn } from '@/components/sound/store'

const HINT_KEY = 'samkiel:sound-hint'

// iPhone, iPod, or an iPad that reports itself as a Mac
const isIOS = () =>
  /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

const bar = (i: number, flat: number) => ({ '--i': i, '--flat': flat }) as CSSProperties

/**
 * The header's Sound switch. Its glyph is the headline in miniature: off, three bars lie flat;
 * on, they stand and an orange dot lands at the end. Without scripts there is no sound, so it hides.
 */
export const SoundToggle = () => {
  const on = useSoundOn()
  const ref = useRef<HTMLButtonElement>(null)
  const [hint, setHint] = useState(false)

  const onClick = () => {
    if (!ref.current || !toggleSound(ref.current) || !isIOS()) return
    // The first time sound goes on in iOS, say why a silenced phone stays quiet
    try {
      if (localStorage.getItem(HINT_KEY)) return
      localStorage.setItem(HINT_KEY, '1')
    } catch {
      return
    }
    setHint(true)
    window.setTimeout(() => setHint(false), 4500)
  }

  return (
    <span className="relative flex">
      <button
        ref={ref}
        type="button"
        data-sound-toggle
        aria-pressed={on}
        onClick={onClick}
        onPointerEnter={prefetchSound}
        onPointerDown={prefetchSound}
        onFocus={prefetchSound}
        className="sound-toggle inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line text-sm text-muted transition-colors hover:border-line-strong hover:text-white lg:h-10 lg:px-4"
      >
        <svg viewBox="0 0 22 16" width="22" height="16" aria-hidden className="sound-glyph shrink-0">
          <rect className="bar" x="1" y="7" width="2.6" height="7" rx="1.3" style={bar(0, 0.23)} />
          <rect className="bar" x="5.7" y="4" width="2.6" height="10" rx="1.3" style={bar(1, 0.16)} />
          <rect className="bar" x="10.4" y="1" width="2.6" height="13" rx="1.3" style={bar(2, 0.123)} />
          <circle className="dot" cx="17.8" cy="12.3" r="1.8" />
        </svg>
        <span className="sr-only lg:not-sr-only">Sound</span>
      </button>
      <span
        role="status"
        className={
          hint
            ? 'pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs text-text'
            : 'sr-only'
        }
      >
        {hint ? 'Silent mode keeps these quiet' : ''}
      </span>
    </span>
  )
}
