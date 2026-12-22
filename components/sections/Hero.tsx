import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'
import { ZoxChat } from '@/components/ui/ZoxChat'

const showcase = [
  {
    key: 'zox',
    host: 'zox.samkiel.tech',
    name: 'Zox',
    line: 'An AI agent on WhatsApp.',
    href: 'https://zox.samkiel.tech',
    tag: 'Studio · Beta',
  },
  {
    key: 'kiv',
    host: 'kiv.samkiel.tech',
    name: 'Kiv',
    line: 'Your daily check-in, simplified.',
    href: '/studio/kiv',
    tag: 'Studio · Beta',
  },
  {
    key: 'id',
    host: 'accounts.samkiel.tech',
    name: 'SAMKIEL ID',
    line: 'One account for every product.',
    href: 'https://accounts.samkiel.tech',
    tag: 'Platform',
  },
]

export const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 md:pt-44">
      {/* Warm glow behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[620px] w-[1100px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-60 blur-[140px]"
        style={{ background: 'radial-gradient(closest-side, rgba(255,122,47,0.22), transparent)' }}
      />

      <Container className="relative">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            A software company from Nigeria, building for the world
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-8 max-w-5xl text-[44px] leading-[1.02] text-white sm:text-6xl md:text-7xl lg:text-[88px]">
            Software with <span className="serif-accent text-accent">intention.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            SAMKIEL builds software that matters: an agency that builds for clients, and a studio
            of products we design, own and ship ourselves.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
            >
              Start a project
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/#studio"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-text transition-colors hover:border-line-strong hover:bg-surface"
            >
              See our products
            </Link>
          </div>
        </Reveal>

        {/* Product showcase */}
        <div className="mt-20 grid grid-cols-1 gap-4 pb-20 md:mt-28 md:grid-cols-3 md:pb-28">
          {showcase.map((s, i) => (
            <Reveal key={s.name} delay={0.3 + i * 0.08}>
              <Link
                href={s.href}
                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
              >
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="ml-3 truncate rounded-md bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-dim">
                    {s.host}
                  </span>
                </div>
                <div className="relative h-52 overflow-hidden bg-surface-2">
                  {s.key === 'zox' && (
                    <div className="flex h-full items-center justify-center p-4">
                      <ZoxChat compact />
                    </div>
                  )}
                  {s.key === 'kiv' && (
                    <Image
                      src="/assets/kiv-hero.png"
                      alt="Kiv journal illustration"
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                  {s.key === 'id' && <IdArt />}
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-dim">{s.tag}</p>
                    <p className="mt-1.5 text-lg font-medium text-white">{s.name}</p>
                    <p className="mt-1 text-sm text-muted">{s.line}</p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="mt-1 shrink-0 text-dim transition-colors group-hover:text-accent"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

const IdArt = () => (
  <div className="flex h-full items-center justify-center">
    <div className="w-56 rounded-xl border border-line bg-bg p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-medium text-accent">
          S
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="h-2 w-24 rounded bg-line-strong" />
          <div className="h-2 w-16 rounded bg-line" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {['Kiv', 'Zox'].map((p) => (
          <div key={p} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs">
            <span className="text-text">{p}</span>
            <span className="text-accent">Signed in</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)
