import { create } from 'zustand'

export type UserRole = 'farmer' | 'officer' | 'admin'

type AuthState = {
  token: string | null
  role: UserRole | null
  login: (payload: { token: string; role: UserRole }) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null,
  role: (typeof localStorage !== 'undefined' ? (localStorage.getItem('role') as UserRole | null) : null) ?? null,
  login: ({ token, role }) => {
    localStorage.setItem('token', token)
    localStorage.setItem('role', role)
    set({ token, role })
  },
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    set({ token: null, role: null })
  },
}))



