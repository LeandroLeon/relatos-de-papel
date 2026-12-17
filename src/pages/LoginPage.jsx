// Responsable: P2
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import LoginForm from '../components/auth/LoginForm.jsx'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  useDocumentTitle('Iniciar sesión')
  const { isAuthenticated } = useAuth()

  // Si ya hay sesión, el formulario no tiene sentido: directo al perfil
  if (isAuthenticated) {
    return <Navigate to="/perfil" replace />
  }

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Iniciar sesión</h1>
        <p className={styles.subtitle}>Entra para ver tu perfil y tus pedidos.</p>

        <LoginForm />

        {/* Usuario de prueba visible para el grupo y el profesor */}
        <p className={styles.hint}>
          Usuario de prueba: <strong>lector@relatos.com</strong> / <strong>1234</strong>
        </p>
      </div>
    </section>
  )
}
