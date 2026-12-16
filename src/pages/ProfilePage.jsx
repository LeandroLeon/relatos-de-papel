// Responsable: P2
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import ProfileCard from '../components/profile/ProfileCard.jsx'
import OrderList from '../components/profile/OrderList.jsx'
import styles from './ProfilePage.module.css'

// El enunciado pide mostrar los últimos cinco pedidos
const MAX_ORDERS = 5

export default function ProfilePage() {
  useDocumentTitle('Mi perfil')
  const { user, orders, logout } = useAuth()
  const navigate = useNavigate()

  // La ruta protegida (P1) impide llegar aquí sin sesión; por si acaso, no pintamos nada
  if (!user) {
    return null
  }

  // Del más reciente al más antiguo, y solo los cinco primeros.
  // Se copia la lista antes de ordenar porque sort() modifica el array original.
  const latestOrders = [...orders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, MAX_ORDERS)

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Mi perfil</h1>

      <ProfileCard user={user} onLogout={handleLogout} />

      <h2 className={styles.sectionTitle}>Últimos pedidos</h2>
      <OrderList orders={latestOrders} />
    </section>
  )
}
