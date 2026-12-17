// Responsable: P2
import { createContext, useEffect, useState } from 'react'
import { login as loginRequest } from '../services/authService.js'
import { orders as mockOrders } from '../data/orders.js'

// Claves con las que se guarda la sesión en el navegador
const USER_KEY = 'relatos-de-papel-usuario'
const ORDERS_KEY = 'relatos-de-papel-pedidos'

// Lee un valor de localStorage; si no hay nada o está dañado, devuelve el valor por defecto
function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

// Guarda un valor en localStorage (o lo borra si es null)
function writeStorage(key, value) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Si el navegador no deja guardar, la app sigue funcionando sin persistencia
  }
}

// El modelo de pedido usa bookId en cada libro. El checkout los manda con id,
// así que aquí se adaptan para que el perfil reciba siempre el mismo formato.
function normalizeOrder(order) {
  return {
    ...order,
    items: (order.items ?? []).map(({ id, bookId, ...item }) => ({ bookId: bookId ?? id, ...item })),
  }
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // La sesión se recupera al arrancar, ya en el primer render.
  // Así, al recargar /perfil, la ruta protegida ve al usuario y no redirige a /login.
  const [user, setUser] = useState(() => readStorage(USER_KEY, null))

  // Pedidos creados desde el checkout (los de data/orders.js son fijos)
  const [newOrders, setNewOrders] = useState(() => readStorage(ORDERS_KEY, []))

  // Cada vez que cambia el usuario, se guarda; si se cierra sesión, se borra
  useEffect(() => {
    writeStorage(USER_KEY, user)
  }, [user])

  // Los pedidos nuevos también se guardan, para que sigan en el perfil al recargar
  useEffect(() => {
    writeStorage(ORDERS_KEY, newOrders)
  }, [newOrders])

  // Devuelve true si el login es correcto y false si no
  async function login(email, password) {
    const loggedUser = await loginRequest(email, password)
    if (!loggedUser) return false
    setUser(loggedUser)
    return true
  }

  function logout() {
    setUser(null)
  }

  // Añade un pedido al principio de la lista del usuario conectado.
  // Rellena los campos que no vengan (id, fecha y estado) y devuelve el pedido creado.
  function addOrder(order) {
    if (!user) return null

    const fullOrder = normalizeOrder({
      id: `o${Date.now()}`,
      date: new Date().toISOString(),
      status: 'Procesando',
      ...order,
      userId: user.id,
    })

    setNewOrders((current) => [fullOrder, ...current])
    return fullOrder
  }

  // Pedidos del usuario conectado: primero los nuevos y después los de ejemplo
  const orders = user
    ? [...newOrders, ...mockOrders].filter((order) => order.userId === user.id)
    : []

  const value = {
    user,
    isAuthenticated: user !== null,
    login,
    logout,
    orders,
    addOrder,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
