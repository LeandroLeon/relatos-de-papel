// Responsable: P1
import styles from './NotFoundPage.module.css'
import {Link} from "react-router-dom";
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFoundPage() {
  useDocumentTitle('Página no encontrada')

  return (
    <section className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Página no encontrada</h1>
      <p className={styles.text}>
        Parece que esta página se ha perdido entre las estanterías.
      </p>
      <Link to="/" className={styles.button}>Inicio</Link>
    </section>
  )
}
