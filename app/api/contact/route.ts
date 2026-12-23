import { NextResponse } from 'next/server'
import { resend } from '@/lib/resend'
import { escapeHtml, parseContact } from '@/lib/contact'

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:10px 0;color:#A39E94;font-size:11px;text-transform:uppercase;letter-spacing:.1em;vertical-align:top;width:110px">${label}</td>
    <td style="padding:10px 0;color:#F3EEE7;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(value)}</td>
  </tr>`

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const parsed = parseContact(body)
  if ('error' in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 })
  const d = parsed.data

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set')
    return NextResponse.json({ error: 'The form is unavailable right now. Please email hello@samkiel.tech.' }, { status: 500 })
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
      return NextResponse.json({ error: 'Your message did not send. Please try again or email hello@samkiel.tech.' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Your message did not send. Please try again or email hello@samkiel.tech.' }, { status: 500 })
  }
}
