// Responsable: P2
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import styles from './LoginForm.module.css'

// Formato básico de email: texto@texto.texto
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()

  // Formulario controlado: React guarda lo que se escribe en cada campo
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Devuelve el mensaje de error de validación, o '' si está bien
  function validate() {
    if (!email.trim() || !password) return 'Rellena el email y la contraseña.'
    if (!EMAIL_PATTERN.test(email.trim())) return 'El email no tiene un formato válido.'
    return ''
  }

  async function handleSubmit(event) {
    // Evita que el navegador recargue la página al enviar el formulario
    event.preventDefault()

    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setLoading(true)

    const ok = await login(email, password)

    if (ok) {
      // replace: al pulsar «atrás» desde el perfil no se vuelve al login
      navigate('/perfil', { replace: true })
      return
    }

    setLoading(false)
    setError('Email o contraseña incorrectos.')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="login-email" className={styles.label}>
          Email
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          className={styles.input}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={loading}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'login-error' : undefined}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="login-password" className={styles.label}>
          Contraseña
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          className={styles.input}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={loading}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'login-error' : undefined}
        />
      </div>

      {error && (
        <p id="login-error" className={styles.error} role="alert">
          {error}
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={loading}>
        {loading ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )
}
