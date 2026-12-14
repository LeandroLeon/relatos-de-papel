// Responsable: P4
import { useCart } from '../../hooks/useCart.js'
import './AddToCartButton.css'

// TODO (P4): valorar mostrar "Ya tienes N en el carrito" junto al botón
// Botón para añadir un libro al carrito. Recibe el libro como prop.
export default function AddToCartButton({ book }) {
  const { addToCart } = useCart()

  // Si no quedan unidades, el botón se desactiva
  const soldOut = book.stock === 0

  return (
      <button
          type="button"
          // TODO (P4) estilos-globales: "btn btn-primary" recogerá los botones comunes si se definen
          className="btn btn-primary add-to-cart-button"
          onClick={() => addToCart(book)}
          disabled={soldOut}
      >
        {soldOut ? 'Agotado' : 'Añadir al carrito'}
      </button>
  )
}