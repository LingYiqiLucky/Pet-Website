import { Link } from 'react-router'
import type { Product } from '../data/products'
import { getCategoryLabel } from '../data/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-card-link" to={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <div className={`product-placeholder category-${product.category}`} aria-label="Product image to be confirmed">
          <span>Image to be confirmed</span>
        </div>
        <div className="product-card-body">
          <p className="product-category">{getCategoryLabel(product.category)}</p>
          <h3>{product.name}</h3>
          <p>{product.summary}</p>
          <div className="product-card-meta">
            <span className="status-chip">Preview</span>
            <span className="text-link">View details <span aria-hidden="true">→</span></span>
          </div>
        </div>
      </Link>
    </article>
  )
}
