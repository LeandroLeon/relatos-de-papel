// Responsable: P1
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import styles from './LandingPage.module.css'
import {useAuth} from "../hooks/useAuth.js";

export default function LandingPage() {
  useDocumentTitle('Landing')

    const { isAuthenticated } = useAuth()

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Relatos de Papel</h1>
      <p className={styles.text}>
        Tu tienda de siempre ahora mas cerca.
      </p>
      <div className={styles.actions}>
        <Link to="/libros" className={`${styles.button} ${styles.buttonPrimary}`}>
          Ver catálogo
        </Link>
          {isAuthenticated ? (
              <Link to="/perfil" className={`${styles.button} ${styles.buttonSecondary}`}>
                  Tu perfil
              </Link>
          ) : (
              <Link to="/login" className={`${styles.button} ${styles.buttonSecondary}`}>
                  Iniciar sesión
              </Link>
          )}
      </div>
    </section>
  )
}
