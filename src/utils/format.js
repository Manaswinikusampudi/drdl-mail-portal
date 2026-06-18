export function initials(name = '') {
  const parts = name.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, '').split(/\s+/).filter(Boolean)
  return (parts.slice(0, 2).map((s) => s[0]?.toUpperCase() || '').join('')) || '·'
}

export function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`
  const u = ['KB', 'MB', 'GB', 'TB']
  let i = -1, n = bytes
  do { n /= 1024; i++ } while (n >= 1024 && i < u.length - 1)
  return `${n.toFixed(n < 10 ? 1 : 0)} ${u[i]}`
}

export function timeAgo(ts) {
  const d = (Date.now() - ts) / 1000
  if (d < 60) return 'just now'
  if (d < 3600) return `${Math.floor(d / 60)}m ago`
  if (d < 86400) return `${Math.floor(d / 3600)}h ago`
  if (d < 7 * 86400) return `${Math.floor(d / 86400)}d ago`
  return new Date(ts).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export function mailDate(ts) {
  const dt = new Date(ts), now = new Date()
  const sameDay = dt.toDateString() === now.toDateString()
  return sameDay
    ? dt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    : dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export function fullDate(ts) {
  return new Date(ts).toLocaleString('en-IN', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

export function cx(...a) { return a.filter(Boolean).join(' ') }

const TINTS = ['#64FFDA', '#5BA8FF', '#9D8DF1', '#F0B429']
export function avatarTint(seed = '') {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return TINTS[h % TINTS.length]
}
