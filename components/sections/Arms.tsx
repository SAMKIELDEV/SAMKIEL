import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'

const arms = [
  {
    n: '01',
    label: 'Agency',
    headline: 'We build for you.',
    body: 'Custom software, designed and delivered with care. From web apps to AI products, we work with clients to solve real problems.',
    cta: 'Work with us',
    href: '/agency',
  },
  {
    n: '02',
    label: 'Studio',
    headline: 'We build for everyone.',
    body: 'Products we design, own and ship ourselves. All built on SAMKIEL ID: one account, every product.',
    cta: 'See our products',
    href: '/#studio',
  },
]

export const Arms = () => {
  return (
    <section id="arms" className="border-t border-line py-24 md:py-32">
      <Container>
        <Reveal>
          <span className="section-label">What we do</span>
          <h2 className="max-w-3xl text-4xl leading-[1.05] md:text-6xl">
            Two arms. <span className="serif-accent text-muted">One standard.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {arms.map((arm, i) => (
            <Reveal key={arm.label} delay={i * 0.08} className="bg-bg">
              <Link href={arm.href} className="group flex h-full flex-col p-8 transition-colors hover:bg-surface md:p-12">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono text-dim">{arm.n}</span>
                  <span className="text-accent">{arm.label}</span>
                </div>
                <h3 className="mt-16 text-3xl md:text-4xl">{arm.headline}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{arm.body}</p>
                <span className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-text transition-all group-hover:gap-3 group-hover:text-accent">
                  {arm.cta}
                  <ArrowRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
