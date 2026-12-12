// Responsable: P1
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import './LandingPage.css'
import {useAuth} from "../hooks/useAuth.js";

export default function LandingPage() {
  useDocumentTitle('Landing')

    const { isAuthenticated } = useAuth()

  return (
    <section className="landing-page">
      <h1 className="landing-page-title">Relatos de Papel</h1>
      <p className="landing-page-text">
        Tu tienda de siempre ahora mas cerca.
      </p>
      <div className="landing-page-actions">
        <Link to="/libros" className="landing-page-button landing-page-button--primary">
          Ver catálogo
        </Link>
          {isAuthenticated ? (
              <Link to="/perfil" className="landing-page-button landing-page-button--secondary">
                  Tu perfil
              </Link>
          ) : (
              <Link to="/login" className="landing-page-button landing-page-button--secondary">
                  Iniciar sesión
              </Link>
          )}
      </div>
    </section>
  )
}
