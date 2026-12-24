import type { ProductCategory } from '../types/product'

export const categories: ProductCategory[] = [
  { id: 'whisky', label: 'Whisky', requiresAgeCheck: true },
  { id: 'gin', label: 'Gin', requiresAgeCheck: true },
  { id: 'destilados', label: 'Destilados', requiresAgeCheck: true },
  { id: 'combos', label: 'Combos', requiresAgeCheck: true },
  { id: 'gelo', label: 'Gelo', requiresAgeCheck: false },
  { id: 'conveniencia', label: 'Conveniência', requiresAgeCheck: false },
]
