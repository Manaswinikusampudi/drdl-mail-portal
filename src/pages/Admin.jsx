import { useState } from 'react'
import {
  Users as UsersIcon, Building2, BarChart3, ScrollText, Plus, Pencil, Trash2,
  Mail, Inbox, HardDrive, ShieldAlert, ShieldCheck,
} from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import Avatar from '../components/ui/Avatar'
import StatCard from '../components/ui/StatCard'
import { Field, Input, Select } from '../components/ui/Input'
import { BarChart, DonutChart } from '../components/ui/Charts'
import { users as seedUsers, departments as seedDepts } from '../data/users'
import { messages } from '../data/mailData'
import { cx } from '../utils/format'

const TABS = [
  { key: 'users', label: 'User management', icon: UsersIcon },
  { key: 'depts', label: 'Departments', icon: Building2 },
  { key: 'analytics', label: 'Mail analytics', icon: BarChart3 },
  { key: 'audit', label: 'Audit logs', icon: ScrollText },
]

const audit = [
  { user: 'aarav.mehta', activity: 'Signed in', ts: 'Today 09:02', ip: '10.12.4.21' },
  { user: 'priya.rao', activity: 'Sent mail to vikram.iyer', ts: 'Today 08:51', ip: '10.12.4.55' },
  { user: 'sandeep.verma', activity: 'Updated mail relay configuration', ts: 'Today 02:14', ip: '10.12.0.9' },
  { user: 'meera.joshi', activity: 'Downloaded Comparative_Statement_0442.pdf', ts: 'Yesterday 17:40', ip: '10.12.6.10' },
  { user: 'system', activity: 'Provisioned account rohan.desai', ts: 'Yesterday 11:22', ip: '10.12.0.2' },
  { user: 'sneha.kulkarni', activity: 'Failed sign-in — incorrect password', ts: 'Yesterday 09:15', ip: '10.12.4.33', flag: true },
  { user: 'r.khanna', activity: 'Exported trials calendar', ts: '2d ago 14:08', ip: '10.12.8.4' },
]

const volume = [
  { label: 'Mon', value: 120 }, { label: 'Tue', value: 168 }, { label: 'Wed', value: 99 },
  { label: 'Thu', value: 210 }, { label: 'Fri', value: 176 }, { label: 'Sat', value: 42 }, { label: 'Sun', value: 70 },
]
const storage = [
  { label: 'Mail', value: 21, color: '#64FFDA' }, { label: 'Attach', value: 14, color: '#5BA8FF' },
  { label: 'Logs', value: 6, color: '#9D8DF1' }, { label: 'Other', value: 4, color: '#F0B429' },
]

