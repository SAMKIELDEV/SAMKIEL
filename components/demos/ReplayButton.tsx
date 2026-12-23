import { RotateCcw } from 'lucide-react'

/** Restarts a demo. Hidden until the demo has started (see `.demo .replay`). */
export const ReplayButton = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="replay mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted hover:border-line-strong hover:text-white"
  >
    <RotateCcw size={14} aria-hidden />
    Replay
  </button>
)
