import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react'
import Button from '../../components/ui/Button'
import { Field, Input } from '../../components/ui/Input'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="animate-fadeup text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-aqua/10 text-aqua ring-1 ring-aqua/30"><CheckCircle2 className="h-7 w-7" /></span>
        <h2 className="mt-5 font-display text-2xl font-700 tracking-tight">Check your mailbox</h2>
        <p className="mt-2 text-sm text-muted">If an account exists for <span className="data text-aqua">{email || 'that mail ID'}</span>, a reset link has been sent. It expires in 30 minutes.</p>
        <Button as={Link} to="/login" variant="outline" className="mt-6"><ArrowLeft className="h-4 w-4" /> Back to sign in</Button>
      </div>
    )
  }

  return (
    <div className="animate-fadeup">
      <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-aqua"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link>
      <div className="eyebrow mt-6">Account recovery</div>
      <h2 className="mt-2 font-display text-2xl font-700 tracking-tight">Reset your password</h2>
      <p className="mt-1.5 text-sm text-muted">Enter your mail ID and we'll send a secure reset link.</p>

      <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="mt-7 space-y-4">
        <Field label="Mail ID">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@drdl.drdo.in" className="pl-10" required />
          </div>
        </Field>
        <Button type="submit" variant="primary" size="lg" className="w-full">Send reset link <ArrowRight className="h-4 w-4" /></Button>
      </form>
    </div>
  )
}
