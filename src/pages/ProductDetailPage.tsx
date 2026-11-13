import { Link, useParams } from 'react-router'
import { Seo } from '../components/Seo'
import { getCategoryLabel, getProductBySlug } from '../data/products'
import { NotFoundPage } from './NotFoundPage'

const pendingFields = ['Materials', 'Dimensions', 'Colors', 'Options', 'Customization']

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)

  if (!product) return <NotFoundPage />

  return (
    <>
      <Seo title={product.name} description={product.summary} />
      <section className="section product-detail">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/products">Products</Link><span aria-hidden="true">/</span><span>{product.name}</span>
          </nav>
          <div className="product-detail-grid">
            <div className={`detail-placeholder category-${product.category}`}>
              <span>Approved product photography will appear here</span>
            </div>
            <div className="product-detail-copy">
              <p className="eyebrow">{getCategoryLabel(product.category)}</p>
              <h1>{product.name}</h1>
              <span className="status-chip">Structure preview — not a released product</span>
              <p className="lead">{product.summary}</p>
              <div className="spec-list">
                {pendingFields.map((field) => (
                  <div key={field}><dt>{field}</dt><dd>To be confirmed</dd></div>
                ))}
              </div>
              <p className="detail-note">Verified specifications will replace these placeholders. No material, size, color or customization claim is being made.</p>
              <Link className="button primary" to={`/contact?product=${product.slug}`}>Business inquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
