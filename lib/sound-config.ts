/**
 * Background music for the site, streamed once a visitor's first click, tap or key press
 * unlocks audio and the header Sound switch is on.
 *
 * To add a track:
 * - Serve it from this site (for example public/sounds/music/v1/name.mp3), or from a host
 *   that sends CORS headers. The audio is routed through Web Audio, which hears silence
 *   from a cross-origin file without CORS.
 * - Fill in every field. The footer lists the credit with a link to the license.
 * - Several tracks play in this order, each crossfading into the next. One track loops
 *   into itself with the same crossfade.
 */
export interface MusicTrack {
  /** Path or URL of the audio file (MP3 or AAC plays everywhere). */
  src: string
  title: string
  artist: string
  /** Short license name, such as 'CC0' or 'CC BY 4.0'. */
  license: string
  licenseUrl: string
  /** The attribution line as the license asks for it, such as 'Autumn by HoliznaCC0'. */
  credit: string
}

export const MUSIC_TRACKS: readonly MusicTrack[] = [
  {
    src: '/music/maple.mp3',
    title: 'Maple',
    artist: 'Timothy Infinite',
    license: 'Epidemic Sound',
    licenseUrl: 'https://www.epidemicsound.com/',
    credit: 'Maple by Timothy Infinite, via Epidemic Sound',
  },
]
