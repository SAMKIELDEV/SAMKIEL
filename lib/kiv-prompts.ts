/**
 * Twelve of Kiv's own daily prompts, copied word for word from the Kiv app's PROMPTS list
 * (kiv/lib/prompts/index.ts). Only the lighter ones are here; the heavier questions belong
 * inside the app, not on a demo page. If Kiv's list changes, update this copy.
 */
export const KIV_PROMPTS = [
  'What made you smile today?',
  "What's one thing you're grateful for?",
  'What are you looking forward to tomorrow?',
  "What's something small that went well?",
  'What would make tomorrow better?',
  'What did you do today that felt like you?',
  "What's a small win worth naming?",
  'When did you feel most yourself today?',
  'What surprised you today, even a little?',
  "What's something you noticed that no one else might have?",
  'What did you do today that your future self will thank you for?',
  'Who or what felt easy to be around today?',
] as const

/** Days since 1 January 1970 in the visitor's own calendar, so the prompt changes at their midnight. */
export const localDay = (date = new Date()) => Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)

/** The prompt for a given local day. The same for everyone that day; Kiv itself picks per person. */
export const promptForDay = (day: number) => KIV_PROMPTS[((day % KIV_PROMPTS.length) + KIV_PROMPTS.length) % KIV_PROMPTS.length]
