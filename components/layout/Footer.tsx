import Link from 'next/link'
import { Logo } from '@/components/brand/Logo'
import { MusicCredit } from '@/components/sound/MusicCredit'
import { Container } from '@/components/ui/primitives'
import { site, socials } from '@/lib/site'

const columns = [
  {
    title: 'Studio',
    links: [
      { label: 'Zox', href: '/zox' },
      { label: 'Kiv', href: '/kiv' },
    ],
  },
  {
    title: 'Agency',
    links: [
      { label: 'ELMON', href: 'https://elmon.ng' },
      { label: 'Agency work', href: '/#agency' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Work with us', href: '/work-with-us' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
]

export const Footer = () => (
  <footer className="border-t border-line">
    <Container className="py-14 md:py-20">
      <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
        <div className="max-w-xs">
          <Link href="/" aria-label="SAMKIEL home" className="inline-block rounded-md">
            <Logo size="lg" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            An independent software company. Our Studio builds our own products, our Agency builds for clients.
          </p>
          <a
            href={site.whatsappChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center text-sm text-text underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
          >
            Follow the build on WhatsApp
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-x-20">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-sm font-normal tracking-normal text-dim">{col.title}</h2>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-10 items-center text-sm text-muted transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-dim">
          © {new Date().getFullYear()} {site.legalName}, {site.rc}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center text-muted hover:text-white">
              {site.email}
            </a>
          </li>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-muted hover:text-white">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <MusicCredit />
    </Container>
  </footer>
)
