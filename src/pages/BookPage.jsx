// Responsable: P4
// Versión temporal para probar el carrito; la página real viene después
import { useCart } from '../hooks/useCart.js'
import { books } from '../data/books.js'

export default function BookPage() {
    // Leemos del carrito lo que vamos a probar
    const { items, addToCart, removeFromCart, decreaseQuantity, clearCart, totalItems, totalPrice, isOpen, toggleCart, } = useCart()

    return (
        <div>
            <h1>Vista de libro</h1>
            <button onClick={() => addToCart(books[0])}>Añadir libro 1</button>
            <button onClick={() => addToCart(books[1])}>Añadir libro 2</button>
            <ul>
                {/* Una línea por cada libro del carrito, con su cantidad */}
                {items.map((item) => (
                    <li key={item.book.id}>
                        {item.book.title}{' '}
                        <button onClick={() => decreaseQuantity(item.book.id)}>−</button>
                        {' '}{item.quantity}{' '}
                        <button onClick={() => addToCart(item.book)}>+</button>{' '}
                        <button onClick={() => removeFromCart(item.book.id)}>Quitar</button>
                    </li>
                ))}
            </ul>
            <p>Total de libros: {totalItems}</p>
            {/* toFixed(2) muestra siempre dos decimales */}
            <p>Total: {totalPrice.toFixed(2)} €</p>
            <button onClick={clearCart}>Vaciar carrito</button>
            {/* Prueba temporal del panel */}
            <p>Panel: {isOpen ? 'abierto' : 'cerrado'}</p>
            <button onClick={toggleCart}>Abrir / cerrar panel</button>
        </div>
    )
}