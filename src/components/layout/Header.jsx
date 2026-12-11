// Responsable: P1
import './Header.css'

export default function Header() {
  return (
      <header className="site-header">
        <p className="site-header-brand">Relatos de Papel</p>
        <div className="site-header-actions">
          <button className="site-header-button site-header-button--ghost">
            ☀️
            {/* 🌙 */}
          </button>
          <button className="site-header-button site-header-button--solid">Iniciar sesion</button>
        </div>
      </header>)
}
