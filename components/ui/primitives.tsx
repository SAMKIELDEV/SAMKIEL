import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-10', className)}>{children}</div>
)

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn('eyebrow', className)}>{children}</p>
)

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors'
const variants: Record<Variant, string> = {
  primary: 'bg-accent text-bg hover:bg-accent-hover',
  secondary: 'border border-line-strong text-text hover:border-muted hover:bg-surface',
}

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  /** Opens off-site in a new tab and shows an outward arrow. */
  external?: boolean
  /** Shows a forward arrow on internal links. */
  arrow?: boolean
}

export const ButtonLink = ({ href, children, variant = 'primary', className, external, arrow }: ButtonLinkProps) => {
  const cls = cn(base, variants[variant], className)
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
      {arrow && <ArrowRight size={16} aria-hidden />}
    </Link>
  )
}

/** Eyebrow + heading (+ optional intro) used at the top of each section. */
export const SectionHeader = ({
  eyebrow,
  title,
  intro,
  className,
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
}) => (
  <div className={cn('max-w-3xl', className)}>
    {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
    <Tag className="text-[34px] leading-[1.05] sm:text-5xl md:text-6xl">{title}</Tag>
    {intro && <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{intro}</p>}
  </div>
)

export const StatusBadge = ({ status }: { status: 'Beta' | 'Live' }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
    <span aria-hidden className={cn('h-1.5 w-1.5 rounded-full', status === 'Live' ? 'bg-emerald-400' : 'bg-amber-400')} />
    {status}
  </span>
)
