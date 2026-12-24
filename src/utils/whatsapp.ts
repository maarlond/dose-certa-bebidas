import { siteConfig } from '../config/site'
import type { CartItem } from '../context/CartContext'
import { formatPrice } from './format'

interface OrderDetails {
  address?: string
  paymentMethod?: string
}

export function buildWhatsappMessage(
  items: CartItem[],
  subtotal: number,
  details: OrderDetails = {},
): string {
  const lines = items.map((item) => {
    const lineTotal = item.product.price * item.quantity
    const label = [item.product.name, item.product.detail].filter(Boolean).join(' ')
    return `${item.quantity}x ${label} — ${formatPrice(lineTotal)}`
  })

  return [
    'Olá! Quero fazer um pedido na Dose Certa 🍻',
    '',
    ...lines,
    '',
    `Total: ${formatPrice(subtotal)}`,
    '',
    `Endereço: ${details.address ?? ''}`.trimEnd(),
    `Forma de pagamento: ${details.paymentMethod ?? ''}`.trimEnd(),
  ].join('\n')
}

export function getWhatsappOrderUrl(
  items: CartItem[],
  subtotal: number,
  details: OrderDetails = {},
): string {
  const message = buildWhatsappMessage(items, subtotal, details)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function getWhatsappGenericUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}
