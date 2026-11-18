import { Link } from 'react-router'
import type { Product } from '../data/products'
import { getCategoryLabel } from '../data/products'
import { assets } from '../config/assets'

export function ProductCard({ product }: { product: Product }) {
  const placeholderKey = ({
    'products.placeholder-1': 'one',
    'products.placeholder-2': 'two',
    'products.placeholder-3': 'three',
    'products.placeholder-4': 'four',
  } as const)[product.imageAssetId]
  return (
    <article className="product-card">
      <Link className="product-card-link" to={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <div className={`product-placeholder category-${product.category}`}>
          <img src={assets.productPlaceholders[placeholderKey]} width="330" height="238" alt="" aria-hidden="true" />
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
