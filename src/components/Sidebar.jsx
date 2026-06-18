import { NavLink, Link } from 'react-router-dom'
import {
  Newspaper, Inbox, Star, Bookmark, Send, Pencil, CalendarClock, AlarmClock,
  Files, Paperclip, ShieldAlert, Trash2, Folder, FolderPlus, CalendarDays,
  Users, Video, ListChecks, BarChart3, ShieldCheck, Settings, ChevronLeft,
  ChevronRight, PenLine, X,
} from 'lucide-react'
import { cx } from '../utils/format'
import { messages, labels } from '../data/mailData'
import StorageCard from './StorageCard'

const inboxUnread = messages.filter((m) => m.folder === 'inbox' && !m.read).length
const draftCount = messages.filter((m) => m.folder === 'drafts').length
const spamCount = messages.filter((m) => m.folder === 'spam').length

const primary = [
  { to: '/home', icon: Newspaper, label: 'Vaartha' },
  { to: '/inbox', icon: Inbox, label: 'Inbox', badge: inboxUnread, tone: 'aqua' },
  { to: '/starred', icon: Star, label: 'Starred' },
  { to: '/important', icon: Bookmark, label: 'Important' },
  { to: '/sent', icon: Send, label: 'Sent' },
  { to: '/drafts', icon: Pencil, label: 'Drafts', badge: draftCount, tone: 'muted' },
  { to: '/scheduled', icon: CalendarClock, label: 'Scheduled' },
  { to: '/snoozed', icon: AlarmClock, label: 'Snoozed' },
]
const storageGroup = [
  { to: '/documents', icon: Files, label: 'All documents' },
  { to: '/attachments', icon: Paperclip, label: 'Attachments' },
  { to: '/spam', icon: ShieldAlert, label: 'Spam', badge: spamCount, tone: 'amber' },
  { to: '/trash', icon: Trash2, label: 'Trash' },
]
const workspace = [
  { to: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { to: '/contacts', icon: Users, label: 'Contacts' },
  { to: '/meetings', icon: Video, label: 'Video meetings' },
  { to: '/tasks', icon: ListChecks, label: 'Tasks' },
  { to: '/reports', icon: BarChart3, label: 'Reports' },
]
const admin = [
  { to: '/admin', icon: ShieldCheck, label: 'Admin panel' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen, onCompose }) {
  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-navy/70 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside
        className={cx(
          'fixed inset-y-0 left-0 z-40 flex w-[266px] flex-col border-r hairline bg-panel/80 backdrop-blur-xl transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed ? 'lg:w-[76px]' : 'lg:w-[266px]',
        )}
      >
        {/* Brand */}
        <div className="flex h-16 shrink-0 items-center gap-3 border-b hairline px-4">
          <Link to="/home" className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-aqua/12 ring-1 ring-aqua/40">
              <ShieldCheck className="h-5 w-5 text-aqua" />
            </span>
            <span className={cx('min-w-0 leading-tight', collapsed && 'lg:hidden')}>
              <span className="block truncate font-display text-[15px] font-700 tracking-tight">DRDL Mail</span>
              <span className="block truncate font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">Intranet Portal</span>
            </span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="ml-auto rounded-lg p-1.5 text-muted hover:bg-aqua/10 hover:text-aqua lg:hidden">
            <X className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="ml-auto hidden rounded-lg p-1.5 text-muted hover:bg-aqua/10 hover:text-aqua lg:inline-flex"
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Compose */}
        <div className="px-3 pt-3">
          <button
            onClick={() => { onCompose(); setMobileOpen(false) }}
            className={cx(
              'flex w-full items-center gap-2.5 rounded-xl bg-aqua px-4 py-2.5 font-semibold text-navy shadow-glow transition hover:brightness-110',
              collapsed && 'lg:justify-center lg:px-0',
            )}
          >
            <PenLine className="h-[18px] w-[18px]" />
            <span className={cx('text-sm', collapsed && 'lg:hidden')}>Compose</span>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          <Group items={primary} collapsed={collapsed} onNavigate={() => setMobileOpen(false)} />
          <Group label="Storage" items={storageGroup} collapsed={collapsed} onNavigate={() => setMobileOpen(false)} />

          <div>
            <div className={cx('mb-1.5 flex items-center justify-between px-3', collapsed && 'lg:hidden')}>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Folders</span>
              <button className="rounded p-0.5 text-muted hover:text-aqua" title="New folder"><FolderPlus className="h-3.5 w-3.5" /></button>
            </div>
            <div className="space-y-0.5">
              {labels.map((l) => (
                <Item key={l} to={`/folder/${l}`} icon={Folder} label={l} collapsed={collapsed} onNavigate={() => setMobileOpen(false)} />
              ))}
            </div>
          </div>

          <Group label="Workspace" items={workspace} collapsed={collapsed} onNavigate={() => setMobileOpen(false)} />
          <Group label="Administration" items={admin} collapsed={collapsed} onNavigate={() => setMobileOpen(false)} />
        </nav>

        <div className="shrink-0 border-t hairline">
          <StorageCard collapsed={collapsed} />
        </div>
      </aside>
    </>
  )
}

function Group({ label, items, collapsed, onNavigate }) {
  return (
    <div>
      {label && <div className={cx('mb-1.5 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted', collapsed && 'lg:hidden')}>{label}</div>}
      <div className="space-y-0.5">
        {items.map((it) => <Item key={it.to} {...it} collapsed={collapsed} onNavigate={onNavigate} />)}
      </div>
    </div>
  )
}

function Item({ to, icon: Icon, label, badge, tone = 'muted', collapsed, onNavigate }) {
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cx(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition',
          collapsed && 'lg:justify-center lg:gap-0 lg:px-0',
          isActive ? 'bg-aqua/10 text-aqua' : 'text-muted hover:bg-white/5 hover:text-white',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r bg-aqua" />}
          <Icon className="h-[18px] w-[18px] shrink-0" />
          <span className={cx('flex-1 truncate', collapsed && 'lg:hidden')}>{label}</span>
          {badge > 0 && (
            <span className={cx('data rounded-full px-1.5 text-[10.5px]', collapsed && 'lg:hidden', tone === 'aqua' ? 'bg-aqua/15 text-aqua' : tone === 'amber' ? 'bg-amber/15 text-amber' : 'bg-white/8 text-muted')}>
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  )
}
