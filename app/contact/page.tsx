import type { Metadata } from 'next'
import Link from 'next/link'
import { Container, SectionHeader } from '@/components/ui/primitives'
import { site } from '@/lib/site'
import { ContactForm } from './form'

export const metadata: Metadata = {
  title: 'Start a project',
  description: 'Tell SAMKIEL what you are building, or ask about Zox and Kiv. We reply by email.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <section className="py-12 sm:py-16 md:py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeader
            as="h1"
            eyebrow="Contact"
            title={
              <>
                Start a <span className="serif-accent text-accent">project.</span>
              </>
            }
            intro="Tell us what you're building, or ask about one of our products. A real person reads every message."
          />
          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="text-dim">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="text-text underline decoration-line-strong underline-offset-4 hover:text-accent">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-dim">Not sure yet?</dt>
              <dd className="mt-1 text-muted">
                See <Link href="/work-with-us" className="text-text underline decoration-line-strong underline-offset-4 hover:text-accent">how we work</Link> first.
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-3xl border border-line bg-bg p-5 sm:p-8 md:p-10 lg:bg-surface/40">
          <ContactForm />
        </div>
      </Container>
    </section>
  )
}
