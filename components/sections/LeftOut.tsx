import { Container, LandingStop } from '@/components/ui/primitives'
import { leftOut } from '@/lib/site'

const phraseSize = 'text-[34px] font-medium leading-[1.08] tracking-[-0.04em] sm:text-[44px] lg:text-[52px]'

/**
 * What we leave out: big lines struck through by one orange stroke as each reaches the
 * middle of the screen, each with a note naming the product that left it out. The strike
 * is CSS only (scroll-driven, see app/home.css) and the rows start struck, so the meaning
 * survives reduced motion, no JS and browsers without scroll timelines.
 */
export const LeftOut = () => (
  <section id="left-out" aria-labelledby="left-out-title" className="pt-20 md:pt-32">
    <Container className="grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 id="left-out-title" className="max-w-xl text-[30px] leading-[1.08] tracking-[-0.04em] sm:text-[36px] md:text-[42px]">
          Software with intention is mostly deciding what not to build.
        </h2>
        <p className="mt-5 text-[15px] text-dim">Left out, on purpose.</p>
      </div>

      <div>
        <ul className="rule-list">
          {leftOut.map((row) => (
            <li key={row.phrase} className="lo-row py-6 md:py-7">
              <p className={phraseSize}>
                <span className="sr-only">{row.spoken}</span>
                <span aria-hidden className="lo-phrase">
                  {row.phrase}
                </span>
              </p>
              <p className="lo-note mt-2 max-w-md text-[15px] leading-relaxed text-muted">{row.note}</p>
            </li>
          ))}
        </ul>
        <p data-land="" className={`${phraseSize} mt-10 text-white md:mt-12`}>
          <LandingStop text="What's left is the point." />
        </p>
      </div>
    </Container>
  </section>
)
