import type { CSSProperties } from 'react'
import { messagePath } from '@/lib/site'

const last = messagePath.length - 1

/**
 * One message, start to finish: the stops a real Zox message passes, on one rule. The
 * first time the whole figure is in view (LandOnView), the ember dot carries the message
 * along the rule, pausing at each stop, and ends on the last one. CSS only (app/home.css);
 * the markup is the finished diagram, which is what reduced motion and no JS show. Each
 * stop owns the stretch of rule to the next stop. The rule, nodes and dot are decoration;
 * screen readers get an ordered list.
 */
export const MessagePath = () => (
  <div className="mt-16 md:mt-24">
    <h3 className="text-xl leading-snug md:text-2xl">One message, start to finish.</h3>
    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
      What Zox does with a message you send it, in the order it happens.
    </p>

    <div data-land="" className="mp mt-10 md:mt-12">
      {/* role keeps the list a list for VoiceOver, which drops it once list markers are gone */}
      <ol role="list" className="grid grid-cols-1 lg:grid-cols-5">
        {messagePath.map((stop, i) => (
          <li key={stop.label} className="mp-stop" style={{ '--i': i } as CSSProperties}>
            <span aria-hidden className="mp-node" />
            {i < last && (
              <span aria-hidden className="mp-seg">
                <span className="mp-fill" />
                <span className={i === last - 1 ? 'mp-run mp-run-last' : 'mp-run'}>
                  <span className="mp-dot" />
                </span>
              </span>
            )}
            <p className="mp-label text-[17px] font-medium leading-6 text-white">{stop.label}</p>
            <p className="mt-1.5 max-w-xs text-[15px] leading-relaxed text-pretty text-muted">{stop.body}</p>
            {stop.branch && (
              <div className="mp-branch mt-5 max-w-xs border-l border-dashed border-line-strong pl-4">
                <p className="text-[15px] font-medium leading-6 text-text">{stop.branch.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-muted">{stop.branch.body}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  </div>
)
