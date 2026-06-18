import { Link, useNavigate } from 'react-router-dom'
import {
  Radio, Newspaper, Gavel, FileText, CalendarDays, CloudSun, Droplets, Wind,
  Mail, MailOpen, Bookmark, Users, Video, PenLine, CheckSquare, ChevronRight,
  MapPin, Clock,
} from 'lucide-react'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { useShell } from '../context/ShellContext'
import { messages } from '../data/mailData'
import { users } from '../data/users'
import { events, eventTypes } from '../data/events'
import { breaking, ticker, news, announcements, circulars, projects, hearings } from '../data/news'

const today = new Date()
const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

export default function Home() {
  const { openCompose } = useShell()
  const navigate = useNavigate()

  const total = messages.length
  const unread = messages.filter((m) => m.folder === 'inbox' && !m.read).length
  const important = messages.filter((m) => m.important).length
  const upcoming = events
    .filter((e) => e.date >= todayIso)
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))
  const meetingCount = events.filter((e) => e.type === 'meeting' || e.type === 'conference').length
  const activeUsers = users.filter((u) => u.status === 'active').length

  const quick = [
    { icon: PenLine, label: 'Compose', onClick: () => openCompose({}) },
    { icon: CalendarDays, label: 'New event', onClick: () => navigate('/calendar') },
    { icon: Users, label: 'Add contact', onClick: () => navigate('/contacts') },
    { icon: CheckSquare, label: 'New task', onClick: () => navigate('/tasks') },
    { icon: Video, label: 'Start meeting', onClick: () => navigate('/meetings') },
  ]

  return (
    <div className="animate-fadeup space-y-6">
      {/* Hero command banner */}
      <Card className="relative overflow-hidden p-0">
        <div className="absolute inset-0 bg-[radial-gradient(600px_220px_at_85%_-20%,rgba(100,255,218,0.16),transparent_60%)]" />
        <div className="relative px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-amber ring-1 ring-amber/30">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-amber" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" /></span>
              Breaking
            </span>
            <span className="eyebrow">DRDL Vaartha · Live feed</span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-2xl font-700 leading-tight tracking-tight sm:text-[28px]">{breaking}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
            <span className="flex items-center gap-1.5"><Radio className="h-3.5 w-3.5 text-aqua" /> Internal newswire</span>
            <span>·</span>
            <span>{today.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
        {/* Ticker */}
        <div className="relative flex items-center gap-3 border-t hairline bg-navy/40 px-4 py-2">
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-aqua">Wire</span>
          <div className="group relative flex-1 overflow-hidden">
            <div className="flex w-max animate-ticker gap-10 group-hover:[animation-play-state:paused]">
              {[...ticker, ...ticker].map((t, i) => (
                <span key={i} className="flex items-center gap-2 whitespace-nowrap font-mono text-[12px] text-muted">
                  <span className="h-1 w-1 rounded-full bg-aqua" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Stat console */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon={Mail} label="Total mails" value={total} tone="aqua" delta="all folders" />
        <StatCard icon={MailOpen} label="Unread" value={unread} tone="sky" delta="inbox" />
        <StatCard icon={Bookmark} label="Important" value={important} tone="amber" />
        <StatCard icon={CalendarDays} label="Upcoming meetings" value={meetingCount} tone="violet" />
        <StatCard icon={Users} label="Active users" value={activeUsers} tone="aqua" delta={`${users.length} total`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          <section>
            <Header icon={Newspaper} title="Defence & organisation news" to="/home" />
            <div className="grid gap-4 sm:grid-cols-2">
              {news.map((n) => (
                <Card key={n.id} className="group p-5 transition hover:border-aqua/30">
                  <div className="flex items-center justify-between">
                    <Badge tone={n.tone}>{n.category}</Badge>
                    <span className="data text-[11px] text-muted">{n.time}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[15px] font-600 leading-snug transition group-hover:text-aqua">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{n.summary}</p>
                  <div className="mt-3 font-mono text-[11px] text-muted">{n.source}</div>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <Header icon={FileText} title="Project updates" to="/reports" />
            <Card className="divide-y divide-slateline/60">
              {projects.map((p) => (
                <div key={p.code} className="flex items-center gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-muted">{p.code}</span>
                      <Badge tone={p.tone}>{p.status}</Badge>
                    </div>
                    <div className="mt-1 truncate text-sm font-600">{p.name}</div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                      <div className="h-full rounded-full" style={{ width: `${p.progress}%`, background: 'linear-gradient(90deg,#0BC5A0,#64FFDA)' }} />
                    </div>
                  </div>
                  <div className="data w-12 text-right text-sm font-600 text-aqua">{p.progress}%</div>
                </div>
              ))}
            </Card>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <section>
            <Header icon={CalendarDays} title="Upcoming meetings" to="/calendar" />
            <Card className="divide-y divide-slateline/60">
              {upcoming.slice(0, 4).map((e) => {
                const t = eventTypes[e.type]
                return (
                  <div key={e.id} className="flex items-center gap-3 p-3.5">
                    <span className="h-9 w-1 rounded-full" style={{ background: t.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-600">{e.title}</div>
                      <div className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-muted">
                        <Clock className="h-3 w-3" />{e.start}
                        <MapPin className="h-3 w-3" /><span className="truncate">{e.location}</span>
                      </div>
                    </div>
                    <Badge tone={t.tone}>{t.label}</Badge>
                  </div>
                )
              })}
            </Card>
          </section>

          <section>
            <Header icon={Gavel} title="Upcoming hearings" />
            <Card className="divide-y divide-slateline/60">
              {hearings.map((h, i) => (
                <div key={i} className="p-3.5">
                  <div className="text-sm font-600">{h.case}</div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>{h.forum}</span><span className="text-amber">{h.date}</span>
                  </div>
                </div>
              ))}
            </Card>
          </section>

          <section>
            <Header icon={FileText} title="Recent circulars" />
            <Card className="divide-y divide-slateline/60">
              {circulars.map((c, i) => (
                <div key={i} className="flex items-center gap-3 p-3.5">
                  <FileText className="h-4 w-4 shrink-0 text-aqua" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm">{c.title}</div>
                    <div className="font-mono text-[10.5px] text-muted">{c.no}</div>
                  </div>
                  <span className="data text-[11px] text-muted">{c.date}</span>
                </div>
              ))}
            </Card>
          </section>

          {/* Weather + announcements + quick actions */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="eyebrow">Hyderabad · Kanchanbagh</div>
                <div className="mt-1 font-display text-3xl font-700">31°C</div>
                <div className="text-sm text-muted">Partly cloudy</div>
              </div>
              <CloudSun className="h-12 w-12 text-amber" />
            </div>
            <div className="mt-4 flex gap-4 border-t hairline pt-3 font-mono text-[11px] text-muted">
              <span className="flex items-center gap-1.5"><Droplets className="h-3.5 w-3.5 text-sky" /> 58%</span>
              <span className="flex items-center gap-1.5"><Wind className="h-3.5 w-3.5 text-aqua" /> 12 km/h</span>
            </div>
          </Card>

          <section>
            <Header icon={Radio} title="Announcements" />
            <Card className="divide-y divide-slateline/60">
              {announcements.map((a, i) => (
                <div key={i} className="p-3.5">
                  <div className="text-sm">{a.title}</div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>{a.by}</span><span>{a.date}</span>
                  </div>
                </div>
              ))}
            </Card>
          </section>

          <Card className="p-4">
            <div className="eyebrow mb-3">Quick actions</div>
            <div className="grid grid-cols-2 gap-2">
              {quick.map((q) => (
                <button key={q.label} onClick={q.onClick} className="flex items-center gap-2.5 rounded-xl border hairline px-3 py-2.5 text-sm transition hover:border-aqua/40 hover:bg-aqua/5 hover:text-aqua">
                  <q.icon className="h-4 w-4 text-aqua" /> {q.label}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Header({ icon: Icon, title, to }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon className="h-[18px] w-[18px] text-aqua" />
        <h2 className="font-display text-base font-700 tracking-tight">{title}</h2>
      </div>
      {to && <Link to={to} className="flex items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:text-aqua">View all <ChevronRight className="h-3.5 w-3.5" /></Link>}
    </div>
  )
}
