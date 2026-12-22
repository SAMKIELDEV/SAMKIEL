import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'

export const ContactCTA = () => {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-14 text-bg md:px-14 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-white/25 blur-[100px]"
            />
            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <h2 className="max-w-2xl text-4xl leading-[1.02] text-bg md:text-6xl">
                  Ready to build <span className="serif-accent">something?</span>
                </h2>
                <p className="mt-5 max-w-md text-base text-bg/75">
                  Tell us what you&apos;re working on. We&apos;ll take it from there.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-surface"
                >
                  Start a project
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://whatsapp.com/channel/0029VbCuacC8kyyDI9XopD1G"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-bg/10"
                >
                  Follow our build
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
