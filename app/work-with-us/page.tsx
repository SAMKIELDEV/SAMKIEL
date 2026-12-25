import type { Metadata } from 'next'
import { ButtonLink, Container, PointList, SectionHeader } from '@/components/ui/primitives'
import { RiseWords } from '@/components/motion/RiseWords'
import { ProductIndex } from '@/components/products/ProductIndex'
import { agencyWork } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Work with us',
  description:
    'SAMKIEL takes on a small number of client builds: web apps, AI features and WhatsApp products, built with the same care as our own products.',
  alternates: { canonical: '/work-with-us' },
}

const offers = [
  { title: 'Web apps', body: 'Fast, accessible web apps and sites, from the first screen to the production deploy.' },
  { title: 'AI features', body: 'Assistants, document and image understanding, and automations that fit the product you already have.' },
  { title: 'WhatsApp products', body: 'Services your customers use inside WhatsApp, on the official Cloud API, with payments if you need them.' },
]

const steps = [
  { title: 'Talk', body: 'A short call to understand the problem, the people it is for and what success looks like.' },
  { title: 'Plan', body: 'Scope, price and timeline, agreed in writing before any build starts.' },
  { title: 'Build', body: 'Working software early, with regular updates you can click through yourself.' },
  { title: 'Launch', body: 'We ship it, watch it closely and fix what real use turns up.' },
]

export default function WorkWithUsPage() {
  return (
    <>
      <section>
        <Container className="pb-16 pt-12 sm:pt-16 md:pb-24 md:pt-24">
          <div className="max-w-4xl">
            <h1 className="text-[44px] leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-[80px]">
              <RiseWords text="Built with the same care" />{' '}
              <RiseWords text="as our own products." start={5} className="serif-accent text-accent" />
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              SAMKIEL Agency takes on a small number of client builds. You work directly with the person designing
              and building it, from the first call to launch.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="#how" variant="secondary">
              How it works
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader title="Three kinds of work." />
          <PointList items={offers} className="mt-12 md:mt-16" />
        </Container>
      </section>

      <section id="how" className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader title="Four steps. No surprises." />
          <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-bg p-6">
                <span className="text-sm tabular-nums text-accent">Step {i + 1}</span>
                <h3 className="mt-6 text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            title="Recent agency work."
            intro="ELMON, built for JOCA Global Systems, is live in production. Our Studio products show the same standard from the other side."
          />
          <div className="self-end">
            <ul className="space-y-3">
              {agencyWork.map((project) => (
                <li key={project.slug}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                  >
                    <span>
                      <span className="block text-lg text-white">
                        {project.name}{' '}
                        <span className="text-xs uppercase tracking-[0.12em] text-dim">Agency · Live</span>
                      </span>
                      <span className="block text-sm text-muted">{project.oneLiner}</span>
                    </span>
                    <span aria-hidden className="text-accent">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ProductIndex className="mt-6" />
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container className="text-center">
          <h2 className="mx-auto max-w-2xl text-[36px] leading-[1.04] tracking-[-0.04em] sm:text-5xl md:text-[56px]">
            Tell us what you&apos;re building.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-muted">Share the problem and a rough budget. We&apos;ll say honestly whether we&apos;re the right fit.</p>
          <div className="mt-9 flex justify-center">
            <ButtonLink href="/contact">Start a project</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
