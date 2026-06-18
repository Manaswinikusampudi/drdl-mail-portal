import { useState } from 'react'
import { User, KeyRound, Palette, Bell, Camera, Check, Monitor, Moon, Sun, Smartphone, Laptop } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import Toggle from '../components/ui/Toggle'
import { Field, Input, Select } from '../components/ui/Input'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { cx } from '../utils/format'

const TABS = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'security', label: 'Security', icon: KeyRound },
  { key: 'appearance', label: 'Appearance', icon: Palette },
  { key: 'notifications', label: 'Notifications', icon: Bell },
]
const sessions = [
  { device: 'Chrome · Windows', ip: '10.12.4.21', last: 'Active now', icon: Laptop, current: true },
  { device: 'Edge · Windows', ip: '10.12.4.21', last: 'Yesterday 17:40', icon: Monitor },
  { device: 'DRDL Mail · Android', ip: '10.12.9.8', last: '2 days ago', icon: Smartphone },
]

export default function Settings() {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const [tab, setTab] = useState('profile')
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [twoFA, setTwoFA] = useState(true)
  const [density, setDensity] = useState('comfortable')
  const [saved, setSaved] = useState(false)
  const [notif, setNotif] = useState({ newMail: true, mentions: true, calendar: true, security: true, maintenance: false, digest: true })

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 1500) }
  const setN = (k) => (v) => setNotif((n) => ({ ...n, [k]: v }))

  return (
    <div className="animate-fadeup space-y-5">
      <SectionHeader eyebrow="Account" title="Settings" />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-0.5">
          {TABS.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)} className={cx('flex shrink-0 items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm transition', tab === t.key ? 'bg-aqua/10 text-aqua' : 'text-muted hover:bg-white/5 hover:text-white')}>
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </nav>

        <div className="min-w-0">
          {tab === 'profile' && (
            <Card className="p-5 sm:p-6">
              <h3 className="font-display text-base font-600">Profile</h3>
              <p className="mt-1 text-sm text-muted">Update how you appear across the portal.</p>
              <div className="mt-5 flex items-center gap-4">
                <Avatar name={name} size={64} />
                <Button variant="outline" size="sm"><Camera className="h-4 w-4" /> Change photo</Button>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Full name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
                <Field label="Phone"><Input value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
                <Field label="Mail ID"><Input value={user?.email} readOnly className="cursor-not-allowed opacity-70" /></Field>
                <Field label="Department"><Input value={user?.dept} readOnly className="cursor-not-allowed opacity-70" /></Field>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t hairline pt-5">
                <Button variant="primary" onClick={save}>{saved ? <><Check className="h-4 w-4" /> Saved</> : 'Save changes'}</Button>
                <span className="text-xs text-muted">Mail ID and department are set by the administrator.</span>
              </div>
            </Card>
          )}

          {tab === 'security' && (
            <div className="space-y-5">
              <Card className="p-5 sm:p-6">
                <h3 className="font-display text-base font-600">Change password</h3>
                <div className="mt-4 grid gap-4 sm:max-w-md">
                  <Field label="Current password"><Input type="password" placeholder="••••••••" /></Field>
                  <Field label="New password"><Input type="password" placeholder="••••••••" /></Field>
                  <Field label="Confirm new password"><Input type="password" placeholder="••••••••" /></Field>
                </div>
                <div className="mt-5 border-t hairline pt-5"><Button variant="primary" onClick={save}>{saved ? 'Updated' : 'Update password'}</Button></div>
              </Card>
              <Card className="flex items-center justify-between p-5 sm:p-6">
                <div><h3 className="font-display text-base font-600">Two-factor authentication</h3><p className="mt-1 text-sm text-muted">Require a one-time code from your authenticator at sign-in.</p></div>
                <Toggle checked={twoFA} onChange={setTwoFA} label="2FA" />
              </Card>
              <Card className="p-5 sm:p-6">
                <h3 className="font-display text-base font-600">Active sessions</h3>
                <div className="mt-4 divide-y divide-slateline/60">
                  {sessions.map((s, i) => (
                    <div key={i} className="flex items-center gap-3 py-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-aqua"><s.icon className="h-[18px] w-[18px]" /></span>
                      <div className="min-w-0 flex-1"><div className="text-sm font-600">{s.device} {s.current && <span className="ml-1 font-mono text-[10px] text-aqua">THIS DEVICE</span>}</div><div className="data text-[11px] text-muted">{s.ip} · {s.last}</div></div>
                      {!s.current && <button className="text-xs text-amber hover:underline">Revoke</button>}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {tab === 'appearance' && (
            <Card className="p-5 sm:p-6">
              <h3 className="font-display text-base font-600">Appearance</h3>
              <p className="mt-1 text-sm text-muted">Choose how DRDL Mail looks on this device.</p>
              <div className="mt-5 grid max-w-md grid-cols-2 gap-3">
                {[{ k: 'dark', label: 'Dark', icon: Moon, bg: '#0A192F' }, { k: 'light', label: 'Light', icon: Sun, bg: '#F5F7FA' }].map((o) => (
                  <button key={o.k} onClick={() => setTheme(o.k)} className={cx('rounded-xl border p-4 text-left transition', theme === o.k ? 'border-aqua ring-2 ring-aqua/30' : 'hairline hover:border-aqua/40')}>
                    <div className="mb-3 h-16 rounded-lg ring-1 ring-white/10" style={{ background: o.bg }}><div className="m-2 h-2 w-10 rounded-full" style={{ background: '#64FFDA' }} /></div>
                    <div className="flex items-center gap-2 text-sm font-600"><o.icon className="h-4 w-4 text-aqua" /> {o.label}{theme === o.k && <Check className="ml-auto h-4 w-4 text-aqua" />}</div>
                  </button>
                ))}
              </div>
              <div className="mt-5 max-w-xs"><Field label="Density"><Select value={density} onChange={(e) => setDensity(e.target.value)}><option value="comfortable">Comfortable</option><option value="compact">Compact</option></Select></Field></div>
            </Card>
          )}

          {tab === 'notifications' && (
            <div className="space-y-5">
              <Card className="p-5 sm:p-6">
                <h3 className="font-display text-base font-600">Email notifications</h3>
                <div className="mt-2 divide-y divide-slateline/60">
                  <Row label="New mail" hint="Notify me when a message arrives" checked={notif.newMail} onChange={setN('newMail')} />
                  <Row label="Mentions & replies" hint="When someone replies or mentions me" checked={notif.mentions} onChange={setN('mentions')} />
                  <Row label="Calendar invites" hint="Meeting and hearing invitations" checked={notif.calendar} onChange={setN('calendar')} />
                  <Row label="Daily digest" hint="A 0900h summary of activity" checked={notif.digest} onChange={setN('digest')} />
                </div>
              </Card>
              <Card className="p-5 sm:p-6">
                <h3 className="font-display text-base font-600">System notifications</h3>
                <div className="mt-2 divide-y divide-slateline/60">
                  <Row label="Security alerts" hint="Sign-in and credential events" checked={notif.security} onChange={setN('security')} />
                  <Row label="Maintenance notices" hint="Planned downtime and relay maintenance" checked={notif.maintenance} onChange={setN('maintenance')} />
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Row({ label, hint, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div><div className="text-sm font-600">{label}</div><div className="text-xs text-muted">{hint}</div></div>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  )
}
