import { useEffect, useRef, useState } from 'react'
import { useCart } from '../../context/CartContext'

export function CartFeedback() {
  const { items, restored } = useCart()
  const previous = useRef<typeof items | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!restored) return
    const before = previous.current
    previous.current = items
    if (!before || items === before) return

    const current = items.find((item) => !before.includes(item))
    const removed = before.find((item) => !items.includes(item))
    if (current) {
      setMessage(`${current.product.name} · ${current.quantity} no carrinho`)
    } else if (removed) {
      setMessage(items.length ? `${removed.product.name} · Removido` : 'Carrinho vazio')
    }

    const timer = window.setTimeout(() => setMessage(''), 1800)
    return () => window.clearTimeout(timer)
  }, [items, restored])

  return (
    <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-3 top-2 z-[70] flex justify-center sm:top-auto sm:bottom-6 sm:right-56 lg:right-3">
      {message && (
        <span key={message} className="cart-feedback rounded-2xl border border-white/20 bg-base-900 px-4 py-2 text-center text-sm font-semibold text-white shadow-lg">
          {message}
        </span>
      )}
    </div>
  )
}
