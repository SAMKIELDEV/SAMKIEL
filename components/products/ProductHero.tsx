import type { ReactNode } from 'react'
import { ButtonLink, Container, StatusBadge } from '@/components/ui/primitives'
import { RiseWords } from '@/components/motion/RiseWords'
import type { Product } from '@/lib/site'

/** Top of a product page: name, status, headline, actions and the product at work. */
export const ProductHero = ({ product, visual, secondary }: { product: Product; visual: ReactNode; secondary: { href: string; label: string } }) => (
  <section>
    <Container className="grid grid-cols-1 items-center gap-14 pb-16 pt-12 sm:pt-16 md:pb-24 md:pt-24 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
          <img src={product.logo} alt="" width={44} height={44} className="h-11 w-11 rounded-xl" />
          <p className="text-lg text-white">
            {product.name} <span className="text-dim">by SAMKIEL</span>
          </p>
          <StatusBadge status={product.status} />
        </div>
        <h1 className="mt-8 text-[46px] leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-[80px]">
          <RiseWords text={product.headline} />{' '}
          <RiseWords text={product.accent} start={product.headline.split(' ').length} className="serif-accent text-accent" />
        </h1>
        <p className="mt-7 max-w-lg text-base leading-relaxed text-muted md:text-lg">{product.description}</p>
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
      <h2 className="mx-auto max-w-2xl text-[36px] leading-[1.04] tracking-[-0.04em] sm:text-5xl md:text-[56px]">{line}</h2>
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
