import { cx } from '../../utils/format'
export default function EmptyState({ icon: Icon, title, hint, action, className }) {
  return (
    <div className={cx('flex flex-col items-center justify-center rounded-2xl border border-dashed hairline px-6 py-16 text-center', className)}>
      {Icon && (
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-aqua/10 text-aqua">
          <Icon className="h-6 w-6" />
        </span>
      )}
      <h3 className="mt-4 font-display text-base font-600">{title}</h3>
      {hint && <p className="mt-1 max-w-sm text-sm text-muted">{hint}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
