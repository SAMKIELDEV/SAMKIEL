/** Illustrative WhatsApp-style exchange with Zox. Decorative only. */
export const ZoxChat = ({ compact = false }: { compact?: boolean }) => (
  <div
    aria-hidden
    className={`w-full ${compact ? 'max-w-[260px]' : 'max-w-[340px]'} overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl shadow-black/40`}
  >
    <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative icon */}
      <img src="/assets/zox-icon.svg" alt="" width={28} height={28} className="h-7 w-7 rounded-full bg-surface-2 p-1" />
      <div className="leading-tight">
        <p className="text-sm text-white">Zox</p>
        <p className="text-[11px] text-dim">on WhatsApp</p>
      </div>
    </div>
    <div className={`space-y-2.5 ${compact ? 'p-3' : 'p-4'} text-[13px] leading-snug`}>
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent px-3 py-2 text-bg">
        Summarize this PDF for me
      </div>
      <div className={`ml-auto ${compact ? 'hidden' : 'flex'} w-fit items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-muted`}>
        <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] text-accent">PDF</span>
        lecture-notes.pdf
      </div>
      <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-surface-2 px-3 py-2 text-text">
        Here are the 3 key points, in plain words…
      </div>
    </div>
  </div>
)
