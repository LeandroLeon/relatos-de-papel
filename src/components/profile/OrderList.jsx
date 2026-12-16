// Responsable: P2
import OrderItem from './OrderItem.jsx'
import styles from './OrderList.module.css'

// Lista de pedidos. Pinta los que recibe, sin decidir cuáles ni en qué orden.
export default function OrderList({ orders }) {
  if (orders.length === 0) {
    return <p className={styles.empty}>Todavía no has hecho ningún pedido.</p>
  }

  return (
    <ul className={styles.list}>
      {orders.map((order) => (
        <OrderItem key={order.id} order={order} />
      ))}
    </ul>
  )
}
