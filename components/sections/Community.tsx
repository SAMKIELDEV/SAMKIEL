import { Plus } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'

const faqs = [
  {
    q: 'What is SAMKIEL?',
    a: 'SAMKIEL Technologies Limited is a software company based in Nigeria and operating fully remotely. We work across two arms: an agency that builds software for clients, and a studio that builds products we own.',
  },
  {
    q: 'What is a SAMKIEL ID?',
    a: 'It’s one account for every SAMKIEL Studio product. Create it once at accounts.samkiel.tech and use it to sign in to Kiv, Zox and everything we ship next.',
  },
  {
    q: 'What can the agency build for me?',
    a: 'Web apps, mobile apps, AI products, UI/UX design, backends and APIs, plus technical consulting for teams moving fast.',
  },
  {
    q: 'How do I start a project?',
    a: 'Tell us what you’re working on through the contact page, or email hello@samkiel.tech. We’ll take it from there.',
  },
  {
    q: 'Do you only work with clients in Nigeria?',
    a: 'No. We’re based in Nigeria and work fully remotely, so we build with clients wherever they are.',
  },
]

export const Community = () => {
  return (
    <section id="faq" className="border-t border-line py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <span className="section-label">FAQ</span>
            <h2 className="text-4xl leading-[1.05] md:text-5xl">
              Questions, <span className="serif-accent text-accent">answered.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Still unsure? Write to{' '}
              <a href="mailto:hello@samkiel.tech" className="text-text underline decoration-line-strong underline-offset-4 hover:text-accent">
                hello@samkiel.tech
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group py-2">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg text-white transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus size={18} className="shrink-0 text-dim transition-transform duration-300 group-open:rotate-45 group-open:text-accent" />
                  </summary>
                  <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
