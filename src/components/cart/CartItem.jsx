// Responsable: P4
import { useCart } from '../../hooks/useCart.js'
import './CartItem.css'

// Una línea del carrito: portada, título, precio y botones de cantidad.
// Recibe como prop una entrada del carrito: { book, quantity }
export default function CartItem({ item }) {
  const { addToCart, decreaseQuantity, removeFromCart } = useCart()
  const { book, quantity } = item

  return (
      book != null ?
      <li className="cart-item">
        <img className="cart-item__cover" src={book.cover} alt="" />

        <div className="cart-item__info">
          <p className="cart-item__title">{book.title}</p>
          <p className="cart-item__price">{book.price.toFixed(2)} €</p>

          <div className="cart-item__controls">
            <button
                type="button"
                className="cart-item__button"
                onClick={() => decreaseQuantity(book.id)}
                aria-label={`Quitar una unidad de ${book.title}`}
            >
              −
            </button>
            <span className="cart-item__quantity">{quantity}</span>
            <button
                type="button"
                className="cart-item__button"
                onClick={() => addToCart(book)}
                aria-label={`Añadir una unidad de ${book.title}`}
            >
              +
            </button>
            <button
                type="button"
                className="cart-item__remove"
                onClick={() => removeFromCart(book.id)}
            >
              Eliminar
            </button>
          </div>
        </div>

        {/* Subtotal de esta línea: precio × cantidad */}
        <p className="cart-item__subtotal">{(book.price * quantity).toFixed(2)} €</p>
      </li>
          :
      <h1>El item es null</h1>
  )
}