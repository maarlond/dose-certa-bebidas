import { Icon } from '../Icon'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'

interface CartBarProps {
  isOpen: boolean
  onOpenCart: () => void
}

export function CartBar({ isOpen, onOpenCart }: CartBarProps) {
  const { totalItems, subtotal } = useCart()

  if (totalItems === 0) return null

  return (
    <div hidden={isOpen} className="cart-shortcut fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:bottom-5 sm:left-auto sm:right-5 sm:p-0">
      <button
        type="button"
        onClick={onOpenCart}
        aria-haspopup="dialog"
        className="safe-bottom flex w-full animate-fade-up items-center justify-between rounded-2xl bg-brand-gradient px-5 py-4 text-white shadow-glow focus-visible:outline-neon-lime sm:grid sm:grid-cols-[auto_1fr] sm:gap-x-3 sm:border sm:border-white/20 sm:bg-base-800 sm:bg-none sm:p-3 sm:pr-5 sm:text-left sm:shadow-xl sm:transition-colors sm:hover:border-neon-pink"
      >
        <span className="mr-2 sm:row-span-2 sm:mr-0 sm:grid sm:h-11 sm:w-11 sm:place-items-center sm:rounded-xl sm:bg-brand-gradient">
          <Icon name="cart" />
        </span>
        <span className="mr-auto flex items-center gap-2 text-sm font-bold">
          Ver pedido <span key={totalItems} className="inline-block animate-pop">({totalItems})</span>
        </span>
        <span className="text-sm font-bold sm:text-base sm:text-neon-lime"><span className="sr-only">Subtotal </span>{formatPrice(subtotal)}</span>
      </button>
    </div>
  )
}
