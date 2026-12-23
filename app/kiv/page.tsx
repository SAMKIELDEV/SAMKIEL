import type { Metadata } from 'next'
import Image from 'next/image'
import { Container, SectionHeader } from '@/components/ui/primitives'
import { ProductCta, ProductHero } from '@/components/products/ProductHero'
import { products } from '@/lib/site'

const kiv = products.find((p) => p.slug === 'kiv')!

export const metadata: Metadata = {
  title: 'Kiv — daily check-in and micro-journaling',
  description:
    'Kiv is a micro-journaling app by SAMKIEL. One simple prompt a day, short entries and no streaks to break.',
  alternates: { canonical: '/kiv' },
}

const features = [
  { title: 'Daily check-ins', body: 'A simple prompt each day to reflect on how you feel. No pressure, and no streaks to break.' },
  { title: 'Micro-journaling', body: 'Short entries with no word counts or templates. Just you and your thoughts.' },
  { title: 'One account', body: 'Sign in with your SAMKIEL ID, the same account that works across every SAMKIEL product.' },
]

export default function KivPage() {
  return (
    <>
      <ProductHero
        product={kiv}
        secondary={{ href: '#features', label: 'What you get' }}
        visual={
          <div className="relative aspect-square w-full max-w-[440px] overflow-hidden rounded-3xl border border-line">
            <Image
              src="/assets/kiv-hero.png"
              alt="An open Kiv journal with a pen resting on it"
              fill
              priority
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover"
            />
          </div>
        }
      />

      <section id="features" className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader
            eyebrow="What you get"
            title={
              <>
                Reflection, <span className="serif-accent text-accent">without the homework.</span>
              </>
            }
          />
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {features.map((f) => (
              <li key={f.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="text-xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ProductCta product={kiv} line="A minute a day is enough to start." />
    </>
  )
}
