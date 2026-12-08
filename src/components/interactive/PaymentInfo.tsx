import { Banknote, CircleAlert, CircleCheck, CircleHelp, CircleX, CreditCard, QrCode, WalletCards } from 'lucide-react'
import { PAYMENT_STATUS_LABELS } from '../../data/transport'
import type { PaymentMethodId, PaymentStatus } from '../../types/content'

const PAYMENT_ICONS: Record<PaymentMethodId, typeof Banknote> = { cash: Banknote, 'transit-card': WalletCards, 'bank-card': CreditCard, 'mobile-app': QrCode }

const STATUS_STYLE: Record<PaymentStatus, { icon: typeof Banknote; className: string }> = {
  yes: { icon: CircleCheck, className: 'bg-lime-50 text-sage-ink' },
  some: { icon: CircleAlert, className: 'bg-blush text-terracotta-ink' },
  no: { icon: CircleX, className: 'bg-sand text-muted' },
  check: { icon: CircleHelp, className: 'bg-tint text-jade' },
}

/** Accepted / sometimes / no / check first — always shown as icon plus word, never colour alone. */
export function PaymentStatusTag({ status }: { status: PaymentStatus }) {
  const { icon: Icon, className } = STATUS_STYLE[status]
  return (
    <span className={`tag ${className}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {PAYMENT_STATUS_LABELS[status]}
    </span>
  )
}

export function PaymentMethodIcon({ method, className }: { method: PaymentMethodId; className?: string }) {
  const Icon = PAYMENT_ICONS[method]
  return <Icon className={className} aria-hidden="true" />
}
