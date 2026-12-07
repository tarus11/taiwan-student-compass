import { ClipboardCheck, Landmark, Languages, Mountain, Smartphone, Store, TrainFront, UtensilsCrossed, type LucideProps } from 'lucide-react'
import type { IconName } from '../../data/modules'

const ICONS = { ClipboardCheck, Languages, TrainFront, UtensilsCrossed, Store, Landmark, Mountain, Smartphone }

export function ModuleIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = ICONS[name]
  return <Icon aria-hidden="true" {...props} />
}
