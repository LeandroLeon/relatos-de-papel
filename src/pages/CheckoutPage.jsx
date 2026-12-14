// pages/CheckoutPage.jsx
import {Link, useNavigate} from 'react-router-dom'
import {useContext, useState} from "react";
import CartItem from "../components/cart/CartItem.jsx";
import {CartContext} from "../context/CartContext.jsx";


const initialForm = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    postalCode: '',
    city: '',
    province: '',
    notes: '',
}

function validate(form) {
    const errors = {}
    if (!form.fullName.trim()) errors.fullName = 'Indica tu nombre completo'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Email no válido'
    if (!/^\d{9}$/.test(form.phone)) errors.phone = 'El teléfono debe tener 9 dígitos'
    if (!form.address.trim()) errors.address = 'Indica la dirección'
    if (!/^\d{5}$/.test(form.postalCode)) errors.postalCode = 'El código postal debe tener 5 dígitos'
    if (!form.city.trim()) errors.city = 'Indica la ciudad'
    if (!form.province.trim()) errors.province = 'Indica la provincia'
    return errors
}

export default function CheckoutPage() {
    const { items, totalItems, totalPrice, clearCart } = useContext(CartContext)
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()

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
        console.log("Carrito submit")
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

                <Field label="Nombre completo" name="fullName" value={form.fullName}
                       onChange={handleChange} error={errors.fullName} autoComplete="name" />
                <Field label="Email" name="email" type="email" value={form.email}
                       onChange={handleChange} error={errors.email} autoComplete="email" />
                <Field label="Teléfono" name="phone" type="tel" value={form.phone}
                       onChange={handleChange} error={errors.phone} autoComplete="tel" />
                <Field label="Dirección" name="address" value={form.address}
                       onChange={handleChange} error={errors.address} autoComplete="street-address"
                       placeholder="Calle, número, piso..." />
                <Field label="Código postal" name="postalCode" value={form.postalCode}
                       onChange={handleChange} error={errors.postalCode} autoComplete="postal-code"
                       inputMode="numeric" maxLength={5} />
                <Field label="Ciudad" name="city" value={form.city}
                       onChange={handleChange} error={errors.city} autoComplete="address-level2" />
                <Field label="Provincia" name="province" value={form.province}
                       onChange={handleChange} error={errors.province} autoComplete="address-level1" />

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