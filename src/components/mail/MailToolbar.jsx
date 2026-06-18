import {
  RefreshCw, Archive, Trash2, FolderInput, Tag, MailOpen, ShieldAlert,
  MoreVertical, ChevronLeft, ChevronRight, SlidersHorizontal,
} from 'lucide-react'
import { cx } from '../../utils/format'

export default function MailToolbar({ allSelected, onToggleAll, selectedCount, total, onMarkRead, onRefresh }) {
  return (
    <div className="flex items-center gap-1 border-b hairline px-3 py-2">
      <input
        type="checkbox" checked={allSelected} onChange={onToggleAll} title="Select all"
        className="mr-1 h-4 w-4 rounded border-slateline bg-transparent accent-[#64FFDA]"
      />
      <TBtn icon={RefreshCw} title="Refresh" onClick={onRefresh} />
      <Divider />
      <TBtn icon={Archive} title="Archive" disabled={!selectedCount} />
      <TBtn icon={Trash2} title="Delete" disabled={!selectedCount} />
      <TBtn icon={ShieldAlert} title="Report spam" disabled={!selectedCount} />
      <Divider />
      <TBtn icon={MailOpen} title="Mark read" disabled={!selectedCount} onClick={onMarkRead} />
      <TBtn icon={FolderInput} title="Move to" disabled={!selectedCount} />
      <TBtn icon={Tag} title="Label" disabled={!selectedCount} />
      <TBtn icon={MoreVertical} title="More" />
      {selectedCount > 0 && <span className="data ml-1 text-[11px] text-aqua">{selectedCount} selected</span>}

      <div className="ml-auto flex items-center gap-2">
        <span className="data hidden text-[11px] text-muted sm:block">1–{total} of {total}</span>
        <TBtn icon={ChevronLeft} title="Newer" disabled />
        <TBtn icon={ChevronRight} title="Older" disabled />
        <TBtn icon={SlidersHorizontal} title="Filters" />
      </div>
    </div>
  )
}

function TBtn({ icon: Icon, title, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      className={cx('rounded-lg p-1.5 text-muted transition hover:bg-aqua/10 hover:text-aqua disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-muted')}>
      <Icon className="h-[17px] w-[17px]" />
    </button>
  )
}
function Divider() { return <span className="mx-1 h-5 w-px bg-slateline/60" /> }
