export type ProductCategory = 'toys' | 'feeding' | 'living' | 'accessories'

export interface ProductSpec {
  label: string
  value: string | null
}

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  summary: string
  status: 'placeholder'
  specs: ProductSpec[]
}

export const categories = [
  { id: 'all', label: 'All previews', shortLabel: 'All' },
  { id: 'toys', label: 'Pet Toys', shortLabel: 'Toys' },
  { id: 'feeding', label: 'Feeding', shortLabel: 'Feeding' },
  { id: 'living', label: 'Pet Living', shortLabel: 'Living' },
  { id: 'accessories', label: 'Accessories', shortLabel: 'Accessories' },
] as const

export const products: Product[] = [
  {
    slug: 'toy-collection-preview',
    name: 'Pet Toy Collection Preview',
    category: 'toys',
    summary: 'A reserved space for an upcoming BOBOTale original pet toy.',
    status: 'placeholder',
    specs: [],
  },
  {
    slug: 'feeding-collection-preview',
    name: 'Feeding Collection Preview',
    category: 'feeding',
    summary: 'A reserved space for a future feeding product and its verified details.',
    status: 'placeholder',
    specs: [],
  },
  {
    slug: 'living-collection-preview',
    name: 'Pet Living Collection Preview',
    category: 'living',
    summary: 'A reserved space for a future pet living product and approved photography.',
    status: 'placeholder',
    specs: [],
  },
  {
    slug: 'accessories-collection-preview',
    name: 'Accessories Collection Preview',
    category: 'accessories',
    summary: 'A reserved space for a future accessory and its confirmed specifications.',
    status: 'placeholder',
    specs: [],
  },
]

export const getProductBySlug = (slug?: string) => products.find((product) => product.slug === slug)

export const getCategoryLabel = (category: ProductCategory) =>
  categories.find((item) => item.id === category)?.label ?? category
