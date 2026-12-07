/** Original compass mark: a jade disc, ivory needle and terracotta north point. */
export function CompassMark({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill="#173B36" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#E2EAC8" strokeWidth="2.5" />
      <g stroke="#E2EAC8" strokeWidth="2" strokeLinecap="round">
        <line x1="32" y1="6" x2="32" y2="10" />
        <line x1="32" y1="54" x2="32" y2="58" />
        <line x1="6" y1="32" x2="10" y2="32" />
        <line x1="54" y1="32" x2="58" y2="32" />
      </g>
      <path d="M32 12 39 32 32 52 25 32Z" fill="#F7F5EF" />
      <path d="M32 12 39 32H25Z" fill="#CB714B" />
      <circle cx="32" cy="32" r="3" fill="#173B36" />
    </svg>
  )
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <CompassMark size={34} className="shrink-0" />
      <span className="min-w-0 leading-tight">
        <span className={`block font-display text-[0.95rem] font-semibold sm:whitespace-nowrap sm:text-lg ${light ? 'text-ivory' : 'text-jade'}`}>Taiwan Student Compass</span>
        <span className={`hidden text-[0.7rem] tracking-wide sm:block ${light ? 'text-lime' : 'text-muted'}`}>Arrive. Adapt. Explore. Thrive.</span>
      </span>
    </span>
  )
}
