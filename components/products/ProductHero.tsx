import type { ReactNode } from 'react'
import { ButtonLink, Container, StatusBadge } from '@/components/ui/primitives'
import type { Product } from '@/lib/site'

/** Top of a product page: name, status, headline, actions and a visual. */
export const ProductHero = ({ product, visual, secondary }: { product: Product; visual: ReactNode; secondary: { href: string; label: string } }) => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden
      className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[860px] max-w-none -translate-x-1/2 rounded-full opacity-60"
      style={{ background: 'radial-gradient(closest-side, rgb(var(--accent-rgb)/0.18), transparent)' }}
    />
    <Container className="relative grid grid-cols-1 items-center gap-12 pb-16 pt-12 sm:pt-16 md:pb-24 md:pt-24 lg:grid-cols-2">
      <div>
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
          <img src={product.logo} alt="" width={44} height={44} className="h-11 w-11 rounded-xl" />
          <p className="text-lg text-white">
            {product.name} <span className="text-dim">by SAMKIEL</span>
          </p>
          <StatusBadge status={product.status} />
        </div>
        <h1 className="mt-8 text-[42px] leading-[1.04] sm:text-6xl md:text-7xl">
          {product.headline} <span className="serif-accent text-accent">{product.accent}</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">{product.description}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={product.url} external>
            Open {product.name}
          </ButtonLink>
          <ButtonLink href={secondary.href} variant="secondary">
            {secondary.label}
          </ButtonLink>
        </div>
      </div>
      <div className="flex justify-center lg:justify-end">{visual}</div>
    </Container>
  </section>
)

/** Closing call to action shared by product pages. */
export const ProductCta = ({ product, line }: { product: Product; line: string }) => (
  <section className="border-t border-line py-20 md:py-28">
    <Container className="text-center">
      <h2 className="mx-auto max-w-2xl text-[32px] leading-[1.08] sm:text-5xl">{line}</h2>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href={product.url} external>
          Open {product.name}
        </ButtonLink>
        <ButtonLink href="/#products" variant="secondary">
          See all products
        </ButtonLink>
      </div>
    </Container>
  </section>
)
