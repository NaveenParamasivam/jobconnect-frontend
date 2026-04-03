import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jc_user') || 'null') }
    catch { return null }
  })

  const loginCtx = useCallback((authResponse) => {
    const { token, ...userData } = authResponse
    localStorage.setItem('jc_token', token)
    localStorage.setItem('jc_user', JSON.stringify(userData))
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('jc_token')
    localStorage.removeItem('jc_user')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login: loginCtx, logout,
      isEmployer: user?.role === 'EMPLOYER', isJobSeeker: user?.role === 'JOB_SEEKER' }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
