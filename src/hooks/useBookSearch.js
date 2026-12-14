// Responsable: P3
import { useEffect, useState } from 'react'
import { getBooks } from '../services/booksService.js'

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

export function useBookSearch(query) {
  const [allBooks, setAllBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadBooks() {
      try {
        const data = await getBooks()
        if (!ignore) setAllBooks(data)
      } catch (err) {
        if (!ignore) setError(err)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadBooks()

    return () => {
      ignore = true
    }
  }, [])

  const search = normalize(query)

  const books = allBooks.filter((book) =>
    normalize(book.title).includes(search)
  )

  return { books, loading, error }
}