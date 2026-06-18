import { cx } from '../../utils/format'
const tones = { aqua: 'text-aqua', amber: 'text-amber', violet: 'text-violet', sky: 'text-sky' }
export default function StatCard({ icon: Icon, label, value, delta, tone = 'aqua' }) {
  return (
    <div className="glass rounded-2xl p-4 shadow-panel transition hover:border-aqua/30">
      <div className="flex items-start justify-between">
        <span className={cx('grid h-9 w-9 place-items-center rounded-lg bg-white/5', tones[tone])}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
        {delta && <span className="font-mono text-[11px] text-muted">{delta}</span>}
      </div>
      <div className="mt-3 font-display text-2xl font-700 tabular-nums">{value}</div>
      <div className="mt-0.5 text-xs text-muted">{label}</div>
    </div>
  )
}
