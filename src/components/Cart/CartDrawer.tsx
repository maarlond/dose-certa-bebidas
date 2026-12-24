import { Icon } from '../Icon'
import { categories } from '../../data/categories'
import { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'
import { getWhatsappOrderUrl } from '../../utils/whatsapp'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, increaseQuantity, decreaseQuantity, removeItem, subtotal } = useCart()
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')

  const [ageConfirmed, setAgeConfirmed] = useState(false)
  const requiresAgeCheck = items.some(({ product }) =>
    categories.some((category) => category.id === product.category && category.requiresAgeCheck),
  )
  const canCheckout = !requiresAgeCheck || ageConfirmed

  useEffect(() => {
    if (!isOpen || !requiresAgeCheck) setAgeConfirmed(false)
  }, [isOpen, requiresAgeCheck])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  const isEmpty = items.length === 0
  const finalWhatsappUrl = getWhatsappOrderUrl(items, subtotal, { address, paymentMethod })

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Resumo do pedido">
      <button
        type="button"
        aria-label="Fechar resumo do pedido"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-3xl border-t border-white/10 bg-base-900 shadow-2xl animate-fade-up sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-full sm:max-w-md sm:rounded-t-none sm:rounded-l-3xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-display text-lg uppercase text-white">Seu pedido</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {isEmpty ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <span className="text-4xl" aria-hidden>
                <Icon name="cart" size={32} />
              </span>
              <p className="text-white/60">Seu carrinho está vazio.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl border border-white/10 bg-base-800/60 p-3 min-[420px]:grid-cols-[auto_1fr_auto_auto]"
                >
                  <img src={product.image} alt="" className="h-14 w-11 shrink-0 rounded-lg object-contain" />

                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-white">{product.name}</p>
                    <p className="text-xs text-white/75">{product.detail}</p>
                    <p className="mt-0.5 text-base font-bold text-neon-lime">{formatPrice(product.price * quantity)}</p>
                  </div>

                  <div className="col-start-2 flex w-fit items-center gap-1 rounded-full border border-white/15 bg-base-900 p-1 min-[420px]:col-start-3">
                    <button
                      type="button"
                      aria-label={`Diminuir quantidade de ${product.name}`}
                      onClick={() => decreaseQuantity(product.id)}
                      className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 active:scale-90"
                    >
                      <Icon name="minus" />
                    </button>
                    <span key={quantity} className="w-5 animate-pop text-center text-sm font-semibold text-white">{quantity}</span>
                    <button
                      type="button"
                      aria-label={`Aumentar quantidade de ${product.name}`}
                      onClick={() => increaseQuantity(product.id)}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-white active:scale-90"
                    >
                      <Icon name="plus" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remover ${product.name}`}
                    onClick={() => removeItem(product.id)}
                    className="col-start-3 row-start-1 grid h-11 w-11 place-items-center text-white/70 hover:text-neon-pink min-[420px]:col-start-4"
                  >
                    <Icon name="trash" size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {!isEmpty && (
            <div className="mt-6 flex flex-col gap-3">
              <label className="flex flex-col gap-1 text-sm text-white/70">
                Endereço de entrega (opcional)
                <input
                  type="text"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Rua, número, bairro..."
                  className="rounded-xl border border-white/15 bg-base-800/70 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-neon-pink/60"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-white/70">
                Forma de pagamento (opcional)
                <input
                  type="text"
                  value={paymentMethod}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  placeholder="Pix, dinheiro, cartão..."
                  className="rounded-xl border border-white/15 bg-base-800/70 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-neon-pink/60"
                />
              </label>
            </div>
          )}
        </div>

        {!isEmpty && (
          <div className="border-t border-white/10 px-5 py-4 safe-bottom">
            <div className="flex items-center justify-between text-sm text-white/60">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-base font-bold text-white">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            {requiresAgeCheck && (
              <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-white">
                <input
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(event) => setAgeConfirmed(event.target.checked)}
                  className="h-5 w-5 accent-neon-pink"
                />
                Confirmo que tenho 18 anos ou mais
              </label>
            )}
            <a
              aria-disabled={!canCheckout}
              href={canCheckout ? finalWhatsappUrl : undefined}
              target="_blank"
              rel="noreferrer"
              className="aria-disabled:cursor-not-allowed aria-disabled:opacity-50 mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-4 text-base font-bold uppercase tracking-wide text-white shadow-glow transition-transform active:scale-95"
            >
              <Icon name="message" />
              Finalizar pedido
            </a>
            <p className="mt-2 text-center text-xs text-white/40">
              Você será redirecionado para o WhatsApp para confirmar o pedido.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
