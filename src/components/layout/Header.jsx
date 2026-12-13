// Responsable: P1
import styles from './Header.module.css'
import { useState } from 'react'
import {Link, NavLink} from "react-router-dom";
import {useAuth} from '../../hooks/useAuth.js'

const NAV_LINKS = [
    { to: '/', label: 'Inicio', end: true },
    { to: '/libros', label: 'Libros' },
    { to: '/perfil', label: 'Perfil' },
]

export default function Header() {
    const { user, isAuthenticated, logout } = useAuth()
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    const handleLogout = () => {
        logout()
        closeMenu()
    }

    return (
      <header className={styles.header}>
          <p className={styles.brand}>Relatos de papel</p>

          <button
              type="button"
              className={styles.menuToggle}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="site-header-menu"
              onClick={() => setMenuOpen((open) => !open)}
          >
              {menuOpen ? '✕' : '☰'}
          </button>

          <div
              id="site-header-menu"
              className={menuOpen ? `${styles.menu} ${styles.menuOpen}` : styles.menu}
          >
              <nav className={styles.nav} aria-label="Navegación principal">
                  {NAV_LINKS.map(({ to, label, end }) => (
                      <NavLink
                          key={to}
                          to={to}
                          end={end}
                          onClick={closeMenu}
                          className={({ isActive }) =>
                              isActive ? `${styles.link} ${styles.linkActive}` : styles.link
                          }
                      >
                          {label}
                      </NavLink>
                  ))}
              </nav>

              <div className={styles.actions}>
                  {isAuthenticated ? (
                      <>
                          <span className={styles.userName}>{user.name}</span>
                          <button onClick={handleLogout} className={`${styles.button} ${styles.buttonOutline}`}>Cerrar sesión</button>
                      </>
                  ) : (
                      <Link to="/login" className={`${styles.button} ${styles.buttonSolid}`} onClick={closeMenu}>
                          Iniciar sesión
                      </Link>
                  )}
              </div>
          </div>
      </header>)
}
