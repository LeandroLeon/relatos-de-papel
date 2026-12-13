// Responsable: P2
import { Link } from 'react-router-dom'
import { formatDate, formatPrice } from './formatters.js'
import './OrderItem.css'

// Un pedido: cabecera (número, fecha y estado), libros comprados y total
export default function OrderItem({ order }) {
  return (
    <li className="order-item">
      <div className="order-item__header">
        <strong>Pedido {order.id}</strong>
        <span>{formatDate(order.date)}</span>
        <span>{order.status}</span>
      </div>

      <ul className="order-item__books">
        {order.items.map((item) => (
          <li key={item.bookId}>
            {item.quantity} × <Link to={`/libros/${item.bookId}`}>{item.title}</Link> ·{' '}
            {formatPrice(item.price * item.quantity)}
          </li>
        ))}
      </ul>

      <p className="order-item__total">
        Total: <strong>{formatPrice(order.total)}</strong>
      </p>
    </li>
  )
}
