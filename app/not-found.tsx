import { ButtonLink, Container } from '@/components/ui/primitives'

export default function NotFound() {
  return (
    <section className="py-20 md:py-32">
      <Container className="text-center">
        <p className="text-sm tabular-nums text-dim">Error 404</p>
        <h1 className="mt-4 text-[40px] leading-[1.05] sm:text-6xl">
          This page <span className="serif-accent text-accent">isn&apos;t here.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">It may have moved, or the link may be wrong.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/#products" variant="secondary">
            See our products
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
