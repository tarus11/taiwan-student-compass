import type { ExampleJourney } from '../../types/content'
import { TRANSPORT_GUIDES } from '../../data/transport'
import { TransportIcon } from './TransportIcon'

const label = (mode: string) => (mode === 'walk' ? 'Walk' : (TRANSPORT_GUIDES.find((g) => g.id === mode)?.name ?? mode))

/** Original illustrated route strip: start → each leg → destination. */
export function RouteDiagram({ journey }: { journey: ExampleJourney }) {
  return (
    <figure>
      <ol className="relative ml-4 border-l-2 border-dashed border-sage pl-6">
        <li className="relative pb-5">
          <span className="absolute -left-[2.15rem] top-0 h-5 w-5 rounded-full border-4 border-jade bg-ivory" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Start</p>
          <p className="font-medium text-jade">{journey.from}</p>
        </li>
        {journey.legs.map((leg, i) => (
          <li key={i} className="relative pb-5">
            <span className="absolute -left-[2.6rem] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-lime text-jade" aria-hidden="true">
              <TransportIcon id={leg.mode} className="h-4 w-4" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-ink">{label(leg.mode)}</p>
            <p className="text-sm text-charcoal">{leg.instruction}</p>
          </li>
        ))}
        <li className="relative">
          <span className="absolute -left-[2.15rem] top-0 h-5 w-5 rounded-full bg-terracotta" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Arrive</p>
          <p className="font-medium text-jade">{journey.to}</p>
        </li>
      </ol>
      <figcaption className="sr-only">Route diagram from {journey.from} to {journey.to}</figcaption>
    </figure>
  )
}
