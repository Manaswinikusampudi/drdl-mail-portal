import { cx } from '../../utils/format'

const tones = {
  aqua: 'text-aqua bg-aqua/10 ring-aqua/30',
  amber: 'text-amber bg-amber/10 ring-amber/30',
  violet: 'text-violet bg-violet/10 ring-violet/30',
  sky: 'text-sky bg-sky/10 ring-sky/30',
  muted: 'text-muted bg-white/5 ring-white/10',
}

export default function Badge({ tone = 'muted', className, children }) {
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider ring-1', tones[tone], className)}>
      {children}
    </span>
  )
}
