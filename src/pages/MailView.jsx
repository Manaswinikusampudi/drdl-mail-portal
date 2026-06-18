import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Reply, ReplyAll, Forward, Printer, Archive, Trash2,
  FolderInput, Tag, Star, Download, FileText, FileSpreadsheet, Image as ImageIcon,
} from 'lucide-react'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { useShell } from '../context/ShellContext'
import { byId } from '../data/mailData'
import { fullDate, formatBytes, cx } from '../utils/format'

const labelTone = { Projects: 'aqua', Trials: 'amber', Procurement: 'violet', Admin: 'sky' }
const fileIcon = { pdf: FileText, xlsx: FileSpreadsheet, image: ImageIcon }

export default function MailView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { openCompose } = useShell()
  const mail = byId(id)

  if (!mail) {
    return <EmptyState icon={FileText} title="Message not found" hint="It may have been moved or deleted." action={<Button variant="subtle" onClick={() => navigate('/inbox')}>Back to inbox</Button>} />
  }

  const quote = `\n\n— — — — —\nOn ${fullDate(mail.date)}, ${mail.from.name} wrote:\n${mail.body.split('\n').map((l) => `> ${l}`).join('\n')}`

  return (
    <div className="animate-fadeup mx-auto max-w-3xl">
      <div className="mb-4 flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}><ArrowLeft className="h-4 w-4" /> Back</Button>
        <div className="ml-auto flex items-center gap-1">
          <IconBtn icon={Archive} title="Archive" />
          <IconBtn icon={Trash2} title="Delete" tone="amber" />
          <IconBtn icon={FolderInput} title="Move to" />
          <IconBtn icon={Tag} title="Label" />
          <IconBtn icon={Printer} title="Print" onClick={() => window.print()} />
        </div>
      </div>

      <article className="glass rounded-2xl p-5 shadow-panel sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-display text-xl font-700 leading-snug tracking-tight sm:text-2xl">{mail.subject}</h1>
          <div className="flex items-center gap-2">
            {mail.label && <Badge tone={labelTone[mail.label] || 'muted'}>{mail.label}</Badge>}
            {mail.important && <Badge tone="aqua">Important</Badge>}
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 border-b hairline pb-5">
          <Avatar name={mail.from.name} size={44} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-sm font-600">{mail.from.name}</span>
              <span className="font-mono text-[12px] text-muted">&lt;{mail.from.email}&gt;</span>
            </div>
            <div className="mt-0.5 text-xs text-muted">
              to {mail.to.map((t) => t.name).join(', ')}
              {mail.cc?.length > 0 && <> · cc {mail.cc.map((c) => c.name).join(', ')}</>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="data hidden text-[11px] text-muted sm:block">{fullDate(mail.date)}</span>
            <button title="Star" className="text-muted hover:text-amber"><Star className={cx('h-[18px] w-[18px]', mail.starred && 'fill-amber text-amber')} /></button>
          </div>
        </div>

        <div className="whitespace-pre-line py-5 text-[15px] leading-relaxed text-mist/90">{mail.body}</div>

        {mail.attachments?.length > 0 && (
          <div className="border-t hairline pt-5">
            <div className="eyebrow mb-3">{mail.attachments.length} attachment{mail.attachments.length > 1 ? 's' : ''}</div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {mail.attachments.map((a, i) => {
                const Icon = fileIcon[a.type] || FileText
                return (
                  <div key={i} className="group flex items-center gap-3 rounded-xl border hairline bg-navy/30 px-3 py-2.5 transition hover:border-aqua/40">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-aqua/10 text-aqua"><Icon className="h-[18px] w-[18px]" /></span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm">{a.name}</div>
                      <div className="data text-[11px] text-muted">{formatBytes(a.size)}</div>
                    </div>
                    <button title="Download" className="rounded-lg p-1.5 text-muted opacity-0 transition group-hover:opacity-100 hover:bg-aqua/10 hover:text-aqua"><Download className="h-4 w-4" /></button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2 border-t hairline pt-5">
          <Button variant="primary" onClick={() => openCompose({ to: mail.from.email, subject: `Re: ${mail.subject}`, body: quote })}><Reply className="h-4 w-4" /> Reply</Button>
          <Button onClick={() => openCompose({ to: [mail.from.email, ...mail.to.map((t) => t.email)].join(', '), subject: `Re: ${mail.subject}`, body: quote })}><ReplyAll className="h-4 w-4" /> Reply all</Button>
          <Button onClick={() => openCompose({ subject: `Fwd: ${mail.subject}`, body: quote })}><Forward className="h-4 w-4" /> Forward</Button>
        </div>
      </article>
    </div>
  )
}

function IconBtn({ icon: Icon, title, tone, onClick }) {
  return (
    <button onClick={onClick} title={title} className={cx('rounded-lg p-2 text-muted transition', tone === 'amber' ? 'hover:bg-amber/10 hover:text-amber' : 'hover:bg-aqua/10 hover:text-aqua')}>
      <Icon className="h-[18px] w-[18px]" />
    </button>
  )
}
