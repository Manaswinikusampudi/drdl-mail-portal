import { useState } from 'react'
import { Search, Plus, Mail, Pencil, Trash2, Phone, Building2, Fingerprint } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import EmptyState from '../components/ui/EmptyState'
import Avatar from '../components/ui/Avatar'
import { Field, Input, Select } from '../components/ui/Input'
import { useShell } from '../context/ShellContext'
import { users as seed, departments } from '../data/users'
import { cx } from '../utils/format'

const blank = { empId: '', name: '', email: '', dept: departments[1].name, role: '', phone: '', status: 'active' }

export default function Contacts() {
  const { openCompose } = useShell()
  const [list, setList] = useState(seed)
  const [q, setQ] = useState('')
  const [modal, setModal] = useState(null)

  const filtered = list.filter((u) => `${u.name} ${u.email} ${u.dept} ${u.empId} ${u.role}`.toLowerCase().includes(q.toLowerCase()))

  const openAdd = () => setModal({ mode: 'add', draft: { ...blank, empId: `DRDL-${Math.floor(1000 + Math.random() * 8999)}` } })
  const openEdit = (u) => setModal({ mode: 'edit', draft: { ...u, _key: u.empId } })
  const save = () => {
    const d = modal.draft
    if (!d.name.trim()) return
    setList((l) => (modal.mode === 'add' ? [{ ...d }, ...l] : l.map((u) => (u.empId === d._key ? d : u))))
    setModal(null)
  }
  const del = (u) => setList((l) => l.filter((x) => x.empId !== u.empId))

  return (
    <div className="animate-fadeup space-y-5">
      <SectionHeader
        eyebrow="Directory"
        title="Contacts"
        right={
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search personnel…" className="w-64 pl-9" />
            </div>
            <Button variant="primary" onClick={openAdd}><Plus className="h-4 w-4" /> Add contact</Button>
          </div>
        }
      />
      <div className="relative sm:hidden">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search personnel…" className="pl-9" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="No contacts found" hint="Try a different name, department, or employee ID." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((u) => (
            <Card key={u.empId} className="group p-5 transition hover:border-aqua/30">
              <div className="flex items-start gap-3">
                <Avatar name={u.name} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-display text-[15px] font-600">{u.name}</h3>
                    <span className={cx('h-2 w-2 shrink-0 rounded-full', u.status === 'active' ? 'bg-aqua' : 'bg-muted')} title={u.status} />
                  </div>
                  <div className="truncate text-xs text-muted">{u.role}</div>
                </div>
              </div>
              <div className="mt-4 space-y-1.5 text-xs text-muted">
                <div className="flex items-center gap-2"><Fingerprint className="h-3.5 w-3.5 text-aqua" /><span className="data">{u.empId}</span></div>
                <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-aqua" /><span className="truncate">{u.email}</span></div>
                <div className="flex items-center gap-2"><Building2 className="h-3.5 w-3.5 text-aqua" /><span className="truncate">{u.dept}</span></div>
                <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-aqua" /><span className="data">{u.phone}</span></div>
              </div>
              <div className="mt-4 flex items-center gap-1 border-t hairline pt-3 opacity-0 transition group-hover:opacity-100">
                <button onClick={() => openCompose({ to: u.email })} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-aqua hover:bg-aqua/10"><Mail className="h-3.5 w-3.5" /> Mail</button>
                <button onClick={() => openEdit(u)} className="ml-auto rounded-lg p-1.5 text-muted hover:bg-aqua/10 hover:text-aqua"><Pencil className="h-3.5 w-3.5" /></button>
                <button onClick={() => del(u)} className="rounded-lg p-1.5 text-muted hover:bg-amber/10 hover:text-amber"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {modal && (
        <Modal
          title={modal.mode === 'add' ? 'Add contact' : 'Edit contact'}
          onClose={() => setModal(null)}
          footer={<><Button onClick={() => setModal(null)}>Cancel</Button><Button variant="primary" onClick={save}>{modal.mode === 'add' ? 'Add' : 'Save'}</Button></>}
        >
          <div className="space-y-3.5">
            <Field label="Full name"><Input value={modal.draft.name} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, name: e.target.value } }))} autoFocus /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Employee ID"><Input value={modal.draft.empId} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, empId: e.target.value } }))} className="data" /></Field>
              <Field label="Role"><Input value={modal.draft.role} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, role: e.target.value } }))} /></Field>
            </div>
            <Field label="Email"><Input value={modal.draft.email} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, email: e.target.value } }))} placeholder="name@drdl.drdo.in" /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Department"><Select value={modal.draft.dept} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, dept: e.target.value } }))}>{departments.map((d) => <option key={d.name}>{d.name}</option>)}</Select></Field>
              <Field label="Phone"><Input value={modal.draft.phone} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, phone: e.target.value } }))} /></Field>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
