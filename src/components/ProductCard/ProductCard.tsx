import { Icon } from '../Icon'
import { useCart } from '../../context/CartContext'
import type { Product } from '../../types/product'
import { formatPrice } from '../../utils/format'

interface ProductCardProps {
  product: Product
  highlight?: boolean
}

export function ProductCard({ product, highlight = false }: ProductCardProps) {
  const { addItem, increaseQuantity, decreaseQuantity, getQuantity } = useCart()
  const quantity = getQuantity(product.id)
  const discountPercent = product.available && product.originalPrice && product.originalPrice > product.price
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : 0

  return (
    <article className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-base-900 pb-4 ${product.available ? 'buyable' : ''}`}>
      <div className="relative">
        <div
          className={`flex aspect-[4/5] items-center justify-center overflow-hidden bg-base-800 ${
            highlight ? 'bg-brand-gradient-soft' : ''
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-center ${
              product.category === 'conveniencia' ? 'object-cover' : 'object-contain'
            } ${product.category === 'gelo' ? 'p-2' : ''} ${product.available === false ? 'opacity-60 grayscale' : ''}`}
          />
        </div>

        {discountPercent > 0 && (
          <span className="absolute left-2 top-2 -rotate-3 rounded-md bg-neon-red px-2 py-1 font-tag text-[10px] uppercase leading-none tracking-wide text-white shadow-[0_2px_10px_rgba(255,59,59,0.5)]">
            -{discountPercent}%
          </span>
        )}

        {product.available && (
          <div className="absolute -bottom-6 right-2">
            {quantity === 0 ? (
              <button
                type="button"
                aria-label={`Adicionar ${product.name}`}
                onClick={() => addItem(product)}
                className="add-button flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-brand-gradient text-xl font-bold text-white ring-[3px] ring-base-900 focus-visible:outline-neon-lime"
              >
                <Icon name="plus" size={26} />
              </button>
            ) : (
              <div className="flex animate-pop items-center rounded-full border border-white/20 bg-base-950 p-0.5">
                <button
                  type="button"
                  aria-label={`Diminuir quantidade de ${product.name}`}
                  onClick={() => decreaseQuantity(product.id)}
                  className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 active:scale-90"
                >
                  <Icon name="minus" />
                </button>
                <span key={quantity} className="min-w-6 animate-pop text-center text-sm font-bold text-white">{quantity}</span>
                <button
                  type="button"
                  aria-label={`Aumentar quantidade de ${product.name}`}
                  onClick={() => increaseQuantity(product.id)}
                  className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full bg-brand-gradient text-white transition-transform active:scale-90"
                >
                  <Icon name="plus" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 flex min-w-0 flex-1 flex-col gap-1 px-2.5 sm:px-4">
        <h3 className="break-words text-[15px] font-bold leading-tight text-white sm:text-[17px]">
          {product.name}
        </h3>
        {product.detail && <p className="text-[13px] leading-snug text-white/80">{product.detail}</p>}
        <p className={`mt-auto flex items-center gap-1.5 pt-2 text-[13px] font-semibold ${
          product.available ? 'text-white/80' : 'text-white'
        }`}>
          <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${product.available ? 'bg-neon-lime' : 'bg-neon-orange'}`} />
          {product.available === null ? 'Estoque a confirmar' : product.available ? 'Disponível' : 'Sem estoque'}
        </p>

        {product.price !== null && (
          <div className="flex flex-wrap items-baseline gap-x-2">
            {discountPercent > 0 && product.originalPrice && (
              <span className="text-xs text-white/60 line-through">{formatPrice(product.originalPrice)}</span>
            )}
            <span className="whitespace-nowrap font-price text-2xl tracking-wide text-neon-lime sm:text-3xl">
              {formatPrice(product.price)}
            </span>
          </div>
        )}
      </div>
    </article>
  )
}
