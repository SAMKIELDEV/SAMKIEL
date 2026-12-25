import { Resend } from 'resend'

let client: Resend | undefined

/**
 * Built on first use, not at import: the Resend constructor throws without a key,
 * which would fail the production build (page-data collection imports the contact
 * route) on any machine that has no RESEND_API_KEY. Returns null when unset so the
 * caller can answer with its own "form unavailable" message.
 */
export const getResend = (): Resend | null => {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  client ??= new Resend(apiKey)
  return client
}
