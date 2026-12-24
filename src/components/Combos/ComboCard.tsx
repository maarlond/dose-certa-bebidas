import type { Product } from '../../types/product'
import { ProductCard } from '../ProductCard/ProductCard'

export function ComboCard({ product }: { product: Product }) {
  return <ProductCard product={product} highlight />
}
