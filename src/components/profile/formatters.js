// Responsable: P2
// Funciones para mostrar fechas y precios en formato español.

const dateFormatter = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const priceFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

// '2026-11-20' → '20 de noviembre de 2026'
export function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate))
}

// 18.9 → '18,90 €'
export function formatPrice(amount) {
  return priceFormatter.format(amount)
}
