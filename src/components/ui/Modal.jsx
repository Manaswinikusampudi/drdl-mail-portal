import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cx } from '../../utils/format'

export default function Modal({ open = true, onClose, title, children, footer, size = 'md' }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])
  if (!open) return null
  const w = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }[size]
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={onClose} />
      <div className={cx('glass animate-fadeup relative w-full rounded-2xl shadow-panel', w)}>
        <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
          <h3 className="font-display text-base font-600">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-muted transition hover:bg-aqua/10 hover:text-aqua">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t hairline px-5 py-3.5">{footer}</div>}
      </div>
    </div>
  )
}
