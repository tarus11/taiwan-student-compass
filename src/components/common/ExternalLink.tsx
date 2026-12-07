import { ExternalLink as ExternalIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/** External links always open in a new tab without giving the target page access to this window. */
export function ExternalLink({ href, children, className = '', icon = true }: { href: string; children: ReactNode; className?: string; icon?: boolean }) {
  const safe = /^https:\/\//.test(href) ? href : undefined
  if (!safe) return <span className={className}>{children}</span>
  return (
    <a href={safe} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 ${className}`}>
      {children}
      {icon && <ExternalIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
