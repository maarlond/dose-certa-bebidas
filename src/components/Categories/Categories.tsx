import { categories } from '../../data/categories'
import type { ProductCategoryId } from '../../types/product'

interface CategoriesProps {
  activeCategory: ProductCategoryId | null
  onSelectCategory: (category: ProductCategoryId | null) => void
}

export function Categories({ activeCategory, onSelectCategory }: CategoriesProps) {
  const options = [{ id: null, label: 'Todas' }, ...categories]

  return (
    <div
      role="group"
      aria-label="Filtrar por categoria"
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-4"
    >
      {options.map(({ id, label }) => {
        const active = activeCategory === id
        return (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            onClick={(event) => {
              onSelectCategory(active ? null : id)
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
            }}
            className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors duration-300 ${
              active
                ? 'border-neon-pink bg-brand-gradient text-white'
                : 'border-white/15 bg-base-800/70 text-white/80 hover:border-white/40'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
