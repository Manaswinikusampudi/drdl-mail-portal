import { Link } from 'react-router-dom'
import { Mail, MailOpen, Bookmark, CalendarDays, ListChecks, ChevronRight, Clock, MapPin } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { BarChart, DonutChart } from '../components/ui/Charts'
import { messages, labels } from '../data/mailData'
import { events, eventTypes } from '../data/events'
import { initialTasks } from '../data/tasks'
import { initialNotifications, notifTone } from '../data/notifications'
import { timeAgo } from '../utils/format'

const today = new Date()
const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
const LABEL_COLORS = { Projects: '#64FFDA', Trials: '#F0B429', Procurement: '#9D8DF1', Admin: '#5BA8FF' }
const volume = [
  { label: 'Mon', value: 12 }, { label: 'Tue', value: 18 }, { label: 'Wed', value: 9 },
  { label: 'Thu', value: 22 }, { label: 'Fri', value: 16 }, { label: 'Sat', value: 4 }, { label: 'Sun', value: 7 },
]

export default function Dashboard() {
  const unread = messages.filter((m) => m.folder === 'inbox' && !m.read).length
  const important = messages.filter((m) => m.important).length
  const openTasks = initialTasks.pending.length + initialTasks.progress.length
  const meetingsToday = events.filter((e) => e.date === todayIso).length
  const seg = labels.map((l) => ({ label: l, value: messages.filter((m) => m.label === l).length, color: LABEL_COLORS[l] }))
  const upcoming = events.filter((e) => e.date >= todayIso).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).slice(0, 5)

  return (
    <div className="animate-fadeup space-y-6">
      <SectionHeader eyebrow="Operational overview" title="Dashboard" />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon={Mail} label="Total mails" value={messages.length} tone="aqua" />
        <StatCard icon={MailOpen} label="Unread" value={unread} tone="sky" />
        <StatCard icon={Bookmark} label="Important" value={important} tone="amber" />
        <StatCard icon={CalendarDays} label="Meetings today" value={meetingsToday} tone="violet" />
        <StatCard icon={ListChecks} label="Open tasks" value={openTasks} tone="aqua" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base font-600">Mail volume</h3>
              <span className="font-mono text-[11px] text-muted">Last 7 days</span>
            </div>
            <BarChart data={volume} tone="#64FFDA" />
          </Card>

          <Card className="p-0">
            <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
              <h3 className="font-display text-base font-600">Recent activity</h3>
              <Link to="/notifications" className="flex items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-aqua">All <ChevronRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="divide-y divide-slateline/60">
              {initialNotifications.slice(0, 5).map((n) => (
                <div key={n.id} className="flex items-center gap-3 px-5 py-3">
                  <span className={`h-2 w-2 shrink-0 rounded-full bg-${notifTone[n.type]}`} style={{ background: dot(n.type) }} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm">{n.title}</div>
                    <div className="truncate text-xs text-muted">{n.body}</div>
                  </div>
                  <span className="data shrink-0 text-[11px] text-muted">{timeAgo(n.time)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h3 className="mb-4 font-display text-base font-600">Mail by label</h3>
            <div className="flex items-center gap-5">
              <DonutChart segments={seg} center={<div><div className="font-display text-xl font-700">{messages.length}</div><div className="font-mono text-[10px] text-muted">TOTAL</div></div>} />
              <div className="space-y-2">
                {seg.map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-sm">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                    <span className="flex-1">{s.label}</span>
                    <span className="data text-muted">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-0">
            <div className="border-b hairline px-5 py-3.5"><h3 className="font-display text-base font-600">Today &amp; upcoming</h3></div>
            <div className="divide-y divide-slateline/60">
              {upcoming.map((e) => {
                const t = eventTypes[e.type]
                return (
                  <div key={e.id} className="flex items-center gap-3 px-5 py-3">
                    <span className="h-8 w-1 rounded-full" style={{ background: t.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-600">{e.title}</div>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-muted"><Clock className="h-3 w-3" />{e.start}<MapPin className="h-3 w-3" /><span className="truncate">{e.location}</span></div>
                    </div>
                    <Badge tone={t.tone}>{t.label}</Badge>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function dot(type) { return { mail: '#64FFDA', calendar: '#5BA8FF', task: '#F0B429', security: '#9D8DF1', system: '#8B9BB8' }[type] }
