import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

// Credenziali demo (in produzione sostituire con una vera API di autenticazione)
const DEMO_USER = {
  email: 'admin@crm.it',
  password: 'admin123',
  name: 'Mario Rossi',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('crm_user')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {
        localStorage.removeItem('crm_user')
      }
    }
    setLoading(false)
  }, [])

  function login(email, password) {
    if (email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password) {
      const profile = { email: DEMO_USER.email, name: DEMO_USER.name }
      localStorage.setItem('crm_user', JSON.stringify(profile))
      setUser(profile)
      return { ok: true }
    }
    return { ok: false, error: 'Email o password non corretti.' }
  }

  function logout() {
    localStorage.removeItem('crm_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve essere usato dentro AuthProvider')
  return ctx
}
