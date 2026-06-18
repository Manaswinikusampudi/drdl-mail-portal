import { cx } from '../../utils/format'
export default function Card({ as: Tag = 'div', className, children, ...p }) {
  return <Tag className={cx('glass rounded-2xl shadow-panel', className)} {...p}>{children}</Tag>
}
