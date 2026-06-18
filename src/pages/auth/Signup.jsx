import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Lock, ArrowRight } from 'lucide-react'
import Button from '../../components/ui/Button'
import { Field, Input, Select } from '../../components/ui/Input'
import { useAuth } from '../../context/AuthContext'
import { departments } from '../../data/users'

export default function Signup() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [dept, setDept] = useState(departments[1].name)
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)

  const email = `${username || 'username'}@drdl.drdo.in`
  const submit = (e) => { e.preventDefault(); setBusy(true); setTimeout(() => { login(`${username}@drdl.drdo.in`); navigate('/home') }, 600) }

  return (
    <div className="animate-fadeup">
      <div className="eyebrow">Request access</div>
      <h2 className="mt-2 font-display text-2xl font-700 tracking-tight">Create your account</h2>
      <p className="mt-1.5 text-sm text-muted">For cleared DRDL personnel. Mail ID is issued on your department domain.</p>

      <form onSubmit={submit} className="mt-7 space-y-4">
        <Field label="Full name">
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Dr. A. Sharma" className="pl-10" required />
          </div>
        </Field>
        <Field label="Username" hint={`Your mail ID will be ${email}`}>
          <Input value={username} onChange={(e) => setUsername(e.target.value.replace(/[^a-z0-9.]/gi, '').toLowerCase())} placeholder="first.last" className="data" required />
        </Field>
        <Field label="Department">
          <Select value={dept} onChange={(e) => setDept(e.target.value)}>{departments.map((d) => <option key={d.name}>{d.name}</option>)}</Select>
        </Field>
        <Field label="Password">
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Minimum 8 characters" className="pl-10" required />
          </div>
        </Field>

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={busy}>
          {busy ? 'Provisioning…' : <>Create account <ArrowRight className="h-4 w-4" /></>}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have access? <Link to="/login" className="text-aqua hover:underline">Sign in</Link>
      </p>
    </div>
  )
}
