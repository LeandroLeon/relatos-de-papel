// Responsable: P2
import { createContext } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const value = {
    user: null,
    isAuthenticated: false,
    login: async () => false,
    logout: () => {},
    orders: [],
    addOrder: () => {},
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
