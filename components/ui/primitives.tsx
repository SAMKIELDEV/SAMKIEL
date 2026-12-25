import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { ProductStatus } from '@/lib/site'
import { cn } from '@/lib/utils'

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-10', className)}>{children}</div>
)

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors'
const variants: Record<Variant, string> = {
  primary: 'bg-accent text-bg hover:bg-accent-hover',
  secondary: 'border border-line-strong text-text hover:border-muted hover:bg-surface',
}

/** The button look, for a real <button> that sits beside ButtonLinks. */
export const buttonClass = (variant: Variant = 'primary', className?: string) => cn(base, variants[variant], className)

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  /** Opens off-site in a new tab and shows an outward arrow. */
  external?: boolean
}

export const ButtonLink = ({ href, children, variant = 'primary', className, external }: ButtonLinkProps) => {
  const cls = buttonClass(variant, className)
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <ArrowUpRight size={16} aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}

/**
 * Ends a sentence on the orange full stop that drops in the first time it is seen
 * (LandOnView with the `.land-stop` rules in app/home.css). The dot stays real text, so
 * the sentence reads as before, and it keeps its last word so it never wraps alone.
 */
export const LandingStop = ({ text }: { text: string }) => {
  if (!text.endsWith('.')) return <>{text}</>
  const body = text.slice(0, -1)
  const cut = body.lastIndexOf(' ') + 1
  return (
    <>
      {body.slice(0, cut)}
      <span className="whitespace-nowrap">
        {body.slice(cut)}
        <span className="land-stop text-accent">.</span>
      </span>
    </>
  )
}

/**
 * Heading (+ optional intro) at the top of a section. With `land`, a plain-string title's
 * full stop lands once in view: kept to the home page's main headings so it stays special.
 */
export const SectionHeader = ({
  title,
  intro,
  className,
  as: Tag = 'h2',
  land = false,
}: {
  title: ReactNode
  intro?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
  land?: boolean
}) => {
  const landing = land && typeof title === 'string'
  return (
    <div className={cn('max-w-3xl', className)}>
      <Tag
        {...(landing && { 'data-land': '' })}
        className="text-[36px] leading-[1.02] tracking-[-0.04em] sm:text-5xl md:text-[64px]"
      >
        {landing ? <LandingStop text={title} /> : title}
      </Tag>
      {intro && <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{intro}</p>}
    </div>
  )
}

// The word carries the meaning; the dot is a hint (hollow while a product is still in testing).
const statusDot: Record<ProductStatus, string> = {
  'In testing': 'border border-amber-400',
  Beta: 'bg-amber-400',
  Live: 'bg-emerald-400',
}

export const StatusBadge = ({ status }: { status: ProductStatus }) => (
  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-2.5 py-1 text-xs text-muted">
    <span aria-hidden className={cn('h-1.5 w-1.5 rounded-full', statusDot[status])} />
    {status}
  </span>
)

/** A plain list of titled points separated by hairlines: principles, features, offers. */
export const PointList = ({ items, className }: { items: { title: string; body: string }[]; className?: string }) => (
  <ul className={cn('grid grid-cols-1 gap-x-10 md:grid-cols-3', className)}>
    {items.map((item) => (
      <li key={item.title} className="border-t border-line py-6 md:py-8">
        <h3 className="text-xl leading-snug md:text-2xl">{item.title}</h3>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{item.body}</p>
      </li>
    ))}
  </ul>
)
