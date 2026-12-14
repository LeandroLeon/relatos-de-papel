// Responsable: P3
import styles from './EmptyState.module.css'

export default function EmptyState({ onClear }) {
  return (
    <div className={styles.empty}>
      <p className={styles.title}>No hay libros con ese título</p>
      <p className={styles.text}>Revisa el texto o prueba con una sola palabra.</p>
      <button type="button" className={`btn ${styles.button}`} onClick={onClear}>
        Ver todos los libros
      </button>
    </div>
  )
}
