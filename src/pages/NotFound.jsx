import { Link } from 'react-router-dom'
import { ShieldAlert, Home } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-amber/10 text-amber ring-1 ring-amber/30"><ShieldAlert className="h-8 w-8" /></span>
      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Error 404</div>
      <h1 className="mt-2 font-display text-3xl font-700 tracking-tight">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">This route doesn't exist on the DRDL intranet, or you don't have access to it.</p>
      <Button as={Link} to="/home" variant="primary" className="mt-6"><Home className="h-4 w-4" /> Back to Vaartha</Button>
    </div>
  )
}
