import { MapPin } from 'lucide-react'
import { DESTINATIONS } from '../../data/destinations'
import type { Destination } from '../../types/content'
import { MAP_SIZE, PENGHU_OUTLINE, TAIWAN_OUTLINE, project, toPath } from '../../utils/map'

interface Props {
  visible: Destination[]
  selectedId: string | null
  onSelect: (id: string) => void
  visited: string[]
}

/**
 * Original schematic SVG map of Taiwan. Markers are real HTML buttons laid
 * over the SVG so they are keyboard- and screen-reader accessible.
 */
export function TaiwanMap({ visible, selectedId, onSelect, visited }: Props) {
  const visibleIds = new Set(visible.map((d) => d.id))
  return (
    <div className="relative mx-auto w-full max-w-md" style={{ aspectRatio: `${MAP_SIZE.width} / ${MAP_SIZE.height}` }}>
      <svg viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect width={MAP_SIZE.width} height={MAP_SIZE.height} rx="12" className="fill-lime-50 dark:fill-page" />
        <g className="stroke-sage" strokeOpacity="0.12">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="0" x2={MAP_SIZE.width} y1={i * 34} y2={i * 34} />
          ))}
        </g>
        <path d={toPath(TAIWAN_OUTLINE)} className="fill-paper stroke-jade dark:fill-tint" strokeWidth="2" strokeLinejoin="round" />
        <path d={toPath(PENGHU_OUTLINE)} className="fill-paper stroke-jade dark:fill-tint" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Central Mountain Range, decorative */}
        <path d="M232 52 C 215 110, 205 170, 190 230 S 170 320, 166 360" fill="none" className="stroke-sage" strokeWidth="10" strokeOpacity="0.18" strokeLinecap="round" />
        {/* Insets for islands outside the frame */}
        <g fontSize="9" className="fill-charcoal">
          <rect x="12" y="14" width="68" height="58" rx="6" className="fill-paper stroke-jade dark:fill-tint" strokeDasharray="3 3" />
          <text x="46" y="66" textAnchor="middle">Matsu (inset)</text>
          <rect x="12" y="104" width="68" height="58" rx="6" className="fill-paper stroke-jade dark:fill-tint" strokeDasharray="3 3" />
          <text x="46" y="156" textAnchor="middle">Kinmen (inset)</text>
        </g>
        <text x="288" y="380" textAnchor="end" fontSize="9" className="fill-muted">
          Schematic map · not to scale
        </text>
      </svg>
      {DESTINATIONS.map((d) => {
        const p = project(d.coords.lat, d.coords.lon)
        const active = visibleIds.has(d.id)
        const selected = selectedId === d.id
        const done = visited.includes(d.id)
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => onSelect(d.id)}
            disabled={!active}
            aria-pressed={selected}
            aria-label={`${d.name}${done ? ', visited' : ''}`}
            title={d.name}
            className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-full items-start justify-center transition-transform disabled:pointer-events-none disabled:opacity-25 ${selected ? 'z-10 scale-125' : 'hover:scale-110'}`}
            style={{ left: `${(p.x / MAP_SIZE.width) * 100}%`, top: `${(p.y / MAP_SIZE.height) * 100}%` }}
          >
            <MapPin className={`h-7 w-7 drop-shadow ${selected ? 'fill-terracotta text-jade' : done ? 'fill-sage text-jade' : 'fill-paper text-jade'}`} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}
