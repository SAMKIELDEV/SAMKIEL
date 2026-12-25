import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ButtonLink, Container, Eyebrow, SectionHeader, StatusBadge } from '@/components/ui/primitives'
import { ProductFeature } from '@/components/products/ProductFeature'
import { AgencyFeature } from '@/components/agency/AgencyFeature'
import { agencyWork, products } from '@/lib/site'

const principles = [
  { title: 'Start with a real problem.', body: 'Every product and every client build begins with something someone actually needs fixed.' },
  { title: 'Build it to last.', body: 'Solid foundations, tested code and sensible choices, so it keeps working as it grows.' },
  { title: 'Keep running it.', body: 'We operate what we ship. Speed, accessibility and the small details get looked after.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] max-w-none -translate-x-1/2 rounded-full opacity-70"
          style={{ background: 'radial-gradient(closest-side, rgb(var(--accent-rgb)/0.2), transparent)' }}
        />
        <Container className="relative grid grid-cols-1 items-center gap-14 pb-16 pt-14 sm:pt-20 md:pb-24 md:pt-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-xs text-muted">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              Agency and Studio, under one roof
            </p>
            <h1 className="mt-7 text-[46px] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[84px]">
              Software with <span className="serif-accent text-accent">intention.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              SAMKIEL has two arms. Our Studio designs, builds and runs its own products. Our Agency
              builds software for clients, with the same care.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#agency" arrow>
                See agency work
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Start a project
              </ButtonLink>
            </div>
          </div>
          <nav aria-label="Selected work" className="w-full">
            <p className="mb-3 text-xs uppercase tracking-[0.14em] text-dim">Selected work</p>
            <ul className="space-y-3">
              {agencyWork.map((p) => (
                <li key={p.slug}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-surface/80 p-4 transition-colors hover:border-line-strong sm:p-5"
                  >
                    <span
                      aria-hidden
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-lg font-semibold text-bg"
                    >
                      E
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-lg text-white">{p.name}</span>
                        <StatusBadge status={p.status} />
                        <span className="text-xs uppercase tracking-[0.12em] text-dim">Agency</span>
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{p.oneLiner}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden className="shrink-0 text-dim transition-colors group-hover:text-accent" />
                  </a>
                </li>
              ))}
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-surface/80 p-4 transition-colors hover:border-line-strong sm:p-5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
                    <img src={p.logo} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-xl" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-lg text-white">{p.name}</span>
                        <StatusBadge status={p.status} />
                        <span className="text-xs uppercase tracking-[0.12em] text-dim">Studio</span>
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{p.oneLiner}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden className="shrink-0 text-dim transition-colors group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Agency work */}
      <section id="agency" className="border-t border-line py-20 md:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Agency"
              title={
                <>
                  Built for <span className="serif-accent text-accent">clients.</span>
                </>
              }
            />
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              Software we design and build for other organisations, then support in production.
            </p>
          </div>
          <div className="mt-12 space-y-4 md:mt-14">
            {agencyWork.map((p) => (
              <AgencyFeature key={p.slug} project={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Products */}
      <section id="products" className="border-t border-line py-20 md:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Studio"
              title={
                <>
                  What we&apos;re <span className="serif-accent text-accent">building.</span>
                </>
              }
            />
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              Products we design, own and run ourselves. Each has its own home, and they all share one
              SAMKIEL ID.
            </p>
          </div>
          <div className="mt-12 space-y-4 md:mt-14">
            {products.map((p, i) => (
              <ProductFeature key={p.slug} product={p} flip={i % 2 === 1} />
            ))}
          </div>
          <p className="mt-6 text-sm text-dim">More from the studio is on the way.</p>
        </Container>
      </section>

      {/* About */}
      <section id="about" className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader
            eyebrow="About"
            title={
              <>
                Small company. <span className="serif-accent text-accent">High standard.</span>
              </>
            }
            intro="SAMKIEL Technologies Limited is a small, fully remote software company with an Agency for client work and a Studio for our own products. We believe good software is intentional software: built for a real problem, designed to last and shipped with care."
          />
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-8 text-xl leading-snug">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Work with us */}
      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 sm:px-10 md:px-16 md:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgb(var(--accent-rgb)/0.22), transparent)' }}
            />
            <div className="relative max-w-2xl">
              <Eyebrow className="mb-5">Work with us</Eyebrow>
              <h2 className="text-[32px] leading-[1.08] sm:text-5xl">
                Have something to build? <span className="serif-accent text-accent">Let&apos;s talk.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                Through the Agency we take on a few client builds a year: web apps, AI features
                and WhatsApp products. You work directly with the person building it.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" arrow>
                  Start a project
                </ButtonLink>
                <ButtonLink href="/work-with-us" variant="secondary">
                  How we work
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
