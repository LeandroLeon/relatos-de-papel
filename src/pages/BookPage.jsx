// Responsable: P4
// Versión temporal para probar el carrito; la página real viene después
import { useCart } from '../hooks/useCart.js'
import { books } from '../data/books.js'

export default function BookPage() {
  // Leemos el carrito desde el contexto
  const { items, addToCart } = useCart()

  return (
      <div>
        <h1>Vista de libro</h1>
        <button onClick={() => addToCart(books[0])}>Añadir libro 1</button>
        <button onClick={() => addToCart(books[1])}>Añadir libro 2</button>
        <p>Libros distintos en el carrito: {items.length}</p>
        <ul>
          {/* Una línea por cada libro del carrito, con su cantidad */}
          {items.map((item) => (
              <li key={item.book.id}>
                {item.book.title} × {item.quantity}
              </li>
          ))}
        </ul>
      </div>
  )
}