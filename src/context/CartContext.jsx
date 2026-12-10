// Responsable: P4
import { createContext } from 'react'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const value = {
    items: [],
    addToCart: () => {},
    removeFromCart: () => {},
    clearCart: () => {},
    totalItems: 0,
    totalPrice: 0,
    isOpen: false,
    toggleCart: () => {},
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
