import { ProductCard } from '../ProductCard/ProductCard'
import { ComboCard } from '../Combos/ComboCard'
import type { Product } from '../../types/product'

interface ProductGridProps {
  products: Product[]
  emptyMessage?: string
}

export function ProductGrid({ products, emptyMessage }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-white/10 bg-base-800/40 p-6 text-center text-sm text-white/60">
        {emptyMessage ?? 'Nenhum produto encontrado nessa categoria.'}
      </p>
    )
  }

  const onlyCombos = products.every((product) => product.category === 'combos')
  return (
    <div className={`grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5 ${
      onlyCombos ? 'max-sm:[&>article:last-child:nth-child(odd)]:translate-x-[calc(50%+0.375rem)]' : 'lg:grid-cols-4'
    }`}>
      {products.map((product) => {
        const Card = product.category === 'combos' ? ComboCard : ProductCard
        return <Card key={product.id} product={product} />
      })}
    </div>
  )
}
