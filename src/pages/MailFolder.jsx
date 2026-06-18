import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Inbox as InboxIcon } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import MailToolbar from '../components/mail/MailToolbar'
import MailRow from '../components/mail/MailRow'
import EmptyState from '../components/ui/EmptyState'
import Skeleton from '../components/ui/Skeleton'
import { messages as ALL } from '../data/mailData'

const META = {
  inbox: { title: 'Inbox', eyebrow: 'Mailbox' },
  starred: { title: 'Starred', eyebrow: 'Mailbox' },
  important: { title: 'Important', eyebrow: 'Mailbox' },
  sent: { title: 'Sent', eyebrow: 'Mailbox' },
  drafts: { title: 'Drafts', eyebrow: 'Mailbox' },
  scheduled: { title: 'Scheduled', eyebrow: 'Mailbox' },
  snoozed: { title: 'Snoozed', eyebrow: 'Mailbox' },
  documents: { title: 'All documents', eyebrow: 'Files' },
  attachments: { title: 'Attachments', eyebrow: 'Files' },
  spam: { title: 'Spam / Junk', eyebrow: 'Filtered' },
  trash: { title: 'Trash', eyebrow: 'Filtered' },
}

function match(folder, name, m) {
  switch (folder) {
    case 'starred': return m.starred
    case 'important': return m.important
    case 'documents':
    case 'attachments': return m.attachments?.length > 0
    case 'custom': return m.label === name
    default: return m.folder === folder
  }
}

export default function MailFolder({ folder }) {
  const { name } = useParams()
  const [params] = useSearchParams()
  const q = (params.get('q') || '').toLowerCase()

  const meta = folder === 'custom' ? { title: name, eyebrow: 'Folder' } : META[folder]
  const [loading, setLoading] = useState(true)
  const [list, setList] = useState([])
  const [sel, setSel] = useState(() => new Set())

  const source = useMemo(() => {
    let rows = q
      ? ALL.filter((m) => `${m.subject} ${m.preview} ${m.body} ${m.from.name}`.toLowerCase().includes(q))
      : ALL.filter((m) => match(folder, name, m))
    return rows.slice().sort((a, b) => b.date - a.date).map((m) => ({ ...m }))
  }, [folder, name, q])

  useEffect(() => {
    setLoading(true)
    setSel(new Set())
    const t = setTimeout(() => { setList(source); setLoading(false) }, 320)
    return () => clearTimeout(t)
  }, [source])

  const patch = (id, fn) => setList((ls) => ls.map((m) => (m.id === id ? { ...m, ...fn(m) } : m)))
  const toggleSel = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const toggleAll = () => setSel((s) => (s.size === list.length ? new Set() : new Set(list.map((m) => m.id))))
  const markRead = () => { setList((ls) => ls.map((m) => (sel.has(m.id) ? { ...m, read: true } : m))); setSel(new Set()) }

  const unread = list.filter((m) => !m.read).length

  return (
    <div className="animate-fadeup">
      <SectionHeader
        eyebrow={q ? 'Search results' : meta.eyebrow}
        title={q ? `“${params.get('q')}”` : meta.title}
        right={!q && unread > 0 && <span className="data text-xs text-muted">{unread} unread</span>}
      />

      <div className="glass overflow-hidden rounded-2xl shadow-panel">
        <MailToolbar
          allSelected={list.length > 0 && sel.size === list.length}
          onToggleAll={toggleAll}
          selectedCount={sel.size}
          total={list.length}
          onMarkRead={markRead}
          onRefresh={() => { setLoading(true); setTimeout(() => setLoading(false), 320) }}
        />

        {loading ? (
          <div className="divide-y divide-slateline/60">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-3">
                <Skeleton className="h-4 w-4 rounded" />
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-3 flex-1" />
                <Skeleton className="h-3 w-12" />
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <EmptyState
            icon={InboxIcon}
            title={q ? 'No matches found' : `${meta.title} is empty`}
            hint={q ? 'Try a different search term or clear the filter.' : 'Nothing here yet. New items will appear automatically.'}
            className="m-4 border-0"
          />
        ) : (
          list.map((m) => (
            <MailRow
              key={m.id} mail={m} selected={sel.has(m.id)}
              onSelect={() => toggleSel(m.id)}
              onToggleStar={() => patch(m.id, (x) => ({ starred: !x.starred }))}
              onToggleImportant={() => patch(m.id, (x) => ({ important: !x.important }))}
            />
          ))
        )}
      </div>
    </div>
  )
}
