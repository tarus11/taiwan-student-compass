/** Original SVG illustration of the four steps of an MRT trip. */
export function StationFlow() {
  const steps = [
    { x: 60, label: 'Tap in', sub: 'EasyCard at the gate' },
    { x: 220, label: 'Find your line', sub: 'Colour + direction' },
    { x: 380, label: 'Ride & transfer', sub: 'Follow line signs' },
    { x: 540, label: 'Tap out', sub: 'Use the right exit no.' },
  ]
  return (
    <figure className="panel overflow-x-auto p-4">
      <svg viewBox="0 0 600 170" className="h-auto min-w-[520px] w-full" role="img" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">How an MRT trip works</title>
        <desc id="flow-desc">Four steps: tap your card in at the gate, find your line colour and direction, ride and transfer following signs, then tap out and use the numbered exit.</desc>
        <line x1="60" y1="60" x2="540" y2="60" className="stroke-sage" strokeWidth="6" strokeLinecap="round" />
        <line x1="380" y1="60" x2="380" y2="20" className="stroke-terracotta" strokeWidth="6" strokeLinecap="round" />
        {steps.map((s, i) => (
          <g key={s.label}>
            <circle cx={s.x} cy="60" r="20" className="fill-page stroke-jade" strokeWidth="4" />
            <text x={s.x} y="66" textAnchor="middle" fontSize="16" fontWeight="700" className="fill-jade">
              {i + 1}
            </text>
            <text x={s.x} y="112" textAnchor="middle" fontSize="15" fontWeight="600" className="fill-jade">
              {s.label}
            </text>
            <text x={s.x} y="134" textAnchor="middle" fontSize="12" className="fill-muted">
              {s.sub}
            </text>
          </g>
        ))}
        <rect x="28" y="14" width="64" height="18" rx="4" className="fill-tint" />
        <text x="60" y="27" textAnchor="middle" fontSize="10" className="fill-jade">
          GATE
        </text>
        <rect x="508" y="14" width="64" height="18" rx="4" className="fill-tint" />
        <text x="540" y="27" textAnchor="middle" fontSize="10" className="fill-jade">
          EXIT 2
        </text>
      </svg>
    </figure>
  )
}
