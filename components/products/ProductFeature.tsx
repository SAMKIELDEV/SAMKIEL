import Image from 'next/image'
import { Check } from 'lucide-react'
import { ButtonLink, StatusBadge } from '@/components/ui/primitives'
import { ZoxChat } from '@/components/ui/ZoxChat'
import type { Product } from '@/lib/site'

/** Large product card used on the home page: copy on one side, a visual on the other. */
export const ProductFeature = ({ product, flip = false }: { product: Product; flip?: boolean }) => (
  <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
    <div className={`flex flex-col p-6 sm:p-8 md:p-12 ${flip ? 'lg:order-2' : ''}`}>
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
        <img src={product.logo} alt="" width={40} height={40} className="h-10 w-10 rounded-xl" />
        <div>
          <h3 className="text-2xl">{product.name}</h3>
          <p className="text-sm text-dim">{product.host}</p>
        </div>
        <span className="ml-auto">
          <StatusBadge status={product.status} />
        </span>
      </div>

      <p className="mt-8 text-2xl leading-snug text-text md:mt-10 md:text-3xl">
        {product.headline} <span className="serif-accent text-accent">{product.accent}</span>
      </p>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{product.description}</p>

      <ul className="mt-7 space-y-3">
        {product.points.map((pt) => (
          <li key={pt} className="flex items-start gap-3 text-sm text-text">
            <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent" />
            {pt}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
        <ButtonLink href={product.url} external>
          Open {product.name}
        </ButtonLink>
        <ButtonLink href={`/${product.slug}`} variant="secondary" arrow>
          About {product.name}
        </ButtonLink>
      </div>
    </div>

    <div
      className={`relative min-h-[300px] border-t border-line bg-surface-2 sm:min-h-[360px] lg:border-t-0 ${
        flip ? 'lg:order-1 lg:border-r' : 'lg:border-l'
      }`}
    >
      {product.slug === 'kiv' ? (
        <Image
          src="/assets/kiv-hero.png"
          alt="An open Kiv journal with a pen resting on it"
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center p-6 sm:p-10">
          <ZoxChat />
        </div>
      )}
    </div>
  </article>
)
