// Responsable: P4
import AddToCartButton from './AddToCartButton.jsx'
import './BookDetail.css'

// Muestra todos los datos de un libro. Recibe el libro como prop.
export default function BookDetail({ book }) {
  return (
      <article className="book-detail">
        <img
            className="book-detail__cover"
            src={book.cover}
            alt={`Portada de ${book.title}`}
        />

        <div className="book-detail__info">
          <h1 className="book-detail__title">{book.title}</h1>
          <p className="book-detail__author">{book.author}</p>
          <p className="book-detail__price">{book.price.toFixed(2)} €</p>

          <AddToCartButton book={book} />

          <p className="book-detail__synopsis">{book.synopsis}</p>

          {/* Ficha técnica: lista de pares nombre / valor */}
          <dl className="book-detail__data">
            <dt>Editorial</dt>
            <dd>{book.publisher}</dd>
            <dt>Año</dt>
            <dd>{book.year}</dd>
            <dt>Género</dt>
            <dd>{book.genre}</dd>
            <dt>Páginas</dt>
            <dd>{book.pages}</dd>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </dl>
        </div>
      </article>
  )
}