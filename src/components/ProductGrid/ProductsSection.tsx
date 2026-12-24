import { useState } from 'react'
import { Categories } from '../Categories/Categories'
import { SectionHeading } from '../SectionHeading/SectionHeading'
import { CombosSection } from '../Combos/CombosSection'
import type { Product, ProductCategoryId } from '../../types/product'
import { ProductGrid } from './ProductGrid'

interface ProductsSectionProps {
  products: Product[]
}

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim()
}

export function ProductsSection({ products }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId | null>(null)
  const [query, setQuery] = useState('')
  const search = normalize(query)
  const showGroups = !activeCategory && !search
  const visibleProducts = products.filter((product) => {
    if (showGroups) return product.category !== 'combos'
    if (activeCategory && product.category !== activeCategory) return false
    return normalize([product.name, product.detail].join(' ')).includes(search)
  })

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading index="01" kicker="O que vai ser hoje" title="Produtos" accent="lime" />
        <label className="flex min-h-11 items-center gap-3 rounded-xl border border-white/20 bg-base-900 px-4 text-white/70 focus-within:border-neon-pink sm:w-80">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            aria-label="Buscar produtos"
            placeholder="Buscar produtos"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-white outline-none placeholder:text-white/55"
          />
        </label>
      </div>
      <Categories activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
      <div role="status" className="sr-only">
        {showGroups ? products.length : visibleProducts.length} produtos encontrados
      </div>
      <div key={activeCategory ?? 'all'} className="category-results">
        <ProductGrid products={visibleProducts} emptyMessage="Nenhum produto encontrado com esses filtros." />
        {showGroups && <CombosSection products={products} />}
      </div>
      {visibleProducts.length === 0 && (
        <button
          type="button"
          onClick={() => { setQuery(''); setActiveCategory(null) }}
          className="mx-auto block p-3 text-sm font-bold text-neon-lime"
        >
          Limpar filtros
        </button>
      )}
    </>
  )
}
