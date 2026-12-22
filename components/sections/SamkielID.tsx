import { ArrowRight } from 'lucide-react'
import { Container, Reveal } from '@/components/ui/Reveal'

export const SamkielID = () => {
  return (
    <section id="samkiel-id" className="py-6 md:py-10">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 md:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full blur-[110px]"
              style={{ background: 'rgba(255,122,47,0.16)' }}
            />
            <div className="relative grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <span className="section-label">SAMKIEL ID</span>
                <h2 className="text-4xl leading-[1.05] md:text-5xl">
                  One account. <span className="serif-accent text-accent">Every product.</span>
                </h2>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted md:text-base">
                  Create your SAMKIEL ID and get into Kiv, Zox and everything we ship next. One login,
                  built into every SAMKIEL Studio product.
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:items-end">
                <a
                  href="https://accounts.samkiel.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
                >
                  Create a SAMKIEL ID
                  <ArrowRight size={16} />
                </a>
                <p className="text-sm text-muted">
                  Already have one?{' '}
                  <a
                    href="https://accounts.samkiel.tech/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                  >
                    Sign in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
