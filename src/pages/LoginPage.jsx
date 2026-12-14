// Responsable: P2
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import LoginForm from '../components/auth/LoginForm.jsx'
import './LoginPage.css'

export default function LoginPage() {
  useDocumentTitle('Iniciar sesión')
  const { isAuthenticated } = useAuth()

  // Si ya hay sesión, el formulario no tiene sentido: directo al perfil
  if (isAuthenticated) {
    return <Navigate to="/perfil" replace />
  }

  return (
    <section className="login-page">
      <h1>Iniciar sesión</h1>

      <LoginForm />

      {/* Usuario de prueba visible para el grupo y el profesor */}
      <p className="login-page__hint">
        Usuario de prueba: <strong>lector@relatos.com</strong> / <strong>1234</strong>
      </p>
    </section>
  )
}
