export default function SectionHeader({ eyebrow, title, right }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        {eyebrow && <div className="eyebrow mb-1">{eyebrow}</div>}
        <h2 className="font-display text-xl font-700 tracking-tight">{title}</h2>
      </div>
      {right}
    </div>
  )
}
