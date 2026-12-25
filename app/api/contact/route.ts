import { NextResponse } from 'next/server'
import { getResend } from '@/lib/resend'
import { escapeHtml, parseContact } from '@/lib/contact'

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:10px 0;color:#A39E94;font-size:11px;text-transform:uppercase;letter-spacing:.1em;vertical-align:top;width:110px">${label}</td>
    <td style="padding:10px 0;color:#F3EEE7;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(value)}</td>
  </tr>`

const isFormPost = (request: Request) =>
  /^(application\/x-www-form-urlencoded|multipart\/form-data)/i.test(request.headers.get('content-type') ?? '')

// A browser that sends an Origin from another site is a cross-site post. A missing or
// "null" Origin (some privacy settings) is let through, as the JSON path always has been.
const fromAnotherSite = (request: Request) => {
  const origin = request.headers.get('origin')
  if (!origin || origin === 'null') return false
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host'))?.split(',')[0].trim()
  try {
    return new URL(origin).host !== host
  } catch {
    return true
  }
}

/** 303 so the browser follows with a GET. The fragment never reaches a server or a log. */
const back = (outcome: 'sent' | 'not-sent') =>
  new Response(null, { status: 303, headers: { Location: `/contact#${outcome}` } })

/**
 * The contact page's form posts here with scripts (JSON, answered in JSON) and without
 * them (form fields, answered with a redirect back to the page, where #sent or #not-sent
 * shows the outcome). The redirect keeps what was typed out of URLs and lets a refresh
 * never send twice.
 */
export async function POST(request: Request) {
  const form = isFormPost(request)
  const fail = (error: string, status: number) =>
    form ? back('not-sent') : NextResponse.json({ error }, { status })

  if (form && fromAnotherSite(request)) return new Response('Forbidden', { status: 403 })

  let body: Record<string, unknown>
  try {
    body = form ? Object.fromEntries(await request.formData()) : await request.json()
  } catch {
    return fail('Invalid request.', 400)
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return form ? back('sent') : NextResponse.json({ ok: true })
  }

  const parsed = parseContact(body)
  if ('error' in parsed) return fail(parsed.error, 400)
  const d = parsed.data

  const resend = getResend()
  if (!resend) {
    console.error('RESEND_API_KEY is not set')
    return fail('The form is unavailable right now. Please email hello@samkiel.tech.', 500)
  }

  const rows = [
    row('Name', d.name),
    row('Email', d.email),
    row('Topic', d.topic),
    d.budget ? row('Budget', d.budget) : '',
    d.timeline ? row('Timeline', d.timeline) : '',
    row('Message', d.message),
  ].join('')

  try {
    const { error } = await resend.emails.send({
      from: 'SAMKIEL <hello@samkiel.tech>',
      to: ['hello@samkiel.tech', 'ceo@samkiel.dev'],
      replyTo: d.email,
      subject: `${d.topic}: ${d.name}`.replace(/[\r\n]+/g, ' ').slice(0, 150),
      text: [
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Topic: ${d.topic}`,
        d.budget && `Budget: ${d.budget}`,
        d.timeline && `Timeline: ${d.timeline}`,
        '',
        d.message,
      ]
        .filter((l) => l !== undefined)
        .join('\n'),
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0F0D0B;padding:32px;border-radius:12px">
        <h2 style="color:#FF7A2F;font-size:20px;margin:0 0 16px">New message from samkiel.tech</h2>
        <table style="width:100%;border-collapse:collapse">${rows}</table>
      </div>`,
    })
    if (error) {
      console.error('Resend error:', error)
      return fail('Your message did not send. Please try again or email hello@samkiel.tech.', 502)
    }
    return form ? back('sent') : NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return fail('Your message did not send. Please try again or email hello@samkiel.tech.', 500)
  }
}
