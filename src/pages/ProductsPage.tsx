import { useSearchParams } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { Seo } from "../components/Seo";
import { getProductsForFilter, productFilters, productPageFilters } from "../data/products";
import { assets } from "../config/assets";

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const requestedAttribute = searchParams.get("attribute");
  const sustainabilityFilter = productFilters.find(
    (filter) => filter.kind === "attribute" && filter.id === requestedAttribute,
  );
  const activeFilter =
    productPageFilters.find(
      (filter) => filter.kind === "category" && filter.id === requestedCategory,
    ) ??
    sustainabilityFilter ??
    productPageFilters[0];
  // 产品数据是静态数组，直接筛选即可，避免为轻量计算增加缓存开销。
  const visibleProducts = getProductsForFilter(activeFilter as (typeof productFilters)[number]);

  const selectFilter = (filter: (typeof productPageFilters)[number]) => {
    if (filter.kind === "category") setSearchParams({ category: filter.id });
    else setSearchParams({});
  };

  return (
    <>
      <Seo
        title="Products"
        description="Explore BOBOTale product categories for everyday pet life."
      />
      <section className="section products-content">
        <div className="container">
          <div className="products-masthead" aria-label="BOBOTale">
            <h1>BOBOTale</h1>
            <div className="products-masthead-tagline">
              <p>Every Tale Begin with Love</p>
              <img
                className="products-masthead-wave"
                src={assets.heroTitleWave.src}
                width={assets.heroTitleWave.width}
                height={assets.heroTitleWave.height}
                alt=""
                aria-hidden="true"
              />
              <img
                className="products-masthead-heart"
                src={assets.heroTitleHeart.src}
                width={assets.heroTitleHeart.width}
                height={assets.heroTitleHeart.height}
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="filter-shell">
            <div className="filter-bar" aria-label="Filter products">
              {productPageFilters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={
                    activeFilter.id === filter.id ? "filter-button active" : "filter-button"
                  }
                  aria-pressed={activeFilter.id === filter.id}
                  onClick={() => selectFilter(filter)}
                >
                  {filter.shortLabel}
                </button>
              ))}
            </div>
          </div>
          <div className="products-banner">
            <img
              src={assets.productsBanner.src}
              width={assets.productsBanner.width}
              height={assets.productsBanner.height}
              alt={assets.productsBanner.alt}
            />
            <div className="products-banner-copy">
              <h2>
                <span>Original ideas for</span>
                <span>everyday pet life</span>
              </h2>
              <p>Fun, safe and engaging products for happier pets.</p>
            </div>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          {activeFilter.kind === "attribute" && visibleProducts.length === 0 && (
            <div className="catalog-empty" role="status">
              <h2>No products in this collection yet</h2>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
