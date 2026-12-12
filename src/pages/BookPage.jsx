// Responsable: P4
// Versión temporal para probar el carrito; la página real viene después
import { useCart } from '../hooks/useCart.js'
import { books } from '../data/books.js'

export default function BookPage() {
    // Leemos del carrito lo que vamos a probar
    const { items, addToCart, totalItems, totalPrice } = useCart()

    return (
        <div>
            <h1>Vista de libro</h1>
            <button onClick={() => addToCart(books[0])}>Añadir libro 1</button>
            <button onClick={() => addToCart(books[1])}>Añadir libro 2</button>
            <ul>
                {/* Una línea por cada libro del carrito, con su cantidad */}
                {items.map((item) => (
                    <li key={item.book.id}>
                        {item.book.title} × {item.quantity}
                    </li>
                ))}
            </ul>
            <p>Total de libros: {totalItems}</p>
            {/* toFixed(2) muestra siempre dos decimales */}
            <p>Total: {totalPrice.toFixed(2)} €</p>
        </div>
    )
}