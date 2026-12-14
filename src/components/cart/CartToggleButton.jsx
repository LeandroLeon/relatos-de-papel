// Responsable: P4
import { useCart } from '../../hooks/useCart.js'
import './CartToggleButton.css'

// Botón flotante para abrir o cerrar el carrito, con el número de libros
export default function CartToggleButton() {
  const { totalItems, toggleCart } = useCart()

  return (
      <button
          type="button"
          className="cart-toggle-button"
          onClick={toggleCart}
          aria-label={`Abrir carrito (${totalItems} libros)`}
      >
        🛒
        {/* El contador solo aparece si hay algo en el carrito */}
        {totalItems > 0 && <span className="cart-toggle-button__count">{totalItems}</span>}
      </button>
  )
}