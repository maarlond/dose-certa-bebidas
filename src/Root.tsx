import { StrictMode } from 'react'
import App from './App'
import { CartProvider } from './context/CartContext'

export default function Root() {
  return (
    <StrictMode>
      <CartProvider>
        <App />
      </CartProvider>
    </StrictMode>
  )
}
