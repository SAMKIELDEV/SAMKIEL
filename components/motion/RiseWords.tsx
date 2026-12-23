import { Fragment, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/**
 * Splits a heading into words that rise into place on page load, one after another.
 * Pure CSS, so it runs before hydration; with reduced motion the words are simply there.
 * `start` continues the stagger from an earlier RiseWords in the same heading.
 */
export const RiseWords = ({ text, start = 0, className }: { text: string; start?: number; className?: string }) => {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="rise-mask">
            <span className={cn('rise', className)} style={{ '--i': start + i } as CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  )
}
