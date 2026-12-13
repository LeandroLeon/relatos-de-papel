// Responsable: P4
import { createContext, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext(null)

export function CartProvider({ children }) {
  // Memoria del carrito: empieza como una lista vacía.
  // items = la lista actual; setItems = la única forma de cambiarla.

  // Memoria del carrito, guardada en el navegador para que sobreviva a una recarga
  const [items, setItems] = useLocalStorage('relatos-de-papel-carrito', [])
  // ¿Está abierto el panel del carrito? Empieza cerrado.
  const [isOpen, setIsOpen] = useState(false)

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
    // Abrimos el panel para que el usuario vea que se ha añadido
    setIsOpen(true)
  }
  // Quita un libro del carrito (entero, con todas sus unidades)
  function removeFromCart(bookId) {
    setItems((currentItems) =>
        // Lista nueva con todos los libros menos el que tiene ese id
        currentItems.filter((item) => item.book.id !== bookId)
    )
  }
  // Quita una unidad de un libro; si era la última, quita la línea
  function decreaseQuantity(bookId) {
    setItems((currentItems) =>
        currentItems
            // Primero restamos 1 a la cantidad de ese libro
            .map((item) =>
                item.book.id === bookId
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
            // Después quitamos las líneas que se hayan quedado a 0
            .filter((item) => item.quantity > 0)
    )
  }

  // Vacía el carrito (se usa después del pago en el checkout)
  function clearCart() {
    setItems([])
  }
  // Abre el panel si está cerrado y lo cierra si está abierto
  function toggleCart() {
    setIsOpen((currentlyOpen) => !currentlyOpen)
  }

  // De momento, el resto sigue siendo provisional (pasos siguientes)
  // Número total de libros (sumando cantidades): 2 del libro 1 + 1 del libro 2 = 3
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  // Precio total: suma de precio × cantidad de cada libro
  const totalPrice = items.reduce(
      (sum, item) => sum + item.book.price * item.quantity,
      0
  )
  const value = {
    items,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isOpen,
    toggleCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}