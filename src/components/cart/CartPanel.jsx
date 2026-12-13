// Responsable: P4
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart.js'
import CartItem from './CartItem.jsx'
import CartToggleButton from './CartToggleButton.jsx'
import './CartPanel.css'

// Panel lateral del carrito. Se muestra en el catálogo y en la vista de libro
// (lo coloca ShopLayout). Incluye su propio botón flotante para abrirlo.
export default function CartPanel() {
  const { items, totalItems, totalPrice, isOpen, toggleCart } = useCart()
  const navigate = useNavigate()

  // Con el panel abierto, la tecla Escape lo cierra
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') toggleCart()
    }

    window.addEventListener('keydown', handleKeyDown)
    // Al cerrarse el panel (o salir de la página), dejamos de escuchar la tecla
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, toggleCart])

  function goToCheckout() {
    toggleCart() // cerramos el panel antes de cambiar de página
    navigate('/checkout')
  }

  const isEmpty = items.length === 0

  return (
      <>
        <CartToggleButton />

        {/* Fondo oscuro detrás del panel; al hacer clic en él, se cierra */}
        <div
            className={`cart-panel__overlay ${isOpen ? 'cart-panel__overlay--visible' : ''}`}
            onClick={toggleCart}
        />

        <aside
            className={`cart-panel ${isOpen ? 'cart-panel--open' : ''}`}
            aria-hidden={!isOpen}
            aria-label="Carrito"
        >
          <header className="cart-panel__header">
            <h2 className="cart-panel__title">Tu carrito ({totalItems})</h2>
            <button
                type="button"
                className="cart-panel__close"
                onClick={toggleCart}
                aria-label="Cerrar carrito"
            >
              ×
            </button>
          </header>

          {isEmpty ? (
              <p className="cart-panel__empty">Tu carrito está vacío.</p>
          ) : (
              <ul className="cart-panel__list">
                {items.map((item) => (
                    <CartItem key={item.book.id} item={item} />
                ))}
              </ul>
          )}

          <footer className="cart-panel__footer">
            <p className="cart-panel__total">
              Total: <strong>{totalPrice.toFixed(2)} €</strong>
            </p>
            <button
                type="button"
                className="btn btn-primary cart-panel__checkout"
                onClick={goToCheckout}
                disabled={isEmpty}
            >
              Ir al checkout
            </button>
          </footer>
        </aside>
      </>
  )
}