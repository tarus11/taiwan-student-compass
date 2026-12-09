import { Modal } from '../common/Modal'

/** Full-screen "show to staff" view with very large Traditional Chinese text. */
export function ShowCard({ open, onClose, title, chinese, pinyin, english }: { open: boolean; onClose: () => void; title: string; chinese: string; pinyin: string; english: string }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="full" hideTitle>
      <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 text-center">
        <p lang="zh-Hant" className="zh whitespace-pre-line text-5xl font-bold leading-tight text-jade sm:text-6xl">
          {chinese}
        </p>
        <p className="whitespace-pre-line text-xl font-medium text-terracotta-ink">{pinyin}</p>
        <p className="whitespace-pre-line text-lg text-charcoal">{english}</p>
        <p className="mt-4 text-xs text-muted">Turn your screen towards the person you are talking to.</p>
      </div>
    </Modal>
  )
}
