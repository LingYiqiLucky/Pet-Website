import { Link } from 'react-router'
import type { Product } from '../data/products'
import { getCategoryLabel } from '../data/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className={`product-placeholder category-${product.category}`} aria-label="Product image to be confirmed">
        <span>Image to be confirmed</span>
      </div>
      <div className="product-card-body">
        <p className="product-category">{getCategoryLabel(product.category)}</p>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <span className="status-chip">Preview content</span>
        <Link className="text-link" to={`/products/${product.slug}`}>View page structure <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  )
}
