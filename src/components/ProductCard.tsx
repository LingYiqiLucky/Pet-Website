import type { Product } from "../data/products";
import { getCategoryLabel } from "../data/products";
import { assets } from "../config/assets";

export function ProductCard({ product }: { product: Product }) {
  const imageKey = (
    {
      "products.pet-toys": "toys",
      "products.feeding-hydration": "feeding",
      "products.beds-comfort": "comfort",
      "products.collars-apparel": "apparel",
    } as const
  )[product.imageAssetId];
  return (
    <article className="product-card">
      <div className="product-card-link">
        <div className={`product-card-media category-${product.category}`}>
          <img src={assets.productImages[imageKey]} width="330" height="238" alt={product.name} />
        </div>
        <div className="product-card-body">
          {!product.price && (
            <p className="product-category">
              {product.displayCategory ?? getCategoryLabel(product.category)}
            </p>
          )}
          <h3>{product.name}</h3>
          {product.price && <p className="product-price">{product.price}</p>}
        </div>
      </div>
    </article>
  );
}
