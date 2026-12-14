// Responsable: P2
import { users } from '../data/users.js'

// Retardo para simular el tiempo de respuesta de un back-end real
const FAKE_DELAY_MS = 500

// Busca un usuario con ese email y contraseña.
// Devuelve una Promise que se resuelve con el usuario (sin la contraseña)
// o con null si los datos no coinciden.
export function login(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // El email no distingue mayúsculas ni espacios sobrantes; la contraseña sí
      const normalizedEmail = (email ?? '').trim().toLowerCase()

      const found = users.find(
        (user) => user.email.toLowerCase() === normalizedEmail && user.password === password,
      )

      if (!found) {
        resolve(null)
        return
      }

      // Copia del usuario sin la contraseña: así nunca llega al estado ni a localStorage
      const safeUser = { ...found }
      delete safeUser.password
      resolve(safeUser)
    }, FAKE_DELAY_MS)
  })
}
