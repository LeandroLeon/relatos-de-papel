// Responsable: P4
import { useState, useEffect } from 'react'

// Funciona como useState, pero guarda el valor en el navegador (localStorage)
// para que no se pierda al recargar la página.
// key = nombre con el que se guarda; initialValue = valor si no hay nada guardado
export function useLocalStorage(key, initialValue) {
  // Al arrancar: si hay algo guardado con esa clave, lo usamos; si no, el valor inicial
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      // Si lo guardado está dañado o el navegador no deja leer, empezamos de cero
      return initialValue
    }
  })

  // Cada vez que cambia el valor, lo guardamos
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Si el navegador no deja guardar, seguimos funcionando sin guardar
    }
  }, [key, value])

  // Devolvemos lo mismo que useState: el valor y la función para cambiarlo
  return [value, setValue]
}