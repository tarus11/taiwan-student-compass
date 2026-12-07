import { Info, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

export function Notice({ tone = 'info', title, children }: { tone?: 'info' | 'warning'; title: string; children: ReactNode }) {
  const Icon = tone === 'warning' ? TriangleAlert : Info
  return (
    <aside className={`flex gap-3 rounded-lg border p-4 text-sm ${tone === 'warning' ? 'border-terracotta/40 bg-[#fbeee6]' : 'border-sage/30 bg-lime-50'}`}>
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tone === 'warning' ? 'text-terracotta-ink' : 'text-sage-ink'}`} aria-hidden="true" />
      <div>
        <p className="font-semibold text-charcoal">{title}</p>
        <div className="mt-1 text-charcoal/90">{children}</div>
      </div>
    </aside>
  )
}
