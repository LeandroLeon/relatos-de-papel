// Responsable: P2
import { Link } from 'react-router-dom'
import { formatDate, formatPrice } from './formatters.js'
import styles from './OrderItem.module.css'

// Un pedido: cabecera (número, fecha y estado), libros comprados y total
export default function OrderItem({ order }) {
  return (
    <li className={styles.item}>
      <div className={styles.header}>
        <strong className={styles.number}>Pedido {order.id}</strong>
        <span className={styles.date}>{formatDate(order.date)}</span>
        {/* data-status permite dar un color distinto a cada estado desde el CSS */}
        <span className={styles.status} data-status={order.status}>
          {order.status}
        </span>
      </div>

      <ul className={styles.books}>
        {order.items.map((item) => (
          <li key={item.bookId} className={styles.book}>
            <span>
              <span className={styles.quantity}>{item.quantity} ×</span>{' '}
              <Link to={`/libros/${item.bookId}`} className={styles.bookLink}>
                {item.title}
              </Link>
            </span>
            <span className={styles.price}>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <p className={styles.total}>
        Total <strong>{formatPrice(order.total)}</strong>
      </p>
    </li>
  )
}
