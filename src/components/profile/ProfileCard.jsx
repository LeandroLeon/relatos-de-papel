// Responsable: P2
import { formatDate } from './formatters.js'
import styles from './ProfileCard.module.css'

// Tarjeta con los datos del usuario.
// Recibe el usuario y qué hacer al pulsar «Cerrar sesión» desde la página (props).
export default function ProfileCard({ user, onLogout }) {
  return (
    <article className={styles.card}>
      <img
        className={styles.avatar}
        src={user.avatar}
        alt={`Avatar de ${user.name}`}
        width="96"
        height="96"
      />

      <div className={styles.info}>
        <h2 className={styles.name}>{user.name}</h2>

        <dl className={styles.data}>
          <dt>Email</dt>
          <dd>{user.email}</dd>

          <dt>Dirección de envío</dt>
          <dd>{user.address}</dd>

          <dt>Cliente desde</dt>
          <dd>{formatDate(user.memberSince)}</dd>
        </dl>

        <button type="button" className={styles.logout} onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </article>
  )
}
