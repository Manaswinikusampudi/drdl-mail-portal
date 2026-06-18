import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin, Users, Trash2, Video } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import EmptyState from '../components/ui/EmptyState'
import { Field, Input, Select } from '../components/ui/Input'
import { events as seed, eventTypes } from '../data/events'
import { cx } from '../utils/format'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const todayIso = iso(new Date())

export default function Calendar({ meetings = false }) {
  const [view, setView] = useState('month')
  const [cursor, setCursor] = useState(new Date())
  const [list, setList] = useState(seed)
  const [modal, setModal] = useState(null) // { mode, draft }

  const shown = meetings ? list.filter((e) => e.type === 'meeting' || e.type === 'conference') : list
  const eventsOn = (isoDate) => shown.filter((e) => e.date === isoDate).sort((a, b) => a.start.localeCompare(b.start))

  const move = (dir) => {
    const d = new Date(cursor)
    if (view === 'month') d.setMonth(d.getMonth() + dir)
    else if (view === 'week') d.setDate(d.getDate() + dir * 7)
    else d.setDate(d.getDate() + dir)
    setCursor(d)
  }

  const openAdd = (dateIso) => setModal({ mode: 'add', draft: { title: '', type: 'meeting', date: dateIso || iso(cursor), start: '10:00', end: '11:00', location: '' } })
  const openEdit = (e) => setModal({ mode: 'edit', draft: { ...e } })
  const save = () => {
    const d = modal.draft
    if (!d.title.trim()) return
    setList((l) => (modal.mode === 'add' ? [...l, { ...d, id: Date.now() }] : l.map((e) => (e.id === d.id ? d : e))))
    setModal(null)
  }
  const del = () => { setList((l) => l.filter((e) => e.id !== modal.draft.id)); setModal(null) }

  const upcoming = shown.filter((e) => e.date >= todayIso).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).slice(0, 6)

  const title =
    view === 'month' ? cursor.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
      : view === 'day' ? cursor.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long' })
        : weekRangeLabel(cursor)

  return (
    <div className="animate-fadeup space-y-5">
      <SectionHeader
        eyebrow={meetings ? 'Workspace' : 'Schedule'}
        title={meetings ? 'Video meetings' : 'Calendar'}
        right={<Button variant="primary" onClick={() => openAdd()}><Plus className="h-4 w-4" /> {meetings ? 'New meeting' : 'New event'}</Button>}
      />

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Card className="p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                <button onClick={() => move(-1)} className="rounded-lg p-1.5 text-muted hover:bg-aqua/10 hover:text-aqua"><ChevronLeft className="h-5 w-5" /></button>
                <button onClick={() => move(1)} className="rounded-lg p-1.5 text-muted hover:bg-aqua/10 hover:text-aqua"><ChevronRight className="h-5 w-5" /></button>
                <button onClick={() => setCursor(new Date())} className="ml-1 rounded-lg border hairline px-2.5 py-1.5 text-xs hover:border-aqua/40 hover:text-aqua">Today</button>
              </div>
              <h3 className="font-display text-lg font-700 tracking-tight">{title}</h3>
              <div className="ml-auto flex rounded-lg border hairline p-0.5">
                {['month', 'week', 'day'].map((v) => (
                  <button key={v} onClick={() => setView(v)} className={cx('rounded-md px-3 py-1 text-xs capitalize transition', view === v ? 'bg-aqua text-navy font-600' : 'text-muted hover:text-aqua')}>{v}</button>
                ))}
              </div>
            </div>

            {view === 'month' && <MonthView cursor={cursor} eventsOn={eventsOn} onAdd={openAdd} onEvent={openEdit} />}
            {view === 'week' && <WeekView cursor={cursor} eventsOn={eventsOn} onAdd={openAdd} onEvent={openEdit} />}
            {view === 'day' && <DayView cursor={cursor} eventsOn={eventsOn} onAdd={openAdd} onEvent={openEdit} />}
          </Card>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            {Object.entries(eventTypes).map(([k, t]) => (
              <span key={k} className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"><span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} />{t.label}</span>
            ))}
          </div>
        </div>

        <div>
          <div className="eyebrow mb-3">Upcoming</div>
          <div className="space-y-2.5">
            {upcoming.map((e) => {
              const t = eventTypes[e.type]
              return (
                <button key={e.id} onClick={() => openEdit(e)} className="glass flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:border-aqua/30">
                  <span className="mt-0.5 h-9 w-1 shrink-0 rounded-full" style={{ background: t.color }} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-600">{e.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-muted">
                      <span>{new Date(e.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{e.start}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1 font-mono text-[11px] text-muted"><MapPin className="h-3 w-3" /><span className="truncate">{e.location}</span></div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {modal && (
        <Modal
          title={modal.mode === 'add' ? (meetings ? 'New meeting' : 'New event') : 'Edit event'}
          onClose={() => setModal(null)}
          footer={
            <>
              {modal.mode === 'edit' && <Button variant="danger" onClick={del} className="mr-auto"><Trash2 className="h-4 w-4" /> Delete</Button>}
              <Button onClick={() => setModal(null)}>Cancel</Button>
              <Button variant="primary" onClick={save}>{modal.mode === 'add' ? 'Create' : 'Save'}</Button>
            </>
          }
        >
          <div className="space-y-3.5">
            <Field label="Title"><Input value={modal.draft.title} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, title: e.target.value } }))} placeholder="Event title" autoFocus /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Type"><Select value={modal.draft.type} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, type: e.target.value } }))}>{Object.entries(eventTypes).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}</Select></Field>
              <Field label="Date"><Input type="date" value={modal.draft.date} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, date: e.target.value } }))} /></Field>
              <Field label="Start"><Input type="time" value={modal.draft.start} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, start: e.target.value } }))} /></Field>
              <Field label="End"><Input type="time" value={modal.draft.end} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, end: e.target.value } }))} /></Field>
            </div>
            <Field label="Location"><Input value={modal.draft.location} onChange={(e) => setModal((m) => ({ ...m, draft: { ...m.draft, location: e.target.value } }))} placeholder="Room / link" /></Field>
          </div>
        </Modal>
      )}
    </div>
  )
}

