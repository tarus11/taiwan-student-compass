import { BadgeCheck, CircleAlert } from 'lucide-react'
import type { SourceLink } from '../../types/content'
import { ExternalLink } from './ExternalLink'

export function VerifiedTag({ date }: { date?: string }) {
  return date ? (
    <span className="tag bg-lime-50 text-sage-ink">
      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> Link checked {date}
    </span>
  ) : (
    <span className="tag bg-[#fbeee6] text-terracotta-ink">
      <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" /> Link not yet verified
    </span>
  )
}

/** Official sources for a piece of guidance, with the date each link was last checked. */
export function SourceList({ sources, title = 'Official sources' }: { sources?: SourceLink[]; title?: string }) {
  if (!sources?.length) return null
  return (
    <div className="mt-4 border-t border-line pt-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</p>
      <ul className="mt-2 space-y-2">
        {sources.map((s) => (
          <li key={s.url} className="text-sm">
            <ExternalLink href={s.url} className="font-medium">
              {s.organisation}
            </ExternalLink>
            <span className="text-muted"> — {s.description} </span>
            <VerifiedTag date={s.verified} />
          </li>
        ))}
      </ul>
    </div>
  )
}
