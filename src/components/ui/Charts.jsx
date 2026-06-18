export function BarChart({ data = [], height = 170, tone = '#64FFDA' }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <div className="flex items-end gap-2.5" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center justify-end gap-2" title={`${d.label}: ${d.value}`}>
          <span className="font-mono text-[10px] text-muted opacity-0 transition group-hover:opacity-100">{d.value}</span>
          <div
            className="w-full rounded-t-md transition group-hover:brightness-125"
            style={{ height: `${(d.value / max) * 100}%`, background: `linear-gradient(180deg, ${tone}, ${tone}22)`, minHeight: 4 }}
          />
          <span className="font-mono text-[10px] uppercase tracking-wide text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function DonutChart({ segments = [], size = 150, thickness = 16, center }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  let offset = 0
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c
          const el = (
            <circle
              key={i} cx={size / 2} cy={size / 2} r={r} fill="none"
              stroke={s.color} strokeWidth={thickness}
              strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} strokeLinecap="round"
            />
          )
          offset += len
          return el
        })}
      </svg>
      {center && <div className="absolute inset-0 grid place-items-center text-center">{center}</div>}
    </div>
  )
}

export function Sparkline({ points = [], width = 120, height = 36, tone = '#64FFDA' }) {
  const max = Math.max(...points), min = Math.min(...points)
  const span = max - min || 1
  const step = width / (points.length - 1 || 1)
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${height - ((p - min) / span) * height}`).join(' ')
  return (
    <svg width={width} height={height} className="overflow-visible">
      <path d={d} fill="none" stroke={tone} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