function MonthView({ cursor, eventsOn, onAdd, onEvent }) {
  const y = cursor.getFullYear(), m = cursor.getMonth()
  const startDay = new Date(y, m, 1).getDay()
  const total = new Date(y, m + 1, 0).getDate()
  const cells = [...Array(startDay).fill(null), ...Array.from({ length: total }, (_, i) => new Date(y, m, i + 1))]
  while (cells.length % 7) cells.push(null)

  return (
    <div className="overflow-hidden rounded-xl border hairline">
      <div className="grid grid-cols-7 border-b hairline bg-navy/30">
        {WEEKDAYS.map((d) => <div key={d} className="px-2 py-2 text-center font-mono text-[10.5px] uppercase tracking-wider text-muted">{d}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          if (!d) return <div key={i} className="min-h-[92px] border-b border-r hairline bg-white/[0.01]" />
          const di = iso(d), evs = eventsOn(di), isToday = di === todayIso
          return (
            <div key={i} onClick={() => onAdd(di)} className="group min-h-[92px] cursor-pointer border-b border-r hairline p-1.5 transition hover:bg-aqua/[0.04]">
              <div className="flex items-center justify-between">
                <span className={cx('grid h-6 w-6 place-items-center rounded-full text-xs', isToday ? 'bg-aqua font-700 text-navy' : 'text-muted')}>{d.getDate()}</span>
                <Plus className="h-3.5 w-3.5 text-muted opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="mt-1 space-y-1">
                {evs.slice(0, 3).map((e) => {
                  const t = eventTypes[e.type]
                  return (
                    <button key={e.id} onClick={(ev) => { ev.stopPropagation(); onEvent(e) }} className="flex w-full items-center gap-1 truncate rounded px-1 py-0.5 text-left text-[11px] hover:brightness-125" style={{ background: `${t.color}22`, color: t.color }}>
                      <span className="h-1 w-1 shrink-0 rounded-full" style={{ background: t.color }} /><span className="truncate">{e.start} {e.title}</span>
                    </button>
                  )
                })}
                {evs.length > 3 && <div className="px-1 font-mono text-[10px] text-muted">+{evs.length - 3} more</div>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function WeekView({ cursor, eventsOn, onAdd, onEvent }) {
  const start = new Date(cursor); start.setDate(cursor.getDate() - cursor.getDay())
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d })
  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((d) => {
        const di = iso(d), evs = eventsOn(di), isToday = di === todayIso
        return (
          <div key={di} onClick={() => onAdd(di)} className="min-h-[260px] cursor-pointer rounded-xl border hairline p-2 transition hover:bg-aqua/[0.03]">
            <div className="mb-2 text-center">
              <div className="font-mono text-[10px] uppercase text-muted">{WEEKDAYS[d.getDay()]}</div>
              <div className={cx('mx-auto mt-0.5 grid h-7 w-7 place-items-center rounded-full text-sm', isToday ? 'bg-aqua font-700 text-navy' : '')}>{d.getDate()}</div>
            </div>
            <div className="space-y-1.5">
              {evs.map((e) => {
                const t = eventTypes[e.type]
                return (
                  <button key={e.id} onClick={(ev) => { ev.stopPropagation(); onEvent(e) }} className="w-full rounded-lg px-2 py-1.5 text-left text-[11px] hover:brightness-125" style={{ background: `${t.color}1f`, borderLeft: `2px solid ${t.color}` }}>
                    <div className="data text-[10px]" style={{ color: t.color }}>{e.start}</div>
                    <div className="truncate font-600">{e.title}</div>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function DayView({ cursor, eventsOn, onAdd, onEvent }) {
  const di = iso(cursor), evs = eventsOn(di)
  if (evs.length === 0) return <EmptyState icon={Video} title="No events scheduled" hint="Click below to add one for this day." action={<Button variant="subtle" onClick={() => onAdd(di)}><Plus className="h-4 w-4" /> Add event</Button>} className="border-0" />
  return (
    <div className="space-y-2.5">
      {evs.map((e) => {
        const t = eventTypes[e.type]
        return (
          <button key={e.id} onClick={() => onEvent(e)} className="flex w-full items-center gap-4 rounded-xl border hairline p-4 text-left transition hover:border-aqua/30">
            <div className="data w-28 shrink-0 text-sm text-muted">{e.start}–{e.end}</div>
            <span className="h-10 w-1 rounded-full" style={{ background: t.color }} />
            <div className="min-w-0 flex-1">
              <div className="font-600">{e.title}</div>
              <div className="mt-0.5 flex items-center gap-3 font-mono text-[11px] text-muted"><MapPin className="h-3 w-3" />{e.location}<Users className="h-3 w-3" />{e.attendees}</div>
            </div>
            <Badge tone={t.tone}>{t.label}</Badge>
          </button>
        )
      })}
    </div>
  )
}

function weekRangeLabel(cursor) {
  const start = new Date(cursor); start.setDate(cursor.getDate() - cursor.getDay())
  const end = new Date(start); end.setDate(start.getDate() + 6)
  const f = (d) => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
  return `${f(start)} – ${f(end)}`
}
