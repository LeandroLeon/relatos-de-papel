// Responsable: P2
import { formatDate } from './formatters.js'
import './ProfileCard.css'

// Tarjeta con los datos del usuario.
// Recibe el usuario y qué hacer al pulsar «Cerrar sesión» desde la página (props).
export default function ProfileCard({ user, onLogout }) {
  return (
    <article className="profile-card">
      <img
        className="profile-card__avatar"
        src={user.avatar}
        alt={`Avatar de ${user.name}`}
        width="100"
        height="100"
      />

      <div>
        <h2>{user.name}</h2>

        <dl className="profile-card__data">
          <dt>Email</dt>
          <dd>{user.email}</dd>

          <dt>Dirección de envío</dt>
          <dd>{user.address}</dd>

          <dt>Cliente desde</dt>
          <dd>{formatDate(user.memberSince)}</dd>
        </dl>

        <button type="button" className="btn" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </article>
  )
}
