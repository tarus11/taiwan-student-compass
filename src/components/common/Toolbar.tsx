import { Search, X } from 'lucide-react'
import type { ReactNode } from 'react'

export function SearchField({ value, onChange, label, placeholder }: { value: string; onChange: (v: string) => void; label: string; placeholder?: string }) {
  return (
    <div className="relative">
      <label className="sr-only" htmlFor={`search-${label}`}>
        {label}
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input id={`search-${label}`} type="search" className="field pl-9 pr-10" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete="off" />
      {value && (
        <button type="button" className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded text-muted hover:text-jade" onClick={() => onChange('')} aria-label="Clear search">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

/** A labelled group of toggle chips. `multi` chips use aria-pressed; single-select chips behave like radio buttons. */
export function ChipGroup<T extends string>({
  label,
  options,
  selected,
  onToggle,
  allLabel,
  onAll,
}: {
  label: string
  options: { id: T; label: string }[]
  selected: T[]
  onToggle: (id: T) => void
  allLabel?: string
  onAll?: () => void
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {allLabel && onAll && (
          <button type="button" className="chip" aria-pressed={selected.length === 0} onClick={onAll}>
            {allLabel}
          </button>
        )}
        {options.map((o) => (
          <button key={o.id} type="button" className="chip" aria-pressed={selected.includes(o.id)} onClick={() => onToggle(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function ResultCount({ shown, total, noun, onClear }: { shown: number; total: number; noun: string; onClear?: () => void }) {
  return (
    <p className="flex flex-wrap items-center gap-3 text-sm text-muted" aria-live="polite">
      Showing {shown} of {total} {noun}
      {onClear && shown !== total && (
        <button type="button" className="text-sm font-semibold text-sage-ink underline" onClick={onClear}>
          Clear filters
        </button>
      )}
    </p>
  )
}

export function EmptyState({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="panel flex flex-col items-center px-6 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-tint text-sage-ink">{icon}</div>
      <p className="font-display text-xl text-jade">{title}</p>
      {children && <div className="mt-2 max-w-md text-sm text-muted">{children}</div>}
    </div>
  )
}
