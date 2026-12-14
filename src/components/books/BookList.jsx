// Responsable: P3
import BookCard from './BookCard.jsx'
import styles from './BookList.module.css'

export default function BookList({ books }) {
  return (
    <ul className={styles.list}>
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  )
}
