import { useId } from 'react'
import type { TransportExplainer } from '../../types/content'

/** Original SVG illustration of the steps of a trip with one transport option. */
export function TripFlow({ title, explainer }: { title: string; explainer: TransportExplainer }) {
  const { flow, startTag, endTag } = explainer
  const id = useId()
  const gap = flow.length > 1 ? 480 / (flow.length - 1) : 0 // steps run from x=80 to x=560
  const steps = flow.map((s, i) => ({ ...s, x: 80 + i * gap }))
  const first = steps[0]
  const last = steps[steps.length - 1]
  return (
    <>
      {/* Phones: a vertical list of the same steps, so nothing scrolls sideways. */}
      <ol className="panel space-y-3 p-4 sm:hidden" aria-label={title}>
        {steps.map((s, i) => (
          <li key={s.label} className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-jade bg-page text-sm font-bold text-jade">{i + 1}</span>
            <span>
              <span className="block font-semibold text-jade">{s.label}</span>
              <span className="block text-sm text-muted">{s.sub}</span>
            </span>
          </li>
        ))}
      </ol>
      <figure className="panel hidden overflow-x-auto p-4 sm:block">
        <svg viewBox="0 0 640 170" className="h-auto min-w-[540px] w-full" role="img" aria-labelledby={`${id}-t ${id}-d`}>
          <title id={`${id}-t`}>{title}</title>
          <desc id={`${id}-d`}>{`${steps.length} steps: ${steps.map((s) => `${s.label} (${s.sub})`).join(', then ')}.`}</desc>
          <line x1={first.x} y1="60" x2={last.x} y2="60" className="stroke-sage" strokeWidth="6" strokeLinecap="round" />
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
          {[
            [first.x, startTag],
            [last.x, endTag],
          ].map(([x, tag]) =>
            tag ? (
              <g key={`${x}`}>
                <rect x={Number(x) - 36} y="14" width="72" height="18" rx="4" className="fill-tint" />
                <text x={x} y="27" textAnchor="middle" fontSize="10" className="fill-jade">
                  {tag}
                </text>
              </g>
            ) : null,
          )}
        </svg>
      </figure>
    </>
  )
}
