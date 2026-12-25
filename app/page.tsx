import type { CSSProperties } from 'react'
import { ButtonLink, Container, LandingStop, PointList, SectionHeader } from '@/components/ui/primitives'
import { FinishSentence } from '@/components/cta/FinishSentence'
import { LandOnView } from '@/components/motion/LandOnView'
import { RiseWords } from '@/components/motion/RiseWords'
import { AgencyFeature } from '@/components/agency/AgencyFeature'
import { ProductFeature } from '@/components/products/ProductFeature'
import { ProductIndex } from '@/components/products/ProductIndex'
import { LeftOut } from '@/components/sections/LeftOut'
import { MessagePath } from '@/components/sections/MessagePath'
import { agencyWork, products } from '@/lib/site'
import './home.css'

const principles = [
  { title: 'Start with a real problem.', body: 'Every product and every client build begins with something someone actually needs fixed.' },
  { title: 'Build it to last.', body: 'Solid foundations, tested code and sensible choices, so it keeps working as it grows.' },
  { title: 'Keep running it.', body: 'We operate what we ship. Speed, accessibility and the small details get looked after.' },
]

export default function Home() {
  return (
    <>
      {/* Hero: the words rise, the full stop lands, then the product index draws in */}
      <section>
        <Container className="pb-16 pt-14 sm:pt-20 md:pb-24 md:pt-28">
          <h1 className="display">
            <RiseWords text="Software with" />{' '}
            <span className="rise-mask">
              <span className="rise serif-accent text-accent" style={{ '--i': 2 } as CSSProperties}>
                intention<span className="full-stop">.</span>
              </span>
            </span>
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              SAMKIEL has two arms. Our Studio designs, builds and runs its own products. Our Agency builds software
              for clients, with the same care.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#products">Explore our products</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Start a project
              </ButtonLink>
            </div>
          </div>

          <ProductIndex draw delay={650} className="mt-16 md:mt-24" />
        </Container>
      </section>

      {/* Agency work: client builds, kept separate from the Studio products below */}
      <section id="agency" className="border-t border-line py-20 md:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader land title="Built for clients." />
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              Software we design and build for other organisations, then support in production.
            </p>
          </div>
          <div className="mt-12 space-y-4 md:mt-14">
            {agencyWork.map((project) => (
              <AgencyFeature key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Products, each shown at work */}
      <section id="products" className="pt-16 md:pt-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end md:pb-16">
            <SectionHeader land title="What we're building." />
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              Products we design, own and run ourselves. Each has its own home, and they all share one SAMKIEL ID.
            </p>
          </div>
          {products.map((p, i) => (
            <ProductFeature key={p.slug} product={p} flip={i % 2 === 1} />
          ))}
          <p className="border-t border-line pt-6 text-sm text-dim">More from the studio is on the way.</p>
        </Container>
      </section>

      {/* What we leave out: the step from what we make to how we think */}
      <LeftOut />

      {/* About */}
      <section id="about" className="py-20 md:py-32">
        <Container>
          <SectionHeader
            land
            title="Small company. High standard."
            intro="SAMKIEL Technologies Limited is a small, fully remote software company with an Agency for client work and a Studio for our own products. We believe good software is intentional software: built for a real problem, designed to last and shipped with care."
          />
          <PointList items={principles} className="mt-12 md:mt-16" />
          {/* The proof for "Build it to last" and "Keep running it" */}
          <MessagePath />
        </Container>
      </section>

      {/* Work with us */}
      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-10 rounded-[32px] bg-surface px-6 py-12 sm:px-12 md:px-16 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
            <h2 data-land="" className="text-[40px] leading-none tracking-[-0.045em] sm:text-6xl md:text-[72px]">
              <LandingStop text="Have something to build? Let's talk." />
            </h2>
            <FinishSentence />
          </div>
        </Container>
      </section>

      {/* The three main headings' full stops and the message path play once, as each comes fully into view */}
      <LandOnView />
    </>
  )
}
