import { MUSIC_TRACKS } from '@/lib/sound-config'

/** Credits the background music as its license asks. Renders nothing while no track is set. */
export const MusicCredit = () => {
  if (MUSIC_TRACKS.length === 0) return null
  return (
    <ul className="mt-6 space-y-1 text-sm text-dim">
      {MUSIC_TRACKS.map((track) => (
        <li key={track.src}>
          Music: {track.credit} (
          <a
            href={track.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-white"
          >
            {track.license}
          </a>
          )
        </li>
      ))}
    </ul>
  )
}
