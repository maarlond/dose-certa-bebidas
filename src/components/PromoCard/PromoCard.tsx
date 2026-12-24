import { Icon } from '../Icon'
import { useCart } from '../../context/CartContext'
import type { AvailableProduct } from '../../types/product'
import { formatPrice } from '../../utils/format'

interface PromoCardProps {
  product: AvailableProduct
  size?: 'large' | 'normal'
}

export function PromoCard({ product, size = 'normal' }: PromoCardProps) {
  const { addItem, increaseQuantity, decreaseQuantity, getQuantity } = useCart()
  const quantity = getQuantity(product.id)
  const hasDiscount = Boolean(product.originalPrice && product.originalPrice > product.price)
  const discountPercent = hasDiscount
    ? Math.round(100 - (product.price / (product.originalPrice as number)) * 100)
    : 0
  const isLarge = size === 'large'

  const priceBlock = (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {hasDiscount && (
        <span className={`whitespace-nowrap text-white/40 line-through ${isLarge ? 'text-base' : 'text-xs'}`}>
          {formatPrice(product.originalPrice as number)}
        </span>
      )}
      <span
        className={`whitespace-nowrap font-price tracking-wide text-neon-lime ${
          isLarge ? 'text-3xl sm:text-4xl' : 'text-xl'
        }`}
      >
        {formatPrice(product.price)}
      </span>
    </div>
  )

  const ctaBlock =
    quantity === 0 ? (
      <button
        type="button"
        onClick={() => addItem(product)}
        className={`min-h-12 touch-manipulation rounded-md bg-brand-gradient font-bold uppercase tracking-wide text-white transition-transform active:scale-95 ${
          isLarge ? 'px-6 py-3 text-sm' : 'w-full py-2 text-xs'
        }`}
      >
        Adicionar
      </button>
    ) : (
      <div
        className={`flex animate-pop items-center gap-2 rounded-md border border-white/10 bg-base-950 px-1 py-1 ${
          isLarge ? 'w-fit' : 'w-full justify-center'
        }`}
      >
        <button
          type="button"
          aria-label={`Diminuir quantidade de ${product.name}`}
          onClick={() => decreaseQuantity(product.id)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded text-white transition-colors hover:bg-white/10 active:scale-90"
        >
          <Icon name="minus" />
        </button>
        <span className="w-5 text-center text-xs font-bold text-white">{quantity}</span>
        <button
          type="button"
          aria-label={`Aumentar quantidade de ${product.name}`}
          onClick={() => increaseQuantity(product.id)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-brand-gradient text-white transition-transform active:scale-90"
        >
          <Icon name="plus" />
        </button>
      </div>
    )

  const badges = (
    <div
      className={`absolute z-10 flex flex-col gap-1.5 ${
        isLarge ? 'left-3 top-3 sm:left-4 sm:top-4' : 'left-2 top-2'
      }`}
    >
      {hasDiscount && (
        <span className="w-fit -rotate-3 rounded-md bg-neon-red px-2 py-1 font-tag text-[10px] uppercase leading-none tracking-wide text-white shadow-[0_2px_10px_rgba(255,59,59,0.5)]">
          -{discountPercent}% OFF
        </span>
      )}
      {product.isFeatured && (
        <span className="w-fit rotate-2 rounded-md bg-neon-yellow px-2 py-1 font-tag text-[10px] uppercase leading-none tracking-wide text-base-950 shadow-[0_2px_10px_rgba(255,212,0,0.45)]">
          Mais pedido
        </span>
      )}
    </div>
  )

  if (isLarge) {
    // Cartão destaque: peça "full-image", a exemplo de um pôster/banner comercial —
    // a foto ocupa (quase) o cartão inteiro e o conteúdo fica sobreposto no rodapé,
    // sobre um degradê escuro, em vez de imagem em cima + caixa de texto separada embaixo.
    return (
      <article className="buyable relative isolate flex aspect-[3/4] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-base-800 sm:aspect-square lg:aspect-auto lg:h-full lg:min-h-[26rem]">
        <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            // Cada breakpoint recorta em um eixo diferente (retrato estreito no mobile
            // corta largura, quadrado no tablet corta altura, coluna alta no desktop
            // corta largura de novo) — a posição foca sempre a garrafa inteira em quadro.
            className="absolute inset-0 h-full w-full object-contain object-center sm:object-[center_38%] lg:object-center"
          />

        {/* Degradê escuro de baixo pra cima: garante contraste pro texto sem apagar a
            foto — a garrafa e a parte de cima da imagem seguem vívidas. */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,5,7,0.96)_0%,rgba(5,5,7,0.82)_22%,rgba(5,5,7,0.4)_46%,rgba(5,5,7,0.05)_68%,transparent_82%)]"
          aria-hidden
        />

        {badges}

        <div className="relative z-10 mt-auto flex min-w-0 flex-col gap-1.5 p-4 sm:p-6">
          <h3 className="line-clamp-2 break-words font-display text-2xl uppercase leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-3xl lg:text-2xl">
            {product.name}
          </h3>
          <p className="text-sm text-white/60">{product.detail}</p>

          {product.description && <p className="text-sm text-white/70">{product.description}</p>}

          {priceBlock}

          <div className="mt-2">{ctaBlock}</div>
        </div>
      </article>
    )
  }

  return (
    <article className="buyable relative flex h-full flex-col rounded-3xl border border-white/10 bg-base-800/50">
      <div className="relative flex aspect-[4/3] shrink-0 items-center justify-center overflow-hidden rounded-tl-3xl rounded-tr-3xl bg-brand-gradient-soft">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain" />
        {badges}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-4">
        <h3 className="line-clamp-2 min-h-[2.2em] break-words font-display text-sm uppercase leading-tight text-white">
          {product.name}
        </h3>
        <p className="text-xs text-white/45">{product.detail}</p>

        <div className="mt-1">{priceBlock}</div>

        <div className="mt-2">{ctaBlock}</div>
      </div>
    </article>
  )
}
