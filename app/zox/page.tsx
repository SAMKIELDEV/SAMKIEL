import type { Metadata } from 'next'
import { Container, SectionHeader } from '@/components/ui/primitives'
import { ProductCta, ProductHero } from '@/components/products/ProductHero'
import { ZoxChat } from '@/components/ui/ZoxChat'
import { products } from '@/lib/site'

const zox = products.find((p) => p.slug === 'zox')!

export const metadata: Metadata = {
  title: 'Zox — an AI agent in WhatsApp',
  description:
    'Zox is an AI agent that lives in WhatsApp. Ask questions, summarize PDFs and videos, search the web and explain photos, right in the chat. By SAMKIEL.',
  alternates: { canonical: '/zox' },
}

// From the Zox product copy (zoxweb landing-copy/05-solution.md)
const jobs = [
  { title: 'Ask anything', body: "Questions, essays, code and ideas. Zox answers short, and tells you straight when it's unsure." },
  { title: 'Search the web', body: "When it doesn't know something, Zox looks it up instead of guessing." },
  { title: 'Read a PDF', body: 'Send the file and get the point in seconds.' },
  { title: 'Watch a video', body: 'Paste a YouTube link and get the summary, not the 90 minutes.' },
  { title: 'See a photo', body: 'Snap a handwritten problem or a diagram. Zox reads it and explains it.' },
]

export default function ZoxPage() {
  return (
    <>
      <ProductHero product={zox} visual={<ZoxChat />} secondary={{ href: '#pricing', label: 'How pricing works' }} />

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeader
            eyebrow="What it does"
            title={
              <>
                Five jobs. <span className="serif-accent text-accent">One chat.</span>
              </>
            }
            intro="It all happens in the same WhatsApp conversation, so you never switch apps."
          />
          <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((j, i) => (
              <li key={j.title} className="rounded-2xl border border-line bg-surface p-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-xl">{j.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{j.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="pricing" className="border-t border-line py-20 md:py-28">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="Pricing"
            title={
              <>
                Free to <span className="serif-accent text-accent">start.</span>
              </>
            }
          />
          <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              Everyone gets a daily allowance that resets every 24 hours. No subscription and no card to
              get started.
            </p>
            <p>
              Need more? Buy a credit pack and use it whenever. Tools like PDFs and videos cost more credits
              than a plain chat, because they take more work.
            </p>
            <p>
              <a
                href={`${zox.url}/pricing`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text underline decoration-line-strong underline-offset-4 hover:text-accent"
              >
                See current prices on zox.samkiel.tech
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </Container>
      </section>

      <ProductCta product={zox} line="Your next question can go straight to WhatsApp." />
    </>
  )
}
