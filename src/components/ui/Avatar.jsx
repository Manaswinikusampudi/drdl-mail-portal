import { initials, avatarTint, cx } from '../../utils/format'

export default function Avatar({ name = '', size = 36, src, className }) {
  const tint = avatarTint(name)
  if (src) {
    return <img src={src} alt={name} style={{ width: size, height: size }} className={cx('rounded-full object-cover ring-1 ring-white/10', className)} />
  }
  return (
    <span
      style={{ width: size, height: size, color: tint, background: `${tint}22`, boxShadow: `inset 0 0 0 1px ${tint}55` }}
      className={cx('inline-grid shrink-0 place-items-center rounded-full', className)}
    >
      <span style={{ fontSize: size * 0.36 }} className="font-display font-600">{initials(name)}</span>
    </span>
  )
}
