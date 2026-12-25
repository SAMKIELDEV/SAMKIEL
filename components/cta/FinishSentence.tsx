import Link from 'next/link'
import { ButtonLink, buttonClass } from '@/components/ui/primitives'
import { brief } from '@/lib/contact'

const blanks = [
  { name: 'kind', label: 'What', placeholder: 'something', options: brief.kind },
  { name: 'for', label: "Who it's for", placeholder: 'someone', options: brief.for },
  { name: 'when', label: 'When', placeholder: 'sometime', options: brief.when },
] as const

const Blank = ({ name, label, placeholder, options }: (typeof blanks)[number]) => (
  <>
    <label htmlFor={`fs-${name}`} className="sr-only">
      {label}
    </label>
    <select id={`fs-${name}`} name={name} required defaultValue="" className="sentence-blank">
      <option value="" disabled hidden>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.text}
        </option>
      ))}
    </select>
  </>
)

/**
 * The closing card's sentence: "I want to build [a WhatsApp product] for [my customers],
 * [within a month]." Three native selects; once all three are chosen, the orange full stop
 * lands on the visitor's sentence and a note names the SAMKIEL product that proves the
 * first choice, all in CSS (app/home.css). Continue is a plain GET to /contact with fixed
 * values only, where the form picks them up (briefFromSearch in lib/contact.ts). Works the
 * same without JavaScript.
 */
export const FinishSentence = () => (
  <form action="/contact" className="sentence">
    <fieldset>
      <legend className="sr-only">Finish the sentence</legend>
      <p className="text-[25px] leading-[1.3] tracking-[-0.03em] text-white sm:text-[34px] md:text-[36px] lg:text-[30px] xl:text-[36px]">
        I want to build <Blank {...blanks[0]} /> for <Blank {...blanks[1]} />, <Blank {...blanks[2]} />
        <span aria-hidden className="cta-stop">
          .
        </span>
      </p>
    </fieldset>

    {/* Follows the first choice. No live region: text shown by CSS is announced unreliably. */}
    <p className="sentence-proof mt-4 text-[15px] leading-relaxed text-muted">
      <span data-for="whatsapp">
        Like{' '}
        <Link href="/zox" className="text-text underline decoration-line-strong underline-offset-4 hover:decoration-accent">
          Zox
        </Link>
        , built on WhatsApp&apos;s official Cloud API.
      </span>
      <span data-for="web">
        Like{' '}
        <Link href="/kiv" className="text-text underline decoration-line-strong underline-offset-4 hover:decoration-accent">
          Kiv
        </Link>{' '}
        and the Zox dashboard.
      </span>
      <span data-for="ai">Like Zox&apos;s PDF, video and photo tools.</span>
    </p>

    <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">You work directly with the person building it.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button type="submit" className={buttonClass('primary', 'cursor-pointer')}>
        Continue to the form
      </button>
      <ButtonLink href="/work-with-us" variant="secondary">
        How we work
      </ButtonLink>
    </div>
  </form>
)
