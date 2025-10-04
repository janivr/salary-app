
import React, { createContext, useContext, useMemo, useState } from 'react'
import { http } from '../lib/http/client'
import { setToken, clearToken, getToken } from '../lib/auth/session'

type AuthContextType = {
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }){
  const [authed, setAuthed] = useState<boolean>(!!getToken())

  const value = useMemo<AuthContextType>(()=> ({
    isAuthenticated: authed,
    async login(email: string, password: string){
      const res = await http.post('/api/auth/login', { email, password })
      const token = (res.data && (res.data.token as string)) || null
      if(token){ setToken(token) }
      setAuthed(true)
    },
    async logout(){
      try{ await http.post('/api/auth/logout') }catch{}
      clearToken()
      setAuthed(false)
    }
  }), [authed])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export function useAuth(){
  const ctx = useContext(AuthContext)
  if(!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
