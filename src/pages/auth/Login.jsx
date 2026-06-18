import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import Button from '../../components/ui/Button'
import { Field, Input } from '../../components/ui/Input'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('aarav.mehta@drdl.drdo.in')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = (e) => { e.preventDefault(); setBusy(true); setTimeout(() => { login(email.trim()); navigate('/home') }, 500) }

  return (
    <div className="animate-fadeup">
      <div className="eyebrow">Sign in</div>
      <h2 className="mt-2 font-display text-2xl font-700 tracking-tight">Welcome back</h2>
      <p className="mt-1.5 text-sm text-muted">Access your secure DRDL intranet mailbox.</p>

      <form onSubmit={submit} className="mt-7 space-y-4">
        <Field label="Mail ID">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@drdl.drdo.in" className="pl-10" required />
          </div>
        </Field>
        <Field label="Password">
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" className="pl-10 pr-10" />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-aqua">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted"><input type="checkbox" className="h-4 w-4 rounded border-slateline bg-transparent accent-[#64FFDA]" defaultChecked /> Remember device</label>
          <Link to="/forgot-password" className="text-aqua hover:underline">Forgot password?</Link>
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={busy}>
          {busy ? 'Authenticating…' : <>Sign in <ArrowRight className="h-4 w-4" /></>}
        </Button>
      </form>

      <div className="mt-5 rounded-lg border border-dashed hairline px-3.5 py-2.5 font-mono text-[11px] text-muted">
        Demo · any mail ID and password sign you in.
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        No account yet? <Link to="/signup" className="text-aqua hover:underline">Request access</Link>
      </p>
    </div>
  )
}
