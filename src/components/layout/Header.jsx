// Responsable: P1
import './Header.css'
import {Link} from "react-router-dom";
import {useAuth} from '../../hooks/useAuth.js'

export default function Header() {
    const { user, isAuthenticated, logout } = useAuth()

    return (
      <header className="site-header">
          <Link to="/" className="site-header-brand">
              Relatos de Papel
          </Link>
        <div className="site-header-actions">
            {isAuthenticated ? (
                <div className="site-header-actions">
                    <Link to="/perfil" className="site-header-button site-header-button--solid">
                        {user.name}
                    </Link>
                    <button onClick={logout} className="site-header-button site-header-button--outline">Cerrar sesión</button>
                </div>
            ) : (
                <Link to="/login" className="site-header-button site-header-button--solid">
                    Iniciar sesión
                </Link>
            )}
        </div>
      </header>)
}
