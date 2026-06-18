import { useState } from 'react'
import { Plus, Trash2, CalendarClock, GripVertical } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import Avatar from '../components/ui/Avatar'
import { Field, Input, Textarea, Select } from '../components/ui/Input'
import { initialTasks, priorityTone, columnMeta } from '../data/tasks'
import { cx } from '../utils/format'

export default function Tasks() {
  const [cols, setCols] = useState(initialTasks)
  const [drag, setDrag] = useState(null)
  const [over, setOver] = useState(null)
  const [modal, setModal] = useState(false)
  const [draft, setDraft] = useState({ title: '', desc: '', due: 'This week', priority: 'medium', assignee: 'Aarav Mehta', tags: '' })

  const onDrop = (to) => {
    setOver(null)
    if (!drag) return
    const { id, from } = drag
    if (from === to) { setDrag(null); return }
    setCols((c) => {
      const card = c[from].find((t) => t.id === id)
      return { ...c, [from]: c[from].filter((t) => t.id !== id), [to]: [...c[to], card] }
    })
    setDrag(null)
  }
  const remove = (col, id) => setCols((c) => ({ ...c, [col]: c[col].filter((t) => t.id !== id) }))
  const add = () => {
    if (!draft.title.trim()) return
    const t = { id: `t${Date.now()}`, ...draft, tags: draft.tags ? draft.tags.split(',').map((s) => s.trim()).filter(Boolean) : [] }
    setCols((c) => ({ ...c, pending: [t, ...c.pending] }))
    setModal(false)
    setDraft({ title: '', desc: '', due: 'This week', priority: 'medium', assignee: 'Aarav Mehta', tags: '' })
  }

  return (
    <div className="animate-fadeup space-y-5">
      <SectionHeader eyebrow="Workspace" title="Tasks" right={<Button variant="primary" onClick={() => setModal(true)}><Plus className="h-4 w-4" /> New task</Button>} />

      <div className="grid gap-4 lg:grid-cols-3">
        {columnMeta.map((col) => (
          <div
            key={col.key}
            onDragOver={(e) => { e.preventDefault(); setOver(col.key) }}
            onDragLeave={() => setOver((o) => (o === col.key ? null : o))}
            onDrop={() => onDrop(col.key)}
            className={cx('rounded-2xl border p-3 transition', over === col.key ? 'border-aqua/50 bg-aqua/[0.04]' : 'hairline bg-panel/40')}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className={cx('h-2 w-2 rounded-full', col.key === 'pending' ? 'bg-amber' : col.key === 'progress' ? 'bg-sky' : 'bg-aqua')} />
                <h3 className="font-display text-sm font-700 tracking-tight">{col.label}</h3>
              </div>
              <span className="data rounded-full bg-white/8 px-2 text-[11px] text-muted">{cols[col.key].length}</span>
            </div>

            <div className="space-y-2.5">
              {cols[col.key].map((t) => (
                <div
                  key={t.id}
                  draggable
                  onDragStart={() => setDrag({ id: t.id, from: col.key })}
                  onDragEnd={() => setDrag(null)}
                  className={cx('group glass cursor-grab rounded-xl p-3.5 transition active:cursor-grabbing hover:border-aqua/30', drag?.id === t.id && 'opacity-40')}
                >
                  <div className="flex items-start gap-2">
                    <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted/50" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-600 leading-snug">{t.title}</h4>
                        <button onClick={() => remove(col.key, t.id)} className="shrink-0 text-muted opacity-0 transition hover:text-amber group-hover:opacity-100"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                      {t.desc && <p className="mt-1 line-clamp-2 text-xs text-muted">{t.desc}</p>}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {t.tags?.map((tag) => <Badge key={tag} tone="muted">{tag}</Badge>)}
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge tone={priorityTone[t.priority]}>{t.priority}</Badge>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 font-mono text-[11px] text-muted"><CalendarClock className="h-3 w-3" />{t.due}</span>
                          <Avatar name={t.assignee} size={22} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {cols[col.key].length === 0 && (
                <div className="rounded-xl border border-dashed hairline px-3 py-8 text-center font-mono text-[11px] text-muted">Drop tasks here</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title="New task" onClose={() => setModal(false)} footer={<><Button onClick={() => setModal(false)}>Cancel</Button><Button variant="primary" onClick={add}>Create task</Button></>}>
          <div className="space-y-3.5">
            <Field label="Title"><Input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} autoFocus /></Field>
            <Field label="Description"><Textarea rows={3} value={draft.desc} onChange={(e) => setDraft({ ...draft, desc: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Due"><Input value={draft.due} onChange={(e) => setDraft({ ...draft, due: e.target.value })} /></Field>
              <Field label="Priority"><Select value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value })}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></Select></Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Assignee"><Input value={draft.assignee} onChange={(e) => setDraft({ ...draft, assignee: e.target.value })} /></Field>
              <Field label="Tags" hint="comma separated"><Input value={draft.tags} onChange={(e) => setDraft({ ...draft, tags: e.target.value })} /></Field>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
