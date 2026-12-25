export const site = {
  name: 'SAMKIEL',
  legalName: 'SAMKIEL Technologies Limited',
  rc: 'RC 9540139',
  url: 'https://samkiel.tech',
  email: 'hello@samkiel.tech',
  tagline: 'Software with intention.',
  description:
    'SAMKIEL is an independent software company with two arms: a Studio that designs, builds and runs its own products, including Zox and Kiv, and an Agency that builds software for clients, including ELMON for JOCA Global Systems.',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbCuacC8kyyDI9XopD1G',
}

export const nav = [
  { label: 'Agency', href: '/#agency' },
  { label: 'Studio', href: '/#products' },
  { label: 'About', href: '/#about' },
  { label: 'Work with us', href: '/work-with-us' },
]

/** In testing: not launched yet. Beta: open to sign up, still changing. */
export type ProductStatus = 'In testing' | 'Beta' | 'Live'

export interface Product {
  slug: 'zox' | 'kiv'
  name: string
  status: ProductStatus
  host: string
  url: string
  logo: string
  oneLiner: string
  headline: string
  accent: string
  description: string
  points: string[]
}

export const products: Product[] = [
  {
    slug: 'zox',
    name: 'Zox',
    // Still in testing: not yet submitted to Meta (docs/strategy.md)
    status: 'In testing',
    host: 'zox.samkiel.tech',
    url: 'https://zox.samkiel.tech',
    logo: '/assets/zox-icon.svg',
    oneLiner: 'An AI agent that lives in WhatsApp.',
    headline: 'Text it.',
    accent: 'Zox gets to the point.',
    description:
      'Ask a question, send a PDF, paste a video link or snap a photo of a problem. Zox answers right in the chat.',
    points: ['Documents, videos, photos and web search', 'Lives in WhatsApp, with no app to install', 'Free daily allowance, then pay as you go'],
  },
  {
    slug: 'kiv',
    name: 'Kiv',
    status: 'Beta',
    host: 'kiv.samkiel.tech',
    url: 'https://kiv.samkiel.tech',
    logo: '/assets/kiv-logo.png',
    oneLiner: 'Your daily check-in, simplified.',
    headline: 'Your daily check-in.',
    accent: 'Simplified.',
    description: 'A micro-journaling app for people who want a simple, intentional way to reflect each day.',
    // Kiv shows a streak counter, so never claim "no streaks" here
    points: ['One simple prompt a day, plus how you feel', 'Short entries, no word counts or templates', 'Sign in with your SAMKIEL ID'],
  },
]

/**
 * "What we leave out" on the home page. Each line must stay true for the product its note
 * names, so check it against the product before changing either. Checked against the Zox
 * README and billing code, zoxweb's pricing page and the Kiv app (Dec 2026). Never add
 * streaks (Kiv shows a streak counter) or ads and tracking (this site runs Vercel Analytics).
 * `spoken` is what screen readers hear in place of the struck phrase.
 */
export const leftOut = [
  { phrase: 'An app to install', spoken: 'No app to install.', note: 'Zox lives in WhatsApp.' },
  { phrase: 'A subscription', spoken: 'No subscription.', note: 'Zox has a free daily allowance, then credit packs.' },
  // Packs, not credits: Zox's free daily credits refresh rather than pile up
  { phrase: 'Credit packs that expire', spoken: 'No credit packs that expire.', note: 'Credits you buy for Zox never do.' },
  { phrase: 'Paying for a job that failed', spoken: 'No paying for a job that failed.', note: 'If a Zox tool fails, you pay nothing.' },
  {
    phrase: 'Reading your PDF before asking',
    spoken: 'No reading your PDF before asking.',
    note: 'Send Zox a PDF with no message and it asks what you want first, for free.',
  },
  { phrase: 'A feed or followers', spoken: 'No feed or followers.', note: 'Kiv entries stay private.' },
]

/**
 * "One message, start to finish" on the home page: what Zox does with a message you send
 * it, in the order its code does it. Checked against zox/zox (Dec 2026): the webhook's
 * signature check (webhook/routes.ts), one queue per sender (queue/worker.ts), the read
 * receipt, credit check, quoted reply and failure path (orchestrator/messageOrchestrator.ts)
 * and the alert redactor. Re-check whenever that pipeline changes. Name no vendors,
 * endpoints, limits or timings: the founder signs off the wording.
 */
export const messagePath: { label: string; body: string; branch?: { label: string; body: string } }[] = [
  { label: 'Verified', body: 'Only real WhatsApp messages get in.' },
  { label: 'In order', body: 'Your messages are answered in the order you sent them.' },
  { label: 'Seen', body: 'Your message gets blue ticks as soon as Zox picks it up.' },
  {
    // Account commands and the PDF question are free, so they come before this check
    label: 'Credits first',
    body: 'Your balance is checked before any paid work starts.',
    // The failure path, between the check and the answer
    branch: {
      label: 'If a tool fails',
      body: 'Zox tells you plainly, it costs you nothing, and the alert we get never includes your message.',
    },
  },
  { label: 'Answered', body: 'The reply quotes the exact message it answers.' },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/SAMKIELDEV' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/samkiell/' },
  { label: 'X', href: 'https://x.com/samkiel_' },
  { label: 'Instagram', href: 'https://www.instagram.com/samkiel_' },
]

export interface AgencyProject {
  slug: string
  name: string
  client: string
  status: 'Live'
  host: string
  url: string
  oneLiner: string
  headline: string
  accent: string
  description: string
  points: string[]
  stats: { value: string; label: string }[]
}

/** Client builds delivered by SAMKIEL Agency. Owned products live in `products` (Studio). */
export const agencyWork: AgencyProject[] = [
  {
    slug: 'elmon',
    name: 'ELMON',
    client: 'JOCA Global Systems',
    status: 'Live',
    host: 'elmon.ng',
    url: 'https://elmon.ng',
    oneLiner: 'Election monitoring for Nigeria, built for JOCA Global Systems.',
    headline: 'Every polling unit.',
    accent: 'One clear picture.',
    description:
      'ELMON is an election monitoring platform built by SAMKIEL Agency for JOCA Global Systems. Organisations onboard their people, assign them to polling units, and follow check-ins, incident reports and results as they come in.',
    points: [
      'All 177,299 Nigerian polling units, with map links',
      'Roles for admins, candidates, party agents, observers and voters',
      'Check-ins, incident reports and result publication',
      'Web for command and review, mobile-first for the field',
    ],
    stats: [
      { value: '177,299', label: 'Polling units' },
      { value: '774', label: 'LGAs' },
      { value: '37', label: 'States + FCT' },
    ],
  },
]
