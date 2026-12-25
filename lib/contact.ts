/** Options shared by the contact form and the API route, so the server only accepts known values. */
export const topics = ['A new project', 'A question about Zox or Kiv', 'Something else'] as const
export const budgets = ['Not sure yet', 'Under $2,000', '$2,000 – $5,000', '$5,000 – $15,000', '$15,000+'] as const
export const timelines = ['Flexible', 'Within a month', '1–3 months', '3+ months'] as const

export interface ContactPayload {
  name: string
  email: string
  topic: (typeof topics)[number]
  budget?: (typeof budgets)[number]
  timeline?: (typeof timelines)[number]
  message: string
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const pick = <T extends readonly string[]>(list: T, v: unknown): T[number] | undefined =>
  typeof v === 'string' && (list as readonly string[]).includes(v) ? (v as T[number]) : undefined

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** Returns the cleaned payload, or an error message for the visitor. */
export function parseContact(body: Record<string, unknown>): { data: ContactPayload } | { error: string } {
  const name = clean(body.name, 120)
  const email = clean(body.email, 200)
  const message = clean(body.message, 5000)
  const topic = pick(topics, body.topic) ?? 'Something else'

  if (!name) return { error: 'Please add your name.' }
  if (!EMAIL.test(email)) return { error: 'Please add a valid email address.' }
  if (message.length < 10) return { error: 'Please tell us a little more (at least 10 characters).' }

  const isProject = topic === 'A new project'
  return {
    data: {
      name,
      email,
      topic,
      budget: isProject ? pick(budgets, body.budget) : undefined,
      timeline: isProject ? pick(timelines, body.timeline) : undefined,
      message,
    },
  }
}

/**
 * "Finish the sentence" on the home page: "I want to build [kind] for [for], [when]." Its
 * GET form hands only these fixed values to the contact page
 * (/contact?kind=whatsapp&for=customers&when=month), never free text or anything personal.
 * `kind` follows the offers on /work-with-us; `when` maps onto the form's timelines.
 */
export const brief = {
  kind: [
    { value: 'web', text: 'a web app' },
    { value: 'ai', text: 'an AI feature' },
    { value: 'whatsapp', text: 'a WhatsApp product' },
    { value: 'new', text: 'something new' },
  ],
  for: [
    { value: 'business', text: 'my business' },
    { value: 'customers', text: 'my customers' },
    { value: 'team', text: 'my team' },
  ],
  when: [
    { value: 'flexible', text: 'on a flexible timeline', timeline: 'Flexible' },
    { value: 'month', text: 'within a month', timeline: 'Within a month' },
    { value: 'quarter', text: 'in 1–3 months', timeline: '1–3 months' },
    { value: 'later', text: 'in 3 months or more', timeline: '3+ months' },
  ],
} as const satisfies Record<string, readonly { value: string; text: string }[]>

/** The finished sentence and its timeline from the contact page's query, if all three parts are known values. */
export function briefFromSearch(search: string): { message: string; timeline: (typeof timelines)[number] } | undefined {
  const params = new URLSearchParams(search)
  const kind = brief.kind.find((o) => o.value === params.get('kind'))
  const who = brief.for.find((o) => o.value === params.get('for'))
  const when = brief.when.find((o) => o.value === params.get('when'))
  if (!kind || !who || !when) return undefined
  return { message: `I want to build ${kind.text} for ${who.text}, ${when.text}.`, timeline: when.timeline }
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
