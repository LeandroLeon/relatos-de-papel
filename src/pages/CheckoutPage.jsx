// pages/CheckoutPage.jsx
import {Link, useNavigate} from 'react-router-dom'
import {useContext, useState} from "react";
import CartItem from "../components/cart/CartItem.jsx";
import {CartContext} from "../context/CartContext.jsx";
import {AuthContext} from "../context/AuthContext.jsx";

function validate(form) {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Indica tu nombre completo'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Email no válido'
    if (!/^\d{9}$/.test(form.phone)) errors.phone = 'El teléfono debe tener 9 dígitos'
    if (!form.address.trim()) errors.address = 'Indica la dirección'
    return errors
}

export default function CheckoutPage() {
    const { items, totalItems, totalPrice, clearCart } = useContext(CartContext)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()
    const {user, addOrder} = useContext(AuthContext)

    const initialForm = {
        name: user.name ? user.name : '',
        email: user.email ? user.email : '',
        phone: '',
        address: user.address ? user.address : '',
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
            return
        }
        addOrder(getOrderFromCart())
        window.alert(`¡Pedido realizado! Total: ${totalPrice.toFixed(2)} €`)
        clearCart()
        navigate('/libros')
    }

    if (items.length === 0) {
        return (
            <div className="checkout">
                <h1>Checkout</h1>
                <p>Tu carrito está vacío.</p>
                <Link to="/libros">Ver libros</Link>
            </div>
        )
    }

    return (
        <div className="checkout">
            <h1>Checkout</h1>

            <section className="checkout__summary">
                <h2>Tu pedido ({totalItems} {totalItems === 1 ? 'libro' : 'libros'})</h2>
                {items.map((item) => (
                    <CartItem key={item.book.id} item={item} />
                ))}
            </section>

            <form className="checkout__form" onSubmit={handleSubmit} noValidate>
                <h2>Datos de envío</h2>

                <Field label="Nombre completo" name="name" value={form.name}
                       onChange={handleChange} error={errors.name} autoComplete="name" />
                <Field label="Email" name="email" type="email" value={form.email}
                       onChange={handleChange} error={errors.email} autoComplete="email" />
                <Field label="Teléfono" name="phone" type="tel" value={form.phone}
                       onChange={handleChange} error={errors.phone} autoComplete="tel" />
                <Field label="Dirección" name="address" value={form.address}
                       onChange={handleChange} error={errors.address} autoComplete="street-address"
                       placeholder="Calle, número, piso..." />
                <label className="checkout__field">
                    Notas para el repartidor (opcional)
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
    return (
        <label className="checkout__field">
            {label}
            <input name={name} aria-invalid={!!error} {...inputProps} />
            {error && <span className="checkout__error">{error}</span>}
        </label>
    )
}