// Responsable: P2
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

// Custom hook para acceder a la sesión desde cualquier componente:
// const { user, isAuthenticated, login, logout, orders, addOrder } = useAuth()
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  }

  return context
}
