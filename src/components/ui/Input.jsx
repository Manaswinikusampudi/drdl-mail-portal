import { cx } from '../../utils/format'

export function Field({ label, hint, children, className }) {
  return (
    <label className={cx('block', className)}>
      {label && <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted">{label}</span>}
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  )
}

const base =
  'w-full rounded-lg border hairline bg-navy/40 px-3.5 py-2.5 text-sm outline-none transition placeholder:text-muted/60 focus:border-aqua/60 focus:ring-2 focus:ring-aqua/20'

export function Input({ className, ...p }) {
  return <input className={cx(base, className)} {...p} />
}
export function Textarea({ className, ...p }) {
  return <textarea className={cx(base, 'resize-none', className)} {...p} />
}
export function Select({ className, children, ...p }) {
  return <select className={cx(base, 'appearance-none', className)} {...p}>{children}</select>
}
