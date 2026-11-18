import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { ProductCard } from '../components/ProductCard'
import { Seo } from '../components/Seo'
import { getProductsForFilter, productFilters, productPageFilters } from '../data/products'
import { assets } from '../config/assets'

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const requestedAttribute = searchParams.get('attribute')
  const sustainabilityFilter = productFilters.find((filter) => filter.kind === 'attribute' && filter.id === requestedAttribute)
  const activeFilter = productPageFilters.find((filter) => (
    (filter.kind === 'category' && filter.id === requestedCategory)
  )) ?? sustainabilityFilter ?? productPageFilters[0]
  const visibleProducts = useMemo(() => activeFilter.kind === 'empty' ? [] : getProductsForFilter(activeFilter as (typeof productFilters)[number]), [activeFilter])

  const selectFilter = (filter: (typeof productPageFilters)[number]) => {
    if (filter.kind === 'category') setSearchParams({ category: filter.id })
    else if (filter.kind === 'empty') setSearchParams({ category: filter.id })
    else setSearchParams({})
  }

  return (
    <>
      <Seo title="Products" description="Explore the developing BOBOTale collection of original pet products and accessories." />
      <section className="section products-content">
        <div className="container">
          <div className="products-masthead" aria-label="BOBOTale">
            <h1>BOBOTale</h1>
            <div className="products-masthead-tagline">
              <p>Every Tale Begin with Love</p>
              <img className="products-masthead-wave" src={assets.heroTitleWave.src} width={assets.heroTitleWave.width} height={assets.heroTitleWave.height} alt="" aria-hidden="true" />
              <img className="products-masthead-heart" src={assets.heroTitleHeart.src} width={assets.heroTitleHeart.width} height={assets.heroTitleHeart.height} alt="" aria-hidden="true" />
            </div>
          </div>
          <div className="filter-shell">
            <p className="filter-label">Browse previews</p>
            <div className="filter-bar" aria-label="Filter product previews">
            {productPageFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={activeFilter.id === filter.id ? 'filter-button active' : 'filter-button'}
                aria-pressed={activeFilter.id === filter.id}
                onClick={() => selectFilter(filter)}
              >
                {filter.shortLabel}
              </button>
            ))}
            </div>
          </div>
          <div className="products-banner">
            <img src={assets.productsBanner.src} width={assets.productsBanner.width} height={assets.productsBanner.height} alt={assets.productsBanner.alt} />
            <div className="products-banner-copy">
              <h2><span>Original ideas for</span><span>everyday pet life</span></h2>
              <img className="products-banner-wave" src={assets.heroTitleWave.src} width={assets.heroTitleWave.width} height={assets.heroTitleWave.height} alt="" aria-hidden="true" />
              <img className="products-banner-heart" src={assets.heroTitleHeart.src} width={assets.heroTitleHeart.width} height={assets.heroTitleHeart.height} alt="" aria-hidden="true" />
            </div>
          </div>
          <div className="catalog-summary">
            <p className="catalog-count" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? 'preview' : 'previews'}</p>
            <p className="catalog-notice"><strong>Catalog preview:</strong> No product shown below is presented as a released or available item.</p>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
          {((activeFilter.kind === 'empty' || activeFilter.kind === 'attribute') && visibleProducts.length === 0) && (
            <div className="catalog-empty" role="status">
              <p className="eyebrow">Preview filter</p>
              <h2>{activeFilter.kind === 'attribute' ? 'Sustainable Choice details are being verified' : 'Daily Essentials previews are being prepared'}</h2>
              <p>{activeFilter.kind === 'attribute' ? 'No current product preview has a confirmed sustainability attribute. Products will appear here only after their supporting information is approved.' : 'No current product preview has been assigned to this category. Products will appear here after their category and supporting information are confirmed.'}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
