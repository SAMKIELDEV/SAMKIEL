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

export interface Product {
  slug: 'zox' | 'kiv'
  name: string
  status: 'Beta' | 'Live'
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
    status: 'Beta',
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
    points: ['One simple prompt a day, no streaks to break', 'Short entries, no word counts or templates', 'Sign in with your SAMKIEL ID'],
  },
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
