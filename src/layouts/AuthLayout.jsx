import { Outlet, Link } from 'react-router-dom'
import { ShieldCheck, Lock, Radar, Activity } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand / manifesto side */}
      <aside className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(700px_400px_at_20%_0%,rgba(100,255,218,0.14),transparent_60%)]" />
        <Link to="/login" className="flex items-center gap-3">
          <Logo />
          <div className="leading-tight">
            <div className="font-display text-lg font-700 tracking-tight">DRDL Mail</div>
            <div className="eyebrow">Defence Research &amp; Development Laboratory</div>
          </div>
        </Link>

        <div className="max-w-md">
          <div className="eyebrow mb-3">Secure intranet communications</div>
          <h1 className="font-display text-4xl font-700 leading-[1.08] tracking-tight">
            One console for mail, calendar and lab operations.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Encrypted internal messaging for cleared personnel. No traffic leaves the network —
            every message stays inside the DRDL perimeter.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { icon: Lock, label: 'AES-grade transit' },
              { icon: Radar, label: 'Air-gapped' },
              { icon: Activity, label: 'Full audit trail' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="glass rounded-xl p-3">
                <Icon className="h-4 w-4 text-aqua" />
                <div className="mt-2 font-mono text-[10.5px] uppercase tracking-wider text-muted">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="font-mono text-[10.5px] uppercase tracking-widest text-muted">
          Restricted system · Authorised use only
        </div>
      </aside>

      {/* Form side */}
      <main className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <Logo />
            <div className="font-display text-lg font-700 tracking-tight">DRDL Mail</div>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

function Logo() {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-aqua/12 ring-1 ring-aqua/40">
      <ShieldCheck className="h-5 w-5 text-aqua" />
    </span>
  )
}
