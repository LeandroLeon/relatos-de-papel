// pages/CheckoutPage.jsx
import {Link, useNavigate} from 'react-router-dom'
import {useContext, useState} from "react";
import CartItem from "../components/cart/CartItem.jsx";
import {CartContext} from "../context/CartContext.jsx";
import {AuthContext} from "../context/AuthContext.jsx";
import {useDocumentTitle} from "../hooks/useDocumentTitle.js";
import './CheckoutPage.css'

function validate(form) {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Indica tu nombre completo'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Email no válido'
    if (!/^\d{9}$/.test(form.phone)) errors.phone = 'El teléfono debe tener 9 dígitos'
    if (!form.address.trim()) errors.address = 'Indica la dirección'
    return errors
}

export default function CheckoutPage() {
    useDocumentTitle('Checkout')
    const { items, totalItems, totalPrice, clearCart } = useContext(CartContext)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()
    const {user, addOrder} = useContext(AuthContext)

    const initialForm = {
        name: user.name ? user.name : '',
        email: user.email ? user.email : '',
        phone: '',
        address: user.address ? user.address : '',
        notes: '',
    }

    const [form, setForm] = useState(initialForm)

    function getOrderFromCart() {
        const cartItems = items.map(({book: {id, title, price}, quantity}) => ({id, title, price, quantity}))
        return {items: cartItems, total: totalPrice,}
    }

    function handleChange(e) {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        // Si el campo tenía error, lo quitamos al escribir
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        const newErrors = validate(form)
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            // Llevamos el foco al primer campo con error para que el usuario lo vea
            const firstError = Object.keys(newErrors)[0]
            e.currentTarget.elements[firstError]?.focus()
            return
        }
        addOrder(getOrderFromCart())
        window.alert(`¡Pedido realizado! Total: ${totalPrice.toFixed(2)} €`)
        clearCart()
        navigate('/libros')
    }

    if (items.length === 0) {
        return (
            <div className="checkout checkout--empty">
                <h1 className="checkout__title">Checkout</h1>
                <p className="checkout__subtitle">Tu carrito está vacío.</p>
                <Link to="/libros" className="checkout__link-button">Ver libros</Link>
            </div>
        )
    }

    return (
        <div className="checkout">
            <header className="checkout__header">
                <h1 className="checkout__title">Checkout</h1>
                <p className="checkout__subtitle">Revisa tu pedido y dinos dónde te lo enviamos.</p>
            </header>

            <section className="checkout__summary" aria-labelledby="checkout-summary-title">
                <h2 id="checkout-summary-title" className="checkout__section-title">
                    Tu pedido ({totalItems} {totalItems === 1 ? 'libro' : 'libros'})
                </h2>
                <ul className="checkout__list">
                    {items.map((item) => (
                        <CartItem key={item.book.id} item={item} />
                    ))}
                </ul>
                <dl className="checkout__totals">
                    <div className="checkout__totals-row">
                        <dt>Subtotal</dt>
                        <dd>{totalPrice.toFixed(2)} €</dd>
                    </div>
                    <div className="checkout__totals-row">
                        <dt>Envío</dt>
                        <dd className="checkout__free">Gratis</dd>
                    </div>
                    <div className="checkout__totals-row checkout__totals-row--total">
                        <dt>Total</dt>
                        <dd>{totalPrice.toFixed(2)} €</dd>
                    </div>
                </dl>
                <Link to="/libros" className="checkout__back">Seguir comprando</Link>
            </section>

            <form className="checkout__form" onSubmit={handleSubmit} noValidate>
                <h2 className="checkout__section-title">Datos de envío</h2>

                <Field label="Nombre completo" name="name" value={form.name}
                       onChange={handleChange} error={errors.name} autoComplete="name" />
                <Field label="Email" name="email" type="email" value={form.email}
                       onChange={handleChange} error={errors.email} autoComplete="email" />
                <Field label="Teléfono" name="phone" type="tel" value={form.phone}
                       onChange={handleChange} error={errors.phone} autoComplete="tel"
                       inputMode="numeric" placeholder="600123456" />
                <Field label="Dirección" name="address" value={form.address}
                       onChange={handleChange} error={errors.address} autoComplete="street-address"
                       placeholder="Calle, número, piso..." />
                <label className="checkout__field">
                    <span className="checkout__label">Notas para el repartidor (opcional)</span>
                    <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} />
                </label>

                <button type="submit" className="checkout__submit">
                    Confirmar pedido · {totalPrice.toFixed(2)} €
                </button>
            </form>
        </div>
    )
}

// Pequeño componente para no repetir label + input + error en cada campo
function Field({ label, name, error, ...inputProps }) {
    const errorId = `${name}-error`
    return (
        <label className="checkout__field">
            <span className="checkout__label">{label}</span>
            <input name={name} aria-invalid={!!error}
                   aria-describedby={error ? errorId : undefined} {...inputProps} />
            {error && <span id={errorId} className="checkout__error" role="alert">{error}</span>}
        </label>
    )
}
