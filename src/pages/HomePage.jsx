// Responsable: P3
import { useState } from 'react'
import SearchBar from '../components/books/SearchBar.jsx'
import BookList from '../components/books/BookList.jsx'
import Loader from '../components/books/Loader.jsx'
import EmptyState from '../components/books/EmptyState.jsx'
import { useBookSearch } from '../hooks/useBookSearch.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import styles from './HomePage.module.css'

export default function HomePage() {
  useDocumentTitle('Catálogo')
  
  const [query, setQuery] = useState('')
  const { books, loading, error } = useBookSearch(query)

  function renderResults() {
    if (loading) return <Loader />
    if (error) {
      return (
        <p className={styles.error} role="alert">
          No se ha podido cargar el catálogo. Recarga la página para intentarlo de nuevo.
        </p>
      )
    }
    if (books.length === 0) return <EmptyState onClear={() => setQuery('')} />
    return <BookList books={books} />
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Catálogo</h1>
      <SearchBar value={query} onChange={setQuery} />
      <p className={styles.count} aria-live="polite">
        {!loading && !error && `${books.length} ${books.length === 1 ? 'libro' : 'libros'}`}
      </p>
      {renderResults()}
    </section>
  )
}
