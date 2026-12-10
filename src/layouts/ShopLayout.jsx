// Responsable: P1
import { Outlet } from 'react-router-dom'
import CartPanel from '../components/cart/CartPanel.jsx'

export default function ShopLayout() {
  return (
    <>
      <Outlet />
      <CartPanel />
    </>
  )
}
