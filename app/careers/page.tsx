import type { Metadata } from 'next'
import { ButtonLink, Container, SectionHeader } from '@/components/ui/primitives'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'SAMKIEL is not hiring right now.',
  robots: { index: false },
}

export default function CareersPage() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <SectionHeader
          as="h1"
          eyebrow="Careers"
          title={
            <>
              Not hiring <span className="serif-accent text-accent">just yet.</span>
            </>
          }
          intro="When we open a role, it will be posted here first. Follow the build to hear about it."
        />
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.whatsappChannel} external>
            Follow on WhatsApp
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
