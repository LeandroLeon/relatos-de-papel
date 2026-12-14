// Responsable: P3
import styles from './SearchBar.module.css'

export default function SearchBar({ value, onChange }) {
  return (
    <form className={styles.form} role="search" onSubmit={(event) => event.preventDefault()}>
      <label className={styles.label} htmlFor="book-search">
        Buscar por título
      </label>
      <input
        id="book-search"
        className={styles.input}
        type="search"
        placeholder="Por ejemplo, Rayuela"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </form>
  )
}
