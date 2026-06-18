import { Link } from 'react-router-dom'
import { Mail, Phone, Building2, Fingerprint, ShieldCheck, Pencil, Send, Inbox, ListChecks, CalendarDays } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import { useAuth } from '../context/AuthContext'
import { initialNotifications } from '../data/notifications'
import { timeAgo } from '../utils/format'

export default function Profile() {
  const { user } = useAuth()
  const stats = [
    { icon: Send, label: 'Sent', value: 270 },
    { icon: Inbox, label: 'Received', value: 644 },
    { icon: ListChecks, label: 'Open tasks', value: 5 },
    { icon: CalendarDays, label: 'Meetings', value: 12 },
  ]
  return (
    <div className="animate-fadeup space-y-6">
      <SectionHeader eyebrow="Account" title="Profile" right={<Button as={Link} to="/settings" variant="outline"><Pencil className="h-4 w-4" /> Edit profile</Button>} />

      <Card className="overflow-hidden">
        <div className="h-24 bg-[radial-gradient(500px_160px_at_30%_-40%,rgba(100,255,218,0.22),transparent_60%)]" />
        <div className="-mt-12 px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar name={user?.name} size={88} className="ring-4 ring-panel" />
            <div className="flex-1">
              <h2 className="font-display text-xl font-700 tracking-tight">{user?.name}</h2>
              <div className="text-sm text-muted">{user?.role} · {user?.dept}</div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-aqua/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-aqua ring-1 ring-aqua/30"><ShieldCheck className="h-3.5 w-3.5" /> {user?.clearance} clearance</span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Info icon={Fingerprint} label="Employee ID" value={user?.empId} mono />
            <Info icon={Mail} label="Mail ID" value={user?.email} />
            <Info icon={Building2} label="Department" value={user?.dept} />
            <Info icon={Phone} label="Phone" value={user?.phone} mono />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <s.icon className="h-5 w-5 text-aqua" />
            <div className="mt-2 font-display text-2xl font-700 tabular-nums">{s.value}</div>
            <div className="text-xs text-muted">{s.label}</div>
          </Card>
        ))}
      </div>

      <Card className="p-0">
        <div className="border-b hairline px-5 py-3.5"><h3 className="font-display text-base font-600">Recent activity</h3></div>
        <div className="divide-y divide-slateline/60">
          {initialNotifications.map((n) => (
            <div key={n.id} className="flex items-center gap-3 px-5 py-3">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: { mail: '#64FFDA', calendar: '#5BA8FF', task: '#F0B429', security: '#9D8DF1', system: '#8B9BB8' }[n.type] }} />
              <div className="min-w-0 flex-1"><div className="truncate text-sm">{n.title}</div><div className="truncate text-xs text-muted">{n.body}</div></div>
              <span className="data shrink-0 text-[11px] text-muted">{timeAgo(n.time)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Info({ icon: Icon, label, value, mono }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border hairline bg-navy/30 px-4 py-3">
      <Icon className="h-4 w-4 shrink-0 text-aqua" />
      <div className="min-w-0"><div className="font-mono text-[10px] uppercase tracking-wider text-muted">{label}</div><div className={`truncate text-sm ${mono ? 'data' : ''}`}>{value}</div></div>
    </div>
  )
}
