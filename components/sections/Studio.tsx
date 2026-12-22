import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'
import { ZoxChat } from '@/components/ui/ZoxChat'

interface Product {
  name: string
  host: string
  url: string
  detailUrl?: string
  logo: string
  status: 'Live' | 'Beta'
  headline: string
  accent: string
  description: string
  points: string[]
  visual: 'kiv' | 'zox'
}

const products: Product[] = [
  {
    name: 'Zox',
    host: 'zox.samkiel.tech',
    url: 'https://zox.samkiel.tech',
    logo: '/assets/zox-icon.svg',
    status: 'Beta',
    headline: 'Text it.',
    accent: 'Zox gets to the point.',
    description:
      'An AI agent on WhatsApp. Ask a question, send a PDF or snap a photo of a problem, and Zox answers right in the chat.',
    points: [
      'Chat, search, PDFs, images and voice notes',
      'Lives in WhatsApp, with no app to install',
      'Pay as you go with credits',
    ],
    visual: 'zox',
  },
  {
    name: 'Kiv',
    host: 'kiv.samkiel.tech',
    url: 'https://kiv.samkiel.tech',
    detailUrl: '/studio/kiv',
    logo: '/assets/kiv-logo.ico',
    status: 'Beta',
    headline: 'Your daily check-in.',
    accent: 'Simplified.',
    description:
      'A micro-journaling app for people who want a simple, intentional way to reflect each day.',
    points: [
      'A simple prompt each day, no streaks to break',
      'Lightweight entries, no word counts or templates',
      'Sign in with your SAMKIEL ID',
    ],
    visual: 'kiv',
  },
]

export const Studio = () => {
  return (
    <section id="studio" className="border-t border-line py-24 md:py-32">
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="section-label">Studio</span>
            <h2 className="max-w-2xl text-4xl leading-[1.05] md:text-6xl">
              What we&apos;re <span className="serif-accent text-accent">building.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            Products we design, own and run ourselves. Each one has its own home, and they all share
            one SAMKIEL ID.
          </p>
        </Reveal>

        <div className="mt-14 space-y-4">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
                <div className={`flex flex-col p-8 md:p-12 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <img src={p.logo} alt="" className="h-10 w-10 rounded-xl" />
                    <div>
                      <h3 className="text-2xl">{p.name}</h3>
                      <p className="text-sm text-muted">{p.host}</p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                      <span className={`h-1.5 w-1.5 rounded-full ${p.status === 'Live' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                      {p.status}
                    </span>
                  </div>

                  <p className="mt-10 text-2xl leading-snug text-text md:text-3xl">
                    {p.headline} <span className="serif-accent text-accent">{p.accent}</span>
                  </p>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{p.description}</p>

                  <ul className="mt-8 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm text-text">
                        <Check size={16} className="shrink-0 text-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-3 pt-10">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
                    >
                      Open {p.name}
                      <ArrowUpRight size={16} />
                    </a>
                    {p.detailUrl && (
                      <Link
                        href={p.detailUrl}
                        className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-text transition-colors hover:border-line-strong"
                      >
                        Learn more
                        <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>

                <div
                  className={`relative min-h-[340px] border-t border-line bg-surface-2 lg:border-t-0 ${
                    i % 2 === 1 ? 'lg:order-1 lg:border-r' : 'lg:border-l'
                  }`}
                >
                  {p.visual === 'kiv' ? (
                    <Image
                      src="/assets/kiv-hero.png"
                      alt="An open Kiv journal with a fountain pen"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-8">
                      <ZoxChat />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-line p-6 sm:flex-row sm:items-center md:px-8">
            <p className="text-sm text-muted">
              More from the studio is on the way. Follow the build to hear first.
            </p>
            <a
              href="https://whatsapp.com/channel/0029VbCuacC8kyyDI9XopD1G"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent"
            >
              Join the WhatsApp channel
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
