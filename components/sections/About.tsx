import { Container, Reveal } from '@/components/ui/Reveal'

const principles = [
  {
    title: 'Start with a real problem.',
    body: 'Every product and every client project begins with something someone actually needs fixed.',
  },
  {
    title: 'Build it to last.',
    body: 'Solid foundations, so what we ship keeps working as it grows.',
  },
  {
    title: 'Ship with care.',
    body: 'Speed, accessibility and the small details people notice, done properly.',
  },
  {
    title: 'One account, everywhere.',
    body: 'SAMKIEL ID connects every Studio product, so you sign in once.',
  },
]

const facts = [
  { k: 'Based in', v: 'Nigeria' },
  { k: 'Works', v: 'Fully remote' },
  { k: 'Arms', v: 'Agency and Studio' },
  { k: 'Registered', v: 'RC 9540139' },
]

export const About = () => {
  return (
    <section id="about" className="border-t border-line py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <span className="section-label">About</span>
            <h2 className="text-4xl leading-[1.05] md:text-6xl">
              Built with focus. <span className="serif-accent text-accent">Shipped for the world.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text/90">
              SAMKIEL is a software company based in Nigeria, operating fully remotely. We started
              with a simple belief: good software is intentional software. It&apos;s built to solve
              a real problem, designed to last and shipped with care.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:pt-14">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {facts.map((f) => (
                <div key={f.k} className="bg-bg p-5 md:p-6">
                  <dt className="text-xs uppercase tracking-[0.12em] text-dim">{f.k}</dt>
                  <dd className="mt-2 text-lg text-white">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <h3 className="mt-24 text-sm uppercase tracking-[0.12em] text-dim">How we build</h3>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-10 text-xl leading-snug text-white">{p.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
