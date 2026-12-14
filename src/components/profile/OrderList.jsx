// Responsable: P2
import OrderItem from './OrderItem.jsx'
import './OrderList.css'

// Lista de pedidos. Pinta los que recibe, sin decidir cuáles ni en qué orden.
export default function OrderList({ orders }) {
  if (orders.length === 0) {
    return <p>Todavía no has hecho ningún pedido.</p>
  }

  return (
    <ul className="order-list">
      {orders.map((order) => (
        <OrderItem key={order.id} order={order} />
      ))}
    </ul>
  )
}
