import { Check, MapPin } from 'lucide-react'
import { ButtonLink, StatusBadge } from '@/components/ui/primitives'
import type { AgencyProject } from '@/lib/site'

/** Illustrative coverage panel for ELMON. Decorative only, no client data. */
const CoveragePanel = ({ project }: { project: AgencyProject }) => (
  <div className="flex h-full flex-col justify-center p-6 sm:p-10" aria-hidden>
    <div className="w-full rounded-2xl border border-line bg-bg/70 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-white">{project.name} coverage</p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Live in production
        </span>
      </div>
      <dl className="mt-6 grid grid-cols-3 gap-3">
        {project.stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-line bg-surface px-3 py-4 text-center">
            <dd className="text-lg text-white sm:text-2xl">{stat.value}</dd>
            <dt className="mt-1 text-[11px] uppercase tracking-[0.12em] text-dim">{stat.label}</dt>
          </div>
        ))}
      </dl>
      <ul className="mt-5 space-y-2.5 text-sm text-muted">
        {['Party agent checked in at assigned unit', 'Incident report received with photo', 'Result submitted for review'].map(
          (line) => (
            <li key={line} className="flex items-center gap-2.5">
              <MapPin size={15} className="shrink-0 text-accent" />
              {line}
            </li>
          ),
        )}
      </ul>
    </div>
  </div>
)

/** Large client-work card used on the home page and Work with us. */
export const AgencyFeature = ({ project }: { project: AgencyProject }) => (
  <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
    <div className="flex flex-col p-6 sm:p-8 md:p-12">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-base font-semibold text-bg"
        >
          E
        </span>
        <div>
          <h3 className="text-2xl">{project.name}</h3>
          <p className="text-sm text-dim">
            {project.host} · for {project.client}
          </p>
        </div>
        <span className="ml-auto">
          <StatusBadge status={project.status} />
        </span>
      </div>

      <p className="mt-8 text-2xl leading-snug text-text md:mt-10 md:text-3xl">
        {project.headline} <span className="serif-accent text-accent">{project.accent}</span>
      </p>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{project.description}</p>

      <ul className="mt-7 space-y-3">
        {project.points.map((pt) => (
          <li key={pt} className="flex items-start gap-3 text-sm text-text">
            <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent" />
            {pt}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
        <ButtonLink href={project.url} external>
          Visit {project.name}
        </ButtonLink>
        <ButtonLink href="/work-with-us" variant="secondary" arrow>
          Build with the Agency
        </ButtonLink>
      </div>
    </div>

    <div className="relative min-h-[300px] border-t border-line bg-surface-2 sm:min-h-[360px] lg:border-l lg:border-t-0">
      <CoveragePanel project={project} />
    </div>
  </article>
)
