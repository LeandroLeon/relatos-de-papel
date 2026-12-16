// Responsable: P4
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getBookById } from '../services/booksService.js'
import BookDetail from '../components/book-detail/BookDetail.jsx'
import './BookPage.css'

export default function BookPage() {
    // Id del libro, sacado de la dirección: en /libros/b001, id = 'b001'
    const { id } = useParams()

    // Resultado de la búsqueda: para qué id es y qué libro se encontró
    const [result, setResult] = useState({ id: null, book: null })

    // Cada vez que cambia el id, pedimos ese libro al servicio
    useEffect(() => {
        // Si el usuario cambia de libro antes de recibir la respuesta,
        // ignoramos la respuesta antigua
        let cancelled = false

        getBookById(id).then((found) => {
            if (!cancelled) {
                setResult({ id, book: found ?? null })
            }
        })

        return () => {
            cancelled = true
        }
    }, [id])

    // Mientras el resultado no sea del id actual, seguimos cargando
    const loading = result.id !== id

    if (loading) {
        return <p className="book-page__message">Cargando libro…</p>
    }

    if (!result.book) {
        return (
            <div className="book-page__message">
                <p>Libro no encontrado.</p>
                <Link to="/libros">Volver al catálogo</Link>
            </div>
        )
    }

    return (
        <main className="book-page">
            <BookDetail book={result.book} />
        </main>
    )
}