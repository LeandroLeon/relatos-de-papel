// Responsable: P3
import { books } from '../data/books.js'

export function getBooks() {
  return Promise.resolve(books)
}

export function getBookById(id) {
  return Promise.resolve(books.find((book) => book.id === id))
}
