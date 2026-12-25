import { ButtonLink, StatusBadge } from '@/components/ui/primitives'
import { KivDemo } from '@/components/demos/KivDemo'
import { ZoxDemo } from '@/components/demos/ZoxDemo'
import type { Product } from '@/lib/site'
import { cn } from '@/lib/utils'

/** A product on the home page: what it is on one side, the product at work on the other. */
export const ProductFeature = ({ product, flip = false }: { product: Product; flip?: boolean }) => (
  <article className="grid grid-cols-1 items-center gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
    <div className={cn('flex flex-col', flip && 'lg:order-2')}>
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
        <img src={product.logo} alt="" width={40} height={40} className="h-10 w-10 rounded-xl" />
        <div className="leading-tight">
          <h3 className="text-2xl">{product.name}</h3>
          <p className="text-sm text-dim">{product.host}</p>
        </div>
        <span className="ml-auto lg:ml-3">
          <StatusBadge status={product.status} />
        </span>
      </div>

      <p className="mt-8 text-[30px] leading-[1.08] tracking-[-0.035em] text-white md:mt-10 md:text-[44px]">
        {product.headline} <span className="text-muted">{product.accent}</span>
      </p>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{product.description}</p>

      <ul className="mt-7 space-y-2.5">
        {product.points.map((pt) => (
          <li key={pt} className="flex items-start gap-3 text-[15px] text-text">
            <span aria-hidden className="mt-[0.62em] h-[3px] w-3 shrink-0 rounded-full bg-accent" />
            {pt}
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={product.url} external>
          Open {product.name}
        </ButtonLink>
        <ButtonLink href={`/${product.slug}`} variant="secondary">
          About {product.name}
        </ButtonLink>
      </div>
    </div>

    <div className={cn('flex justify-center rounded-[32px] bg-surface px-4 pb-6 pt-10 sm:px-10 sm:pb-8 sm:pt-14', flip && 'lg:order-1')}>
      {product.slug === 'kiv' ? <KivDemo /> : <ZoxDemo />}
    </div>
  </article>
)
