interface Props {
  value: number
  label: string
  /** Visible text after the bar, e.g. "12 of 30". */
  detail?: string
  size?: 'sm' | 'md'
  tone?: 'jade' | 'terracotta'
}

export function ProgressBar({ value, label, detail, size = 'md', tone = 'jade' }: Props) {
  const v = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
        <span className="font-medium text-charcoal">{label}</span>
        <span className="text-muted tabular-nums">{detail ?? `${v}%`}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={v}
        aria-valuetext={detail ? `${v}% (${detail})` : `${v}%`}
        className={`w-full overflow-hidden rounded-full bg-lime ${size === 'sm' ? 'h-1.5' : 'h-2.5'}`}
      >
        <div className={`h-full rounded-full transition-[width] duration-500 ${tone === 'jade' ? 'bg-sage-ink' : 'bg-terracotta-ink'}`} style={{ width: `${v}%` }} />
      </div>
    </div>
  )
}
