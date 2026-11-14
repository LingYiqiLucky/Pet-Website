import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { PageHero } from '../components/PageHero'
import { ProductCard } from '../components/ProductCard'
import { Seo } from '../components/Seo'
import { categories, products, type ProductCategory } from '../data/products'

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const activeCategory = categories.some((category) => category.id === requestedCategory) ? requestedCategory ?? 'all' : 'all'
  const visibleProducts = useMemo(
    () => activeCategory === 'all' ? products : products.filter((product) => product.category === activeCategory as ProductCategory),
    [activeCategory],
  )

  return (
    <>
      <Seo title="Products" description="Explore the developing BOBOTale collection of original pet products and accessories." />
      <PageHero eyebrow="Our products" title="Original ideas for everyday pet life" description="The catalog structure is ready. Current cards are transparent placeholders until product names, photography and specifications are approved." />
      <section className="section products-content">
        <div className="container">
          <div className="filter-shell">
            <p className="filter-label">Browse previews</p>
            <div className="filter-bar" aria-label="Filter product previews">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={activeCategory === category.id ? 'filter-button active' : 'filter-button'}
                aria-pressed={activeCategory === category.id}
                onClick={() => setSearchParams(category.id === 'all' ? {} : { category: category.id })}
              >
                {category.shortLabel}
              </button>
            ))}
            </div>
          </div>
          <div className="catalog-summary">
            <p className="catalog-count" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? 'preview' : 'previews'}</p>
            <p className="catalog-notice"><strong>Catalog preview:</strong> No product shown below is presented as a released or available item.</p>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>
    </>
  )
}
