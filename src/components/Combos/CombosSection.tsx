import type { Product } from '../../types/product'
import { SectionHeading } from '../SectionHeading/SectionHeading'
import { ProductGrid } from '../ProductGrid/ProductGrid'

interface CombosSectionProps {
  products: Product[]
}

export function CombosSection({ products }: CombosSectionProps) {
  const combos = products.filter((product) => product.category === 'combos')
  if (combos.length === 0) return null

  return (
    <section className="mt-6">
      <SectionHeading
        index="02"
        kicker="Pra render mais"
        title="Combos especiais"
        accent="purple"
      />

      <div className="mt-4">
        <ProductGrid products={combos} />
      </div>
    </section>
  )
}
