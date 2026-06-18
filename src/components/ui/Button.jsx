import { cx } from '../../utils/format'

const variants = {
  primary: 'bg-aqua text-navy font-semibold hover:brightness-110 shadow-glow',
  outline: 'border hairline hover:border-aqua/60 hover:text-aqua',
  ghost: 'text-muted hover:bg-aqua/10 hover:text-aqua',
  subtle: 'bg-aqua/10 text-aqua hover:bg-aqua/[0.16]',
  danger: 'border border-amber/40 text-amber hover:bg-amber/10',
}
const sizes = { sm: 'px-2.5 py-1.5 text-[13px]', md: 'px-3.5 py-2 text-sm', lg: 'px-5 py-2.5 text-sm' }

export default function Button({ as: Tag = 'button', variant = 'outline', size = 'md', className, children, ...p }) {
  return (
    <Tag
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-lg transition disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant], sizes[size], className,
      )}
      {...p}
    >
      {children}
    </Tag>
  )
}
