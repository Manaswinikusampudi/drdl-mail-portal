import { Link } from 'react-router-dom'
import { HardDrive } from 'lucide-react'

const USED = 4.2
const TOTAL = 20
const pct = Math.round((USED / TOTAL) * 100)

export default function StorageCard({ collapsed }) {
  if (collapsed) {
    return (
      <div className="hidden lg:flex lg:flex-col lg:items-center lg:gap-1 lg:px-2 lg:py-3">
        <Ring />
      </div>
    )
  }
  return (
    <div className="glass m-3 rounded-xl p-3.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs text-muted">
          <HardDrive className="h-4 w-4 text-aqua" /> Storage
        </span>
        <span className="data text-[11px] text-muted">{pct}%</span>
      </div>
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <div className="h-full rounded-full bg-gradient-to-r from-aqua-deep to-aqua" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="data text-[11px] text-muted">{USED} GB of {TOTAL} GB</span>
        <Link to="/settings" className="text-[11px] text-aqua hover:underline">Manage</Link>
      </div>
    </div>
  )
}

function Ring() {
  const r = 14, c = 2 * Math.PI * r
  return (
    <svg width="36" height="36" className="-rotate-90" title={`${pct}% storage used`}>
      <circle cx="18" cy="18" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
      <circle cx="18" cy="18" r={r} fill="none" stroke="#64FFDA" strokeWidth="4" strokeLinecap="round"
        strokeDasharray={`${(pct / 100) * c} ${c}`} />
    </svg>
  )
}
