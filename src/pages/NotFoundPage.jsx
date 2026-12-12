// Responsable: P1
import './NotFoundPage.css'
import {Link} from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <p className="not-found-page-code">404</p>
      <h1 className="not-found-page-title">Página no encontrada</h1>
      <p className="not-found-page-text">
        Parece que esta página se ha perdido entre las estanterías.
      </p>
      <Link to="/" className="not-found-page-button">Inicio</Link>
    </section>
  )
}
