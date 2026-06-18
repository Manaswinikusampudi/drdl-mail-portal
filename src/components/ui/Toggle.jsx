import { cx } from '../../utils/format'
export default function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch" aria-checked={checked} aria-label={label}
      onClick={() => onChange?.(!checked)}
      className={cx('relative inline-flex h-6 w-11 items-center rounded-full transition', checked ? 'bg-aqua' : 'bg-white/15')}
    >
      <span className={cx('inline-block h-5 w-5 transform rounded-full bg-navy shadow transition', checked ? 'translate-x-5' : 'translate-x-0.5')} />
    </button>
  )
}
