import type { Metadata } from 'next'
import { Container, PointList, SectionHeader } from '@/components/ui/primitives'
import { ProductCta, ProductHero } from '@/components/products/ProductHero'
import { KivDemo } from '@/components/demos/KivDemo'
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
      <ProductHero product={kiv} secondary={{ href: '#features', label: 'What you get' }} visual={<KivDemo />} />

      <section id="features" className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader title="Reflection, without the homework." />
          <PointList items={features} className="mt-12 md:mt-16" />
        </Container>
      </section>

      <ProductCta product={kiv} line="A minute a day is enough to start." />
    </>
  )
}
