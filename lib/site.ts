export const site = {
  name: 'SAMKIEL',
  legalName: 'SAMKIEL Technologies Limited',
  rc: 'RC 9540139',
  url: 'https://samkiel.tech',
  email: 'hello@samkiel.tech',
  tagline: 'Software with intention.',
  description:
    'SAMKIEL is an independent software studio. We design, build and run our own products, including Zox and Kiv, and take on a small number of client builds.',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbCuacC8kyyDI9XopD1G',
}

export const nav = [
  { label: 'Zox', href: '/zox' },
  { label: 'Kiv', href: '/kiv' },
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
