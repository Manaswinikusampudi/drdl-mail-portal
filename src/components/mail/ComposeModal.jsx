import { useState } from 'react'
import {
  X, Minus, Maximize2, Bold, Italic, Underline, List, ListOrdered,
  Palette, Link2, Image, Paperclip, Smile, Send, Trash2, Clock, ChevronDown,
} from 'lucide-react'
import { cx } from '../../utils/format'

export default function ComposeModal({ prefill = {}, onClose }) {
  const [to, setTo] = useState(prefill.to || '')
  const [cc, setCc] = useState('')
  const [bcc, setBcc] = useState('')
  const [subject, setSubject] = useState(prefill.subject || '')
  const [body, setBody] = useState(prefill.body || '')
  const [showCc, setShowCc] = useState(false)
  const [showBcc, setShowBcc] = useState(false)
  const [min, setMin] = useState(false)
  const [toast, setToast] = useState('')

  const fire = (msg) => { setToast(msg); setTimeout(onClose, 850) }

  return (
    <div className={cx(
      'fixed z-50 flex flex-col border hairline bg-panel shadow-panel',
      'inset-x-0 bottom-0 max-h-[92vh] rounded-t-2xl',
      'sm:inset-x-auto sm:right-6 sm:bottom-0 sm:w-[540px] sm:rounded-b-none',
    )}>
      {/* header */}
      <div className="flex items-center justify-between rounded-t-2xl bg-navy/60 px-4 py-2.5">
        <span className="font-display text-sm font-600">{prefill.subject ? 'Re: message' : 'New message'}</span>
        <div className="flex items-center gap-1 text-muted">
          <button onClick={() => setMin((v) => !v)} className="rounded p-1 hover:text-aqua" title="Minimise"><Minus className="h-4 w-4" /></button>
          <button className="rounded p-1 hover:text-aqua" title="Full screen"><Maximize2 className="h-3.5 w-3.5" /></button>
          <button onClick={onClose} className="rounded p-1 hover:text-amber" title="Discard"><X className="h-4 w-4" /></button>
        </div>
      </div>

      {!min && (
        <>
          {/* recipients */}
          <div className="space-y-px px-4">
            <Recipient label="To" value={to} onChange={setTo} right={
              <div className="flex gap-2 font-mono text-[11px] text-muted">
                {!showCc && <button onClick={() => setShowCc(true)} className="hover:text-aqua">Cc</button>}
                {!showBcc && <button onClick={() => setShowBcc(true)} className="hover:text-aqua">Bcc</button>}
              </div>
            } />
            {showCc && <Recipient label="Cc" value={cc} onChange={setCc} />}
            {showBcc && <Recipient label="Bcc" value={bcc} onChange={setBcc} />}
            <input
              value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject"
              className="w-full border-b hairline bg-transparent py-2.5 text-sm font-600 outline-none placeholder:font-normal placeholder:text-muted/70"
            />
          </div>

          {/* body */}
          <textarea
            value={body} onChange={(e) => setBody(e.target.value)}
            placeholder="Write your message…"
            className="min-h-[200px] flex-1 resize-none bg-transparent px-4 py-3 text-sm leading-relaxed outline-none placeholder:text-muted/60"
          />

          {/* rich-text toolbar (visual) */}
          <div className="flex flex-wrap items-center gap-0.5 px-3 py-1.5 text-muted">
            {[Bold, Italic, Underline, Palette, List, ListOrdered, Link2, Image, Smile].map((Icon, i) => (
              <button key={i} className="rounded p-1.5 hover:bg-aqua/10 hover:text-aqua" tabIndex={-1}>
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          {/* actions */}
          <div className="flex items-center gap-2 border-t hairline px-3 py-2.5">
            <button onClick={() => fire('Message queued for delivery')} className="inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-navy shadow-glow transition hover:brightness-110">
              <Send className="h-4 w-4" /> Send
            </button>
            <button onClick={() => fire('Send scheduled')} className="inline-flex items-center gap-1.5 rounded-lg border hairline px-2.5 py-2 text-sm text-muted hover:border-aqua/40 hover:text-aqua" title="Schedule send">
              <Clock className="h-4 w-4" /> <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <button title="Attach file" className="rounded-lg p-2 text-muted hover:bg-aqua/10 hover:text-aqua"><Paperclip className="h-[18px] w-[18px]" /></button>
            <button onClick={() => fire('Draft saved')} className="ml-auto text-sm text-muted hover:text-aqua">Save draft</button>
            <button onClick={onClose} title="Discard" className="rounded-lg p-2 text-muted hover:bg-amber/10 hover:text-amber"><Trash2 className="h-[18px] w-[18px]" /></button>
          </div>
        </>
      )}

      {toast && (
        <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-aqua px-4 py-2 text-sm font-600 text-navy shadow-glow">
          {toast}
        </div>
      )}
    </div>
  )
}

function Recipient({ label, value, onChange, right }) {
  return (
    <div className="flex items-center gap-2 border-b hairline">
      <span className="w-10 shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 bg-transparent py-2.5 text-sm outline-none placeholder:text-muted/60" placeholder="name@drdl.drdo.in" />
      {right}
    </div>
  )
}
