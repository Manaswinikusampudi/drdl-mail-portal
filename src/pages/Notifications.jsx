import { useState } from 'react'
import { Bell, Mail, CalendarDays, ListChecks, ShieldAlert, Server, CheckCheck, Search } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { initialNotifications } from '../data/notifications'
import { timeAgo, cx } from '../utils/format'

const ICON = { mail: Mail, calendar: CalendarDays, task: ListChecks, security: ShieldAlert, system: Server }
const COLOR = { mail: '#64FFDA', calendar: '#5BA8FF', task: '#F0B429', security: '#9D8DF1', system: '#8B9BB8' }
const FILTERS = [['all', 'All'], ['unread', 'Unread'], ['mail', 'Mail'], ['calendar', 'Calendar'], ['system', 'System']]

export default function Notifications() {
  const [list, setList] = useState(initialNotifications)
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')

  const unreadCount = list.filter((n) => !n.read).length
  const shown = list
    .filter((n) => (filter === 'all' ? true : filter === 'unread' ? !n.read : n.type === filter))
    .filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q.toLowerCase()))

  const toggle = (id) => setList((l) => l.map((n) => (n.id === id ? { ...n, read: !n.read } : n)))
  const markAll = () => setList((l) => l.map((n) => ({ ...n, read: true })))

  return (
    <div className="animate-fadeup space-y-5">
      <SectionHeader eyebrow="Activity" title="Notifications" right={<Button variant="outline" onClick={markAll} disabled={!unreadCount}><CheckCheck className="h-4 w-4" /> Mark all read</Button>} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 gap-1 overflow-x-auto">
          {FILTERS.map(([k, label]) => (
            <button key={k} onClick={() => setFilter(k)} className={cx('flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition', filter === k ? 'bg-aqua/10 text-aqua' : 'text-muted hover:bg-white/5 hover:text-white')}>
              {label}{k === 'unread' && unreadCount > 0 && <span className="data rounded-full bg-aqua/15 px-1.5 text-[10.5px] text-aqua">{unreadCount}</span>}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notifications…" className="pl-9" />
        </div>
      </div>

      {shown.length === 0 ? (
        <EmptyState icon={Bell} title="Nothing here" hint="You're all caught up." />
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="divide-y divide-slateline/60">
            {shown.map((n) => {
              const Icon = ICON[n.type] || Bell
              return (
                <button key={n.id} onClick={() => toggle(n.id)} className={cx('flex w-full items-start gap-3 px-5 py-3.5 text-left transition hover:bg-white/[0.02]', !n.read && 'bg-aqua/[0.03]')}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: `${COLOR[n.type]}1f`, color: COLOR[n.type] }}><Icon className="h-[18px] w-[18px]" /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={cx('truncate text-sm', !n.read && 'font-600')}>{n.title}</span>
                      {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-aqua" />}
                    </div>
                    <div className="truncate text-xs text-muted">{n.body}</div>
                  </div>
                  <span className="data shrink-0 text-[11px] text-muted">{timeAgo(n.time)}</span>
                </button>
              )
            })}
          </div>
        </Card>
      )}
    </div>
  )
}
