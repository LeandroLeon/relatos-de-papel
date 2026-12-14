// Responsable: P3
import { books } from '../data/books.js'

const DELAY_MS = 1000

// Simula la latencia de una llamada al back-end.
function simulateRequest(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), DELAY_MS)
  })
}

export function getBooks() {
  return simulateRequest(books)
}

export function getBookById(id) {
  return simulateRequest(books.find((book) => book.id === id))
}
