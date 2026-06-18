import { Send, Inbox, Users, HardDrive } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import { BarChart, DonutChart, Sparkline } from '../components/ui/Charts'
import { messages } from '../data/mailData'
import { users } from '../data/users'

const sentMonthly = [
  { label: 'Jan', value: 34 }, { label: 'Feb', value: 41 }, { label: 'Mar', value: 38 },
  { label: 'Apr', value: 52 }, { label: 'May', value: 47 }, { label: 'Jun', value: 58 },
]
const recvMonthly = [
  { label: 'Jan', value: 88 }, { label: 'Feb', value: 94 }, { label: 'Mar', value: 102 },
  { label: 'Apr', value: 119 }, { label: 'May', value: 110 }, { label: 'Jun', value: 131 },
]
const storage = [
  { label: 'Mail', value: 21, color: '#64FFDA' },
  { label: 'Attachments', value: 14, color: '#5BA8FF' },
  { label: 'Drafts', value: 3, color: '#9D8DF1' },
  { label: 'Other', value: 4, color: '#F0B429' },
]

export default function Reports() {
  const sent = messages.filter((m) => m.folder === 'sent').length
  const received = messages.filter((m) => m.folder === 'inbox').length

  const topSenders = Object.entries(
    messages.filter((m) => m.folder === 'inbox').reduce((acc, m) => { acc[m.from.name] = (acc[m.from.name] || 0) + 1; return acc }, {}),
  ).sort((a, b) => b[1] - a[1]).slice(0, 5)

  return (
    <div className="animate-fadeup space-y-6">
      <SectionHeader eyebrow="Analytics" title="Reports" right={<span className="font-mono text-[11px] text-muted">Reporting period · H1</span>} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Send} label="Mails sent" value="270" tone="aqua" delta="+18%" />
        <StatCard icon={Inbox} label="Mails received" value="644" tone="sky" delta="+9%" />
        <StatCard icon={Users} label="Active users" value={users.filter((u) => u.status === 'active').length} tone="violet" />
        <StatCard icon={HardDrive} label="Storage used" value="4.2 GB" tone="amber" delta="of 20 GB" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center gap-4">
            <h3 className="font-display text-base font-600">Sent vs received</h3>
            <div className="ml-auto flex items-center gap-4 font-mono text-[11px] text-muted">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-aqua" /> Sent</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sky" /> Received</span>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div><div className="mb-2 font-mono text-[11px] text-muted">Sent</div><BarChart data={sentMonthly} tone="#64FFDA" height={150} /></div>
            <div><div className="mb-2 font-mono text-[11px] text-muted">Received</div><BarChart data={recvMonthly} tone="#5BA8FF" height={150} /></div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 font-display text-base font-600">Storage utilisation</h3>
          <div className="flex flex-col items-center gap-4">
            <DonutChart segments={storage} center={<div><div className="font-display text-xl font-700">4.2<span className="text-sm">GB</span></div><div className="font-mono text-[10px] text-muted">USED</div></div>} />
            <div className="grid w-full grid-cols-2 gap-2">
              {storage.map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} /><span className="flex-1 text-muted">{s.label}</span><span className="data">{(s.value / 10).toFixed(1)}</span></div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="border-b hairline pb-3"><h3 className="font-display text-base font-600">Top senders · inbox</h3></div>
          <div className="divide-y divide-slateline/60">
            {topSenders.map(([name, count]) => (
              <div key={name} className="flex items-center gap-3 py-2.5">
                <span className="flex-1 text-sm">{name}</span>
                <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/8"><div className="h-full rounded-full bg-aqua" style={{ width: `${(count / topSenders[0][1]) * 100}%` }} /></div>
                <span className="data w-6 text-right text-muted">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-display text-base font-600">Daily engagement</h3>
          <div className="mt-4 space-y-4">
            {[['Mails / day', [12, 18, 9, 22, 16, 24, 19], '#64FFDA'], ['Logins / day', [40, 44, 39, 52, 47, 58, 55], '#5BA8FF'], ['Avg response (min)', [22, 18, 25, 14, 16, 12, 15], '#9D8DF1']].map(([label, pts, tone]) => (
              <div key={label}>
                <div className="mb-1 flex items-center justify-between"><span className="text-sm text-muted">{label}</span><span className="data text-sm">{pts[pts.length - 1]}</span></div>
                <Sparkline points={pts} tone={tone} width={240} height={32} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
