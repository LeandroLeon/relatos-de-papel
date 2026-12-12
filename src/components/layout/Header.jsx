// Responsable: P1
import './Header.css'
import {Link} from "react-router-dom";

export default function Header() {
  return (
      <header className="site-header">
        <p className="site-header-brand">Relatos de Papel</p>
        <div className="site-header-actions">
            <Link to="/login" className="site-header-button site-header-button--solid">
              Iniciar sesión
            </Link>
        </div>
      </header>)
}
