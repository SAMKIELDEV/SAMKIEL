import type { Metadata } from 'next'
import Link from 'next/link'
import { ButtonLink, Container, SectionHeader } from '@/components/ui/primitives'
import { agencyWork, products } from '@/lib/site'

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
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[860px] max-w-none -translate-x-1/2 rounded-full opacity-60"
          style={{ background: 'radial-gradient(closest-side, rgb(var(--accent-rgb)/0.16), transparent)' }}
        />
        <Container className="relative pb-16 pt-12 sm:pt-16 md:pb-24 md:pt-24">
          <SectionHeader
            as="h1"
            eyebrow="Work with us"
            title={
              <>
                Built with the same care <span className="serif-accent text-accent">as our own products.</span>
              </>
            }
            intro="SAMKIEL Agency takes on a small number of client builds. You work directly with the person designing and building it, from the first call to launch."
          />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" arrow>
              Start a project
            </ButtonLink>
            <ButtonLink href="#how" variant="secondary">
              How it works
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader eyebrow="What we take on" title="Three kinds of work." />
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {offers.map((o) => (
              <li key={o.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="text-xl">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="how" className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader
            eyebrow="How it works"
            title={
              <>
                Four steps. <span className="serif-accent text-accent">No surprises.</span>
              </>
            }
          />
          <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-bg p-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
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
            eyebrow="Proof"
            title={
              <>
                Recent agency <span className="serif-accent text-accent">work.</span>
              </>
            }
            intro="ELMON, built for JOCA Global Systems, is live in production. Our Studio products show the same standard from the other side."
          />
          <ul className="space-y-3 self-end">
            {agencyWork.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                >
                  <span>
                    <span className="block text-lg text-white">
                      {p.name} <span className="text-xs uppercase tracking-[0.12em] text-dim">Agency · Live</span>
                    </span>
                    <span className="block text-sm text-muted">{p.oneLiner}</span>
                  </span>
                  <span aria-hidden className="text-accent">→</span>
                </a>
              </li>
            ))}
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                >
                  <span>
                    <span className="block text-lg text-white">{p.name}</span>
                    <span className="block text-sm text-muted">{p.oneLiner}</span>
                  </span>
                  <span aria-hidden className="text-accent">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container className="text-center">
          <h2 className="mx-auto max-w-2xl text-[32px] leading-[1.08] sm:text-5xl">
            Tell us what you&apos;re <span className="serif-accent text-accent">building.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-muted">Share the problem and a rough budget. We&apos;ll say honestly whether we&apos;re the right fit.</p>
          <div className="mt-9 flex justify-center">
            <ButtonLink href="/contact" arrow>
              Start a project
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
