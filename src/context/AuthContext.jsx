import { createContext, useContext, useState } from 'react'

const demoUser = {
  name: 'Dr. Aarav Mehta',
  email: 'aarav.mehta@drdl.drdo.in',
  empId: 'DRDL-2291',
  dept: 'Propulsion Systems',
  role: 'Senior Scientist (SF)',
  clearance: 'SECRET',
  phone: '+91 40 2458 1192',
}

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('drdl-user')) ?? demoUser } catch { return demoUser }
  })

  const login = (email) => {
    const u = { ...demoUser, email: email || demoUser.email }
    localStorage.setItem('drdl-user', JSON.stringify(u))
    setUser(u)
    return u
  }
  const logout = () => { localStorage.removeItem('drdl-user'); setUser(null) }

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>
}

export const useAuth = () => useContext(AuthCtx)