export default function Admin() {
  const [tab, setTab] = useState('users')
  const [users, setUsers] = useState(seedUsers)
  const [depts, setDepts] = useState(seedDepts)
  const [userModal, setUserModal] = useState(null)
  const [deptModal, setDeptModal] = useState(null)

  return (
    <div className="animate-fadeup space-y-5">
      <SectionHeader eyebrow="Administration" title="Admin panel" right={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/10 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-aqua ring-1 ring-aqua/30"><ShieldCheck className="h-3.5 w-3.5" /> Administrator</span>
      } />

      <div className="flex gap-1 overflow-x-auto border-b hairline">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={cx('flex shrink-0 items-center gap-2 border-b-2 px-4 py-2.5 text-sm transition', tab === t.key ? 'border-aqua text-aqua' : 'border-transparent text-muted hover:text-white')}>
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'users' && (
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
            <h3 className="font-display text-base font-600">{users.length} users</h3>
            <Button variant="primary" size="sm" onClick={() => setUserModal({ mode: 'add', draft: { name: '', username: '', dept: depts[1].name, role: 'Scientist (D)' } })}><Plus className="h-4 w-4" /> Create user</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b hairline font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  <th className="px-5 py-2.5 text-left font-medium">Employee</th>
                  <th className="px-3 py-2.5 text-left font-medium">Mail ID</th>
                  <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Department</th>
                  <th className="hidden px-3 py-2.5 text-left font-medium lg:table-cell">Status</th>
                  <th className="px-3 py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slateline/60">
                {users.map((u) => (
                  <tr key={u.empId} className="transition hover:bg-white/[0.02]">
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={u.name} size={32} />
                        <div><div className="font-600">{u.name}</div><div className="data text-[11px] text-muted">{u.empId} · {u.role}</div></div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5"><span className="data text-[12px] text-muted">{u.email}</span></td>
                    <td className="hidden px-3 py-2.5 text-muted md:table-cell">{u.dept}</td>
                    <td className="hidden px-3 py-2.5 lg:table-cell"><Badge tone={u.status === 'active' ? 'aqua' : 'muted'}>{u.status}</Badge></td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setUserModal({ mode: 'edit', draft: { ...u, username: u.email.split('@')[0], _key: u.empId } })} className="rounded-lg p-1.5 text-muted hover:bg-aqua/10 hover:text-aqua"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => setUsers((l) => l.filter((x) => x.empId !== u.empId))} className="rounded-lg p-1.5 text-muted hover:bg-amber/10 hover:text-amber"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'depts' && (
        <div>
          <div className="mb-4 flex justify-end"><Button variant="primary" size="sm" onClick={() => setDeptModal({ name: '', head: '' })}><Plus className="h-4 w-4" /> Add department</Button></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {depts.map((d) => (
              <Card key={d.name} className="group p-5 transition hover:border-aqua/30">
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-aqua/10 text-aqua"><Building2 className="h-5 w-5" /></span>
                  <button onClick={() => setDepts((l) => l.filter((x) => x.name !== d.name))} className="text-muted opacity-0 transition hover:text-amber group-hover:opacity-100"><Trash2 className="h-4 w-4" /></button>
                </div>
                <h3 className="mt-3 font-display text-[15px] font-600">{d.name}</h3>
                <div className="mt-1 text-xs text-muted">Head · {d.head}</div>
                <div className="mt-3 flex items-center justify-between border-t hairline pt-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Members</span>
                  <span className="data text-sm font-600 text-aqua">{d.members}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard icon={Mail} label="Mails sent (24h)" value="312" tone="aqua" />
            <StatCard icon={Inbox} label="Mails received (24h)" value="884" tone="sky" />
            <StatCard icon={UsersIcon} label="Active users" value={users.filter((u) => u.status === 'active').length} tone="violet" />
            <StatCard icon={HardDrive} label="Cluster storage" value="3.6 TB" tone="amber" delta="of 8 TB" />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="p-5 lg:col-span-2"><h3 className="mb-4 font-display text-base font-600">Mail throughput · 7 days</h3><BarChart data={volume} tone="#64FFDA" /></Card>
            <Card className="p-5">
              <h3 className="mb-4 font-display text-base font-600">Storage split</h3>
              <div className="flex flex-col items-center gap-4">
                <DonutChart segments={storage} center={<div><div className="font-display text-xl font-700">3.6<span className="text-sm">TB</span></div><div className="font-mono text-[10px] text-muted">USED</div></div>} />
                <div className="grid w-full grid-cols-2 gap-2">{storage.map((s) => <div key={s.label} className="flex items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} /><span className="flex-1 text-muted">{s.label}</span></div>)}</div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'audit' && (
        <Card className="overflow-hidden">
          <div className="border-b hairline px-5 py-3.5"><h3 className="font-display text-base font-600">Audit log</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b hairline font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  <th className="px-5 py-2.5 text-left font-medium">User</th>
                  <th className="px-3 py-2.5 text-left font-medium">Activity</th>
                  <th className="hidden px-3 py-2.5 text-left font-medium sm:table-cell">Timestamp</th>
                  <th className="px-3 py-2.5 text-left font-medium">IP address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slateline/60">
                {audit.map((a, i) => (
                  <tr key={i} className="transition hover:bg-white/[0.02]">
                    <td className="px-5 py-2.5"><span className="data text-[12px]">{a.user}</span></td>
                    <td className="px-3 py-2.5">
                      <span className={cx('flex items-center gap-2', a.flag && 'text-amber')}>
                        {a.flag && <ShieldAlert className="h-3.5 w-3.5" />}{a.activity}
                      </span>
                    </td>
                    <td className="hidden px-3 py-2.5 text-muted sm:table-cell"><span className="data text-[12px]">{a.ts}</span></td>
                    <td className="px-3 py-2.5"><span className="data text-[12px] text-muted">{a.ip}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* User modal */}
      {userModal && (
        <Modal
          title={userModal.mode === 'add' ? 'Create user' : 'Edit user'}
          onClose={() => setUserModal(null)}
          footer={<><Button onClick={() => setUserModal(null)}>Cancel</Button><Button variant="primary" onClick={() => {
            const d = userModal.draft
            if (!d.name.trim() || !d.username.trim()) return
            const email = `${d.username.trim().toLowerCase()}@drdl.drdo.in`
            if (userModal.mode === 'add') setUsers((l) => [{ empId: `DRDL-${Math.floor(1000 + Math.random() * 8999)}`, name: d.name, email, dept: d.dept, role: d.role, phone: '+91 40 2458 0000', status: 'active', lastActive: 'just now' }, ...l])
            else setUsers((l) => l.map((u) => (u.empId === d._key ? { ...u, name: d.name, email, dept: d.dept, role: d.role } : u)))
            setUserModal(null)
          }}>{userModal.mode === 'add' ? 'Create' : 'Save'}</Button></>}
        >
          <div className="space-y-3.5">
            <Field label="Full name"><Input value={userModal.draft.name} onChange={(e) => setUserModal((m) => ({ ...m, draft: { ...m.draft, name: e.target.value } }))} autoFocus /></Field>
            <Field label="Username" hint={`Mail ID · ${userModal.draft.username || 'username'}@drdl.drdo.in`}>
              <Input value={userModal.draft.username} onChange={(e) => setUserModal((m) => ({ ...m, draft: { ...m.draft, username: e.target.value.replace(/[^a-z0-9.]/gi, '').toLowerCase() } }))} className="data" placeholder="first.last" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Department"><Select value={userModal.draft.dept} onChange={(e) => setUserModal((m) => ({ ...m, draft: { ...m.draft, dept: e.target.value } }))}>{depts.map((d) => <option key={d.name}>{d.name}</option>)}</Select></Field>
              <Field label="Role"><Input value={userModal.draft.role} onChange={(e) => setUserModal((m) => ({ ...m, draft: { ...m.draft, role: e.target.value } }))} /></Field>
            </div>
          </div>
        </Modal>
      )}

      {/* Dept modal */}
      {deptModal && (
        <Modal title="Add department" onClose={() => setDeptModal(null)} footer={<><Button onClick={() => setDeptModal(null)}>Cancel</Button><Button variant="primary" onClick={() => { if (!deptModal.name.trim()) return; setDepts((l) => [...l, { name: deptModal.name, head: deptModal.head || '—', members: 0 }]); setDeptModal(null) }}>Add</Button></>}>
          <div className="space-y-3.5">
            <Field label="Department name"><Input value={deptModal.name} onChange={(e) => setDeptModal((m) => ({ ...m, name: e.target.value }))} autoFocus /></Field>
            <Field label="Head"><Input value={deptModal.head} onChange={(e) => setDeptModal((m) => ({ ...m, head: e.target.value }))} /></Field>
          </div>
        </Modal>
      )}
    </div>
  )
}
