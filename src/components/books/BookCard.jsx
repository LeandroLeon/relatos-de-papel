// Responsable: P3
import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './BookCard.module.css'

const priceFormatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

// Toda la tarjeta enlaza al libro. El carrito solo se usa desde la vista de libro.
export default function BookCard({ book }) {
  const [coverFailed, setCoverFailed] = useState(false)

  return (
    <Link to={`/libros/${book.id}`} className={styles.card}>
      <div className={styles.cover}>
        {coverFailed ? (
          <span className={styles.fallback}>Portada no disponible</span>
        ) : (
          <img
            className={styles.image}
            src={book.cover}
            alt=""
            loading="lazy"
            onError={() => setCoverFailed(true)}
          />
        )}
      </div>
      <h2 className={styles.title}>{book.title}</h2>
      <p className={styles.author}>{book.author}</p>
      <p className={styles.price}>{priceFormatter.format(book.price)}</p>
    </Link>
  )
}
