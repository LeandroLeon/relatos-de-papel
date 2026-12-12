// Responsable: P4
import { createContext, useState } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext(null)

export function CartProvider({ children }) {
  // Memoria del carrito: empieza como una lista vacía.
  // items = la lista actual; setItems = la única forma de cambiarla.
  const [items, setItems] = useState([])

  function addToCart(book) {
    setItems((currentItems) => {
      // ¿El libro ya está en el carrito?
      const existing = currentItems.find((item) => item.book.id === book.id)

      if (existing) {
        // Sí: lista nueva, igual pero con la cantidad de ese libro +1
        return currentItems.map((item) =>
            item.book.id === book.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        )
      }

      // No: lista nueva = lo que había + este libro con cantidad 1
      return [...currentItems, { book, quantity: 1 }]
    })
  }

  // De momento, el resto sigue siendo provisional (pasos siguientes)
  const value = {
    items,
    addToCart,
    removeFromCart: () => {},
    clearCart: () => {},
    totalItems: 0,
    totalPrice: 0,
    isOpen: false,
    toggleCart: () => {},
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}