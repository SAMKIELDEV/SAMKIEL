import Link from 'next/link'
import { ArrowRight, Globe, Smartphone, Bot, Palette, Server, MessageSquare, type LucideIcon } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'

const services: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Globe, title: 'Web development', description: 'Fast, responsive web applications built for scale.' },
  { icon: Smartphone, title: 'Mobile apps', description: 'Cross-platform apps with a native feel.' },
  { icon: Bot, title: 'AI products', description: 'Intelligent features, automation and AI-native tools.' },
  { icon: Palette, title: 'UI/UX design', description: 'Clear, considered interfaces people actually enjoy using.' },
  { icon: Server, title: 'Backend and APIs', description: 'Scalable servers, databases and integrations.' },
  { icon: MessageSquare, title: 'Digital consulting', description: 'Technical strategy for teams moving fast.' },
]

export const Agency = () => {
  return (
    <section id="agency" className="border-t border-line py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <span className="section-label">Agency</span>
            <h2 className="text-4xl leading-[1.05] md:text-6xl">
              We solve problems <span className="serif-accent text-accent">through software.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
              You bring the problem. We design, build and ship the software that solves it, end to
              end.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
              >
                Start a project
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/agency"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-text transition-colors hover:border-line-strong"
              >
                About the agency
              </Link>
            </div>
          </Reveal>

          <ul className="divide-y divide-line border-y border-line">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <Reveal as="li" key={s.title} delay={i * 0.04}>
                  <div className="group flex items-center gap-5 py-6 md:gap-8 md:py-7">
                    <span className="w-8 font-mono text-sm text-dim">{String(i + 1).padStart(2, '0')}</span>
                    <div className="flex-1">
                      <h3 className="text-xl transition-colors group-hover:text-accent md:text-2xl">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted">{s.description}</p>
                    </div>
                    <Icon size={22} className="shrink-0 text-dim transition-colors group-hover:text-accent" />
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </Container>
    </section>
  )
}
