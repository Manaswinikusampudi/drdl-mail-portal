import { cx } from '../../utils/format'
export default function Skeleton({ className }) {
  return (
    <div className={cx('relative overflow-hidden rounded-md bg-white/5', className)}>
      <div className="absolute inset-0 animate-sweep bg-[length:200%_100%] bg-[linear-gradient(100deg,transparent,rgba(100,255,218,0.12),transparent)]" />
    </div>
  )
}
