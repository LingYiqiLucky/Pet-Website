export type ProductCategory = "toys" | "feeding" | "living" | "accessories" | "daily-essentials";
export type ProductAttribute = "sustainable-choice";

export interface ProductSpec {
  label: string;
  value: string | null;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  attributes: ProductAttribute[];
  summary: string;
  price?: string;
  displayCategory?: string;
  specs: ProductSpec[];
  imageAssetId:
    | "products.pet-toys"
    | "products.feeding-hydration"
    | "products.beds-comfort"
    | "products.collars-apparel";
}

export const categories = [
  { id: "all", label: "All products", shortLabel: "All", kind: "all" },
  { id: "toys", label: "Pet Toys", shortLabel: "Toys", kind: "category" },
  { id: "feeding", label: "Feeding", shortLabel: "Feeding", kind: "category" },
  { id: "living", label: "Pet Living", shortLabel: "Living", kind: "category" },
  {
    id: "accessories",
    label: "Accessories",
    shortLabel: "Accessories",
    kind: "category",
  },
  {
    id: "daily-essentials",
    label: "Daily Essentials",
    shortLabel: "Daily Essentials",
    kind: "category",
  },
] as const;

export const productPageFilters = [
  { id: "all", label: "All products", shortLabel: "All", kind: "all" },
  { id: "toys", label: "Pet Toys", shortLabel: "Pet Toys", kind: "category" },
  {
    id: "feeding",
    label: "Feeding & Hydration",
    shortLabel: "Feeding & Hydration",
    kind: "category",
  },
  {
    id: "living",
    label: "Beds & Comfort",
    shortLabel: "Beds & Comfort",
    kind: "category",
  },
  {
    id: "accessories",
    label: "Collars & Apparel",
    shortLabel: "Collars & Apparel",
    kind: "category",
  },
  {
    id: "daily-essentials",
    label: "Daily Essentials",
    shortLabel: "Daily Essentials",
    kind: "category",
  },
] as const;

export const productFilters = [
  ...categories,
  {
    id: "sustainable-choice",
    label: "Sustainable Choice",
    shortLabel: "Sustainable",
    kind: "attribute",
  },
] as const;

export type ProductFilter = (typeof productFilters)[number];
// 首页保留五个入口；Daily Essentials 仅在 Products 页作为完整分类展示。
export const homeCategoryEntrypoints = productFilters.filter(
  (filter) => filter.kind !== "all" && filter.id !== "daily-essentials",
);

export const products: Product[] = [
  {
    slug: "pineapple-plush-toy",
    name: "Pineapple Plush Toy",
    category: "toys",
    attributes: [],
    summary: "Playful ideas for everyday enrichment.",
    price: "£12.99",
    specs: [],
    imageAssetId: "products.pet-toys",
  },
  {
    slug: "rope-ball-toy",
    name: "Rope Ball Toy",
    category: "toys",
    attributes: [],
    summary: "Playful ideas for everyday enrichment.",
    price: "£8.99",
    specs: [],
    imageAssetId: "products.feeding-hydration",
  },
  {
    slug: "bone-plush-toy",
    name: "Bone Plush Toy",
    category: "toys",
    attributes: [],
    summary: "Playful ideas for everyday enrichment.",
    price: "£9.99",
    specs: [],
    imageAssetId: "products.beds-comfort",
  },
  {
    slug: "donut-chew-toy",
    name: "Donut Chew Toy",
    category: "toys",
    attributes: [],
    summary: "Playful ideas for everyday enrichment.",
    price: "£9.99",
    specs: [],
    imageAssetId: "products.collars-apparel",
  },
  // 非 Toys 分类先保留四个可直接替换的槽位，图片沿用分类图而不新增虚构素材。
  ...(
    [
      {
        category: "feeding",
        displayCategory: "Feeding & Hydration",
        label: "Feeding Product",
        imageAssetId: "products.feeding-hydration",
      },
      {
        category: "living",
        displayCategory: "Beds & Comfort",
        label: "Beds & Comfort Product",
        imageAssetId: "products.beds-comfort",
      },
      {
        category: "accessories",
        displayCategory: "Collars & Apparel",
        label: "Collars & Apparel Product",
        imageAssetId: "products.collars-apparel",
      },
      {
        category: "daily-essentials",
        displayCategory: "Daily Essentials",
        label: "Daily Essentials Product",
        imageAssetId: "products.collars-apparel",
      },
    ] as const
  ).flatMap(({ category, displayCategory, label, imageAssetId }) =>
    Array.from({ length: 4 }, (_, index) => ({
      slug: `${category}-product-${index + 1}`,
      name: `${label} ${String(index + 1).padStart(2, "0")}`,
      category,
      displayCategory,
      attributes: [],
      summary: "",
      specs: [],
      imageAssetId,
    })),
  ),
];

export const featuredProducts: Product[] = [
  {
    slug: "featured-pet-toys",
    name: "Pet Toys",
    category: "toys",
    attributes: [],
    summary: "Playful ideas for everyday enrichment.",
    specs: [],
    imageAssetId: "products.pet-toys",
  },
  {
    slug: "featured-feeding-hydration",
    name: "Feeding & Hydration",
    category: "feeding",
    attributes: [],
    summary: "Thoughtful directions for daily feeding routines.",
    specs: [],
    imageAssetId: "products.feeding-hydration",
  },
  {
    slug: "featured-beds-comfort",
    name: "Beds & Comfort",
    category: "living",
    attributes: [],
    summary: "Comfort-led ideas for rest and relaxation.",
    specs: [],
    imageAssetId: "products.beds-comfort",
  },
  {
    slug: "featured-collars-apparel",
    name: "Collars & Apparel",
    category: "accessories",
    attributes: [],
    summary: "Everyday accessories with a warm BOBOTale character.",
    specs: [],
    imageAssetId: "products.collars-apparel",
  },
];

export const getProductBySlug = (slug?: string) =>
  products.find((product) => product.slug === slug);

export const getCategoryLabel = (category: ProductCategory) =>
  categories.find((item) => item.id === category)?.label ?? category;

export const getProductsForFilter = (filter: ProductFilter) => {
  if (filter.kind === "category")
    return products.filter((product) => product.category === filter.id);
  if (filter.kind === "attribute")
    return products.filter((product) => product.attributes.includes(filter.id));
  return products;
};
