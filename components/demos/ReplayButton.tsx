import type { Ref } from 'react'
import { RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ReplayButtonProps {
  onClick: () => void
  label: string
  className?: string
  ref?: Ref<HTMLButtonElement>
}

/** Restarts a demo. Hidden until the demo has started (see `.demo .replay`). */
export const ReplayButton = ({ onClick, label, className, ref }: ReplayButtonProps) => (
  <button
    ref={ref}
    type="button"
    onClick={onClick}
    aria-label={label}
    className={cn(
      'replay mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted hover:border-line-strong hover:text-white',
      className,
    )}
  >
    <RotateCcw size={14} aria-hidden />
    Replay
  </button>
)
