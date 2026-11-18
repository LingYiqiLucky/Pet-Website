export type ProductCategory = 'toys' | 'feeding' | 'living' | 'accessories'
export type ProductAttribute = 'sustainable-choice'

export interface ProductSpec {
  label: string
  value: string | null
}

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  attributes: ProductAttribute[]
  summary: string
  status: 'placeholder'
  specs: ProductSpec[]
  imageAssetId: 'products.placeholder-1' | 'products.placeholder-2' | 'products.placeholder-3' | 'products.placeholder-4'
}

export const categories = [
  { id: 'all', label: 'All previews', shortLabel: 'All', kind: 'all' },
  { id: 'toys', label: 'Pet Toys', shortLabel: 'Toys', kind: 'category' },
  { id: 'feeding', label: 'Feeding', shortLabel: 'Feeding', kind: 'category' },
  { id: 'living', label: 'Pet Living', shortLabel: 'Living', kind: 'category' },
  { id: 'accessories', label: 'Accessories', shortLabel: 'Accessories', kind: 'category' },
] as const

export const productPageFilters = [
  { id: 'all', label: 'All previews', shortLabel: 'All', kind: 'all' },
  { id: 'toys', label: 'Pet Toys', shortLabel: 'Pet Toys', kind: 'category' },
  { id: 'feeding', label: 'Feeding & Hydration', shortLabel: 'Feeding & Hydration', kind: 'category' },
  { id: 'living', label: 'Beds & Comfort', shortLabel: 'Beds & Comfort', kind: 'category' },
  { id: 'accessories', label: 'Collars & Apparel', shortLabel: 'Collars & Apparel', kind: 'category' },
  { id: 'daily-essentials', label: 'Daily Essentials', shortLabel: 'Daily Essentials', kind: 'empty' },
] as const

export const productFilters = [
  ...categories,
  { id: 'sustainable-choice', label: 'Sustainable Choice', shortLabel: 'Sustainable', kind: 'attribute' },
] as const

export type ProductFilter = (typeof productFilters)[number]
export const homeCategoryEntrypoints = productFilters.filter((filter) => filter.kind !== 'all')

export const products: Product[] = [
  {
    slug: 'toy-collection-preview',
    name: 'Pet Toy Collection Preview',
    category: 'toys',
    attributes: [],
    summary: 'A reserved space for an upcoming BOBOTale original pet toy.',
    status: 'placeholder',
    specs: [],
    imageAssetId: 'products.placeholder-1',
  },
  {
    slug: 'feeding-collection-preview',
    name: 'Feeding Collection Preview',
    category: 'feeding',
    attributes: [],
    summary: 'A reserved space for a future feeding product and its verified details.',
    status: 'placeholder',
    specs: [],
    imageAssetId: 'products.placeholder-2',
  },
  {
    slug: 'living-collection-preview',
    name: 'Pet Living Collection Preview',
    category: 'living',
    attributes: [],
    summary: 'A reserved space for a future pet living product and approved photography.',
    status: 'placeholder',
    specs: [],
    imageAssetId: 'products.placeholder-3',
  },
  {
    slug: 'accessories-collection-preview',
    name: 'Accessories Collection Preview',
    category: 'accessories',
    attributes: [],
    summary: 'A reserved space for a future accessory and its confirmed specifications.',
    status: 'placeholder',
    specs: [],
    imageAssetId: 'products.placeholder-4',
  },
]

export const getProductBySlug = (slug?: string) => products.find((product) => product.slug === slug)

export const getCategoryLabel = (category: ProductCategory) =>
  categories.find((item) => item.id === category)?.label ?? category

export const getProductsForFilter = (filter: ProductFilter) => {
  if (filter.kind === 'category') return products.filter((product) => product.category === filter.id)
  if (filter.kind === 'attribute') return products.filter((product) => product.attributes.includes(filter.id))
  return products
}
