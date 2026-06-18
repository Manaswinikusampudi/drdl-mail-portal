import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Menu, Search, Bell, CalendarDays, Users, Settings, Sun, Moon,
  ChevronDown, HardDrive, LogOut, User, ShieldCheck, PenLine,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import Avatar from './ui/Avatar'
import { cx } from '../utils/format'

export default function TopNav({ onMenu, onCompose }) {
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const h = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b hairline bg-navy/70 px-4 backdrop-blur-xl sm:px-6">
      <button onClick={onMenu} className="rounded-lg p-2 text-muted hover:bg-aqua/10 hover:text-aqua lg:hidden">
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <form
        onSubmit={(e) => { e.preventDefault(); const q = e.target.q.value.trim(); if (q) navigate(`/inbox?q=${encodeURIComponent(q)}`) }}
        className="relative hidden max-w-xl flex-1 items-center sm:flex"
      >
        <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
        <input
          name="q"
          placeholder="Search mail, contacts, news, events…"
          className="w-full rounded-xl border hairline bg-panel/50 py-2.5 pl-10 pr-12 text-sm outline-none transition placeholder:text-muted/70 focus:border-aqua/50 focus:ring-2 focus:ring-aqua/15"
        />
        <kbd className="absolute right-3 hidden rounded border hairline px-1.5 py-0.5 font-mono text-[10px] text-muted md:block">/</kbd>
      </form>

      {/* Live secure-status ribbon (signature) */}
      <StatusRibbon />

      <div className="ml-auto flex items-center gap-1">
        <button onClick={onCompose} className="rounded-lg p-2 text-muted hover:bg-aqua/10 hover:text-aqua sm:hidden" title="Compose"><PenLine className="h-5 w-5" /></button>
        <IconLink to="/notifications" title="Notifications" dot><Bell className="h-5 w-5" /></IconLink>
        <IconLink to="/calendar" title="Calendar" className="hidden sm:inline-flex"><CalendarDays className="h-5 w-5" /></IconLink>
        <IconLink to="/contacts" title="Contacts" className="hidden sm:inline-flex"><Users className="h-5 w-5" /></IconLink>
        <IconLink to="/settings" title="Settings" className="hidden sm:inline-flex"><Settings className="h-5 w-5" /></IconLink>

        <button onClick={toggle} title="Toggle theme" className="rounded-lg p-2 text-muted hover:bg-aqua/10 hover:text-aqua">
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <Link to="/settings" title="Storage" className="ml-1 hidden items-center gap-2 rounded-lg border hairline px-2.5 py-1.5 hover:border-aqua/40 lg:flex">
          <HardDrive className="h-4 w-4 text-aqua" />
          <span className="data text-[11px] text-muted">4.2/20<span className="ml-0.5">GB</span></span>
        </Link>

        {/* Profile */}
        <div ref={menuRef} className="relative ml-1">
          <button onClick={() => setMenuOpen((v) => !v)} className="flex items-center gap-2 rounded-xl p-1 pr-2 transition hover:bg-white/5">
            <Avatar name={user?.name} size={32} />
            <ChevronDown className="hidden h-4 w-4 text-muted sm:block" />
          </button>
          {menuOpen && (
            <div className="glass absolute right-0 mt-2 w-64 overflow-hidden rounded-xl shadow-panel">
              <div className="flex items-center gap-3 border-b hairline px-4 py-3">
                <Avatar name={user?.name} size={40} />
                <div className="min-w-0">
                  <div className="truncate text-sm font-600">{user?.name}</div>
                  <div className="truncate font-mono text-[11px] text-muted">{user?.email}</div>
                </div>
              </div>
              <div className="px-4 py-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-aqua ring-1 ring-aqua/30">
                  <ShieldCheck className="h-3 w-3" /> {user?.clearance} clearance
                </span>
              </div>
              <div className="py-1">
                <MenuItem to="/profile" icon={User} label="Profile" onClick={() => setMenuOpen(false)} />
                <MenuItem to="/settings" icon={Settings} label="Settings" onClick={() => setMenuOpen(false)} />
                <button onClick={() => { logout(); navigate('/login') }} className="flex w-full items-center gap-3 px-4 py-2 text-sm text-muted transition hover:bg-amber/10 hover:text-amber">
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function StatusRibbon() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t) }, [])
  const clock = time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  return (
    <div className="ml-2 hidden items-center gap-2 rounded-full border hairline bg-panel/40 px-3 py-1.5 xl:flex">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-aqua" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
      </span>
      <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">Secure intranet</span>
      <span className="text-muted/40">·</span>
      <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">Node DRDL-HYD</span>
      <span className="text-muted/40">·</span>
      <span className="data text-[11px] text-aqua">{clock}</span>
    </div>
  )
}

function IconLink({ to, title, children, dot, className }) {
  return (
    <Link to={to} title={title} className={cx('relative rounded-lg p-2 text-muted transition hover:bg-aqua/10 hover:text-aqua', className)}>
      {children}
      {dot && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber ring-2 ring-navy" />}
    </Link>
  )
}

function MenuItem({ to, icon: Icon, label, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-3 px-4 py-2 text-sm text-muted transition hover:bg-aqua/10 hover:text-aqua">
      <Icon className="h-4 w-4" /> {label}
    </Link>
  )
}
