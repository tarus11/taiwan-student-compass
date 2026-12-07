import { Bike, CarTaxiFront, CreditCard, Footprints, Plane, TrainFront, TrainTrack, BusFront, Zap, type LucideProps } from 'lucide-react'
import type { TransportId } from '../../types/content'

const MAP: Record<TransportId | 'walk', React.ComponentType<LucideProps>> = {
  easycard: CreditCard,
  mrt: TrainFront,
  bus: BusFront,
  youbike: Bike,
  tra: TrainTrack,
  hsr: Zap,
  'airport-mrt': Plane,
  taxi: CarTaxiFront,
  walk: Footprints,
}

export function TransportIcon({ id, ...props }: { id: TransportId | 'walk' } & LucideProps) {
  const Icon = MAP[id]
  return <Icon aria-hidden="true" {...props} />
}
