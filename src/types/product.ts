export type ProductCategoryId = 'whisky' | 'gin' | 'destilados' | 'combos' | 'gelo' | 'conveniencia'

interface ProductDetails {
  id: string
  name: string
  category: ProductCategoryId
  image: string
  detail?: string
  originalPrice?: number
  description?: string
  isPromo?: boolean
  isFeatured?: boolean
}

export type AvailableProduct = ProductDetails & { available: true; price: number }
export type Product = AvailableProduct | (ProductDetails & { available: false | null; price: number | null })

export interface ProductCategory {
  id: ProductCategoryId
  label: string
  requiresAgeCheck: boolean
}
