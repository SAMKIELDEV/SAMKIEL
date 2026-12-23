import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { StatusBadge } from '@/components/ui/primitives'
import { products } from '@/lib/site'
import { cn } from '@/lib/utils'

const delayStyle = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * The studio's products as an index, one hairline row each.
 * With `draw`, the rules draw in and the rows fade up on page load, starting at `delay` ms.
 */
export const ProductIndex = ({ draw = false, delay = 0, className }: { draw?: boolean; delay?: number; className?: string }) => (
  <ul className={cn('rule-list', draw && 'draw', className)}>
    {products.map((p, i) => (
      <li key={p.slug} style={draw ? delayStyle(delay + i * 110) : undefined}>
        <Link
          href={`/${p.slug}`}
          className={cn(
            'index-link relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-5 sm:gap-x-6 md:py-7',
            draw && 'fade-up',
          )}
          style={draw ? delayStyle(delay + 160 + i * 110) : undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
          <img src={p.logo} alt="" width={48} height={48} className="h-11 w-11 rounded-xl md:h-12 md:w-12" />
          <span className="min-w-0 sm:grid sm:grid-cols-[minmax(6rem,11rem)_1fr] sm:items-baseline sm:gap-6">
            <span className="block text-2xl tracking-[-0.03em] text-white md:text-[32px]">{p.name}</span>
            <span className="mt-0.5 block text-sm text-muted sm:mt-0 md:text-base">{p.oneLiner}</span>
          </span>
          <span className="flex items-center gap-4">
            <span className="hidden sm:inline-flex">
              <StatusBadge status={p.status} />
            </span>
            <ArrowRight size={20} aria-hidden className="index-arrow text-dim" />
          </span>
        </Link>
      </li>
    ))}
  </ul>
)
