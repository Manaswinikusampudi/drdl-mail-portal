import { useNavigate } from 'react-router-dom'
import { Star, Bookmark, Paperclip, Archive, Trash2 } from 'lucide-react'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { cx, mailDate } from '../../utils/format'

const labelTone = { Projects: 'aqua', Trials: 'amber', Procurement: 'violet', Admin: 'sky' }

export default function MailRow({ mail, selected, onSelect, onToggleStar, onToggleImportant }) {
  const navigate = useNavigate()
  const outbound = ['sent', 'drafts', 'scheduled'].includes(mail.folder)
  const who = outbound ? `To: ${mail.to?.[0]?.name || '—'}` : mail.from.name
  const unread = !mail.read && !outbound

  return (
    <div
      onClick={() => navigate(`/mail/${mail.id}`)}
      className={cx(
        'group relative flex cursor-pointer items-center gap-3 border-b hairline px-3 py-2.5 transition',
        unread ? 'bg-aqua/[0.04] hover:bg-aqua/[0.07]' : 'hover:bg-white/[0.03]',
      )}
    >
      {unread && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r bg-aqua" />}

      <input
        type="checkbox" checked={selected} onClick={(e) => e.stopPropagation()} onChange={onSelect}
        className="h-4 w-4 shrink-0 rounded border-slateline bg-transparent accent-[#64FFDA]"
      />
      <button onClick={(e) => { e.stopPropagation(); onToggleStar() }} title="Star" className="shrink-0 text-muted hover:text-amber">
        <Star className={cx('h-[18px] w-[18px]', mail.starred && 'fill-amber text-amber')} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onToggleImportant() }} title="Important" className="hidden shrink-0 text-muted hover:text-aqua sm:block">
        <Bookmark className={cx('h-[18px] w-[18px]', mail.important && 'fill-aqua/80 text-aqua')} />
      </button>

      <Avatar name={outbound ? mail.to?.[0]?.name : mail.from.name} size={32} className="hidden sm:inline-grid" />

      <div className={cx('w-32 shrink-0 truncate text-sm sm:w-44', unread ? 'font-600' : 'text-muted')}>{who}</div>

      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className={cx('shrink-0 truncate text-sm', unread ? 'font-600' : '')} style={{ maxWidth: '40%' }}>{mail.subject}</span>
        <span className="hidden truncate text-sm text-muted sm:block">— {mail.preview}</span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {mail.label && <Badge tone={labelTone[mail.label] || 'muted'} className="hidden md:inline-flex">{mail.label}</Badge>}
        {mail.attachments?.length > 0 && <Paperclip className="h-4 w-4 text-muted" />}
        <span className={cx('data w-16 text-right text-[11px] group-hover:hidden', unread ? 'text-aqua' : 'text-muted')}>{mailDate(mail.date)}</span>
        <div className="hidden items-center gap-1 group-hover:flex">
          <button onClick={(e) => e.stopPropagation()} title="Archive" className="rounded p-1 text-muted hover:bg-aqua/10 hover:text-aqua"><Archive className="h-4 w-4" /></button>
          <button onClick={(e) => e.stopPropagation()} title="Delete" className="rounded p-1 text-muted hover:bg-amber/10 hover:text-amber"><Trash2 className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  )
}
