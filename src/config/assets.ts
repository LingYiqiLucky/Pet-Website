import manifest from "../../config/assets.json";

// 组件只读取这里的稳定映射，图片替换时无需修改页面 JSX。
export const assets = {
  logo: {
    src: manifest["brand.logo"].src,
    width: manifest["brand.logo"].width,
    height: manifest["brand.logo"].height,
    alt: manifest["brand.logo"].alt,
  },
  homeHero: {
    src: manifest["home.hero"].src,
    width: manifest["home.hero"].width,
    height: manifest["home.hero"].height,
    alt: manifest["home.hero"].alt,
    variants: manifest["home.hero"].variants,
  },
  storyIllustration: {
    src: manifest["home.story"].src,
    width: manifest["home.story"].width,
    height: manifest["home.story"].height,
    alt: manifest["home.story"].alt,
    variants: manifest["home.story"].variants,
  },
  introductionIllustration: {
    src: manifest["home.introduction"].src,
    width: manifest["home.introduction"].width,
    height: manifest["home.introduction"].height,
    alt: manifest["home.introduction"].alt,
  },
  categoryIcons: {
    toys: manifest["categories.pet-toys"].src,
    feeding: manifest["categories.feeding"].src,
    living: manifest["categories.pet-living"].src,
    accessories: manifest["categories.accessories"].src,
    "sustainable-choice": manifest["categories.sustainable-choice"].src,
  },
  heroTitleWave: {
    src: manifest["home.hero.title-wave"].src,
    width: manifest["home.hero.title-wave"].width,
    height: manifest["home.hero.title-wave"].height,
  },
  heroTitleHeart: {
    src: manifest["home.hero.title-heart"].src,
    width: manifest["home.hero.title-heart"].width,
    height: manifest["home.hero.title-heart"].height,
  },
  storyPawPrints: {
    src: manifest["home.story.paw-prints"].src,
    width: manifest["home.story.paw-prints"].width,
    height: manifest["home.story.paw-prints"].height,
  },
  productsBanner: {
    src: manifest["products.banner.toys"].src,
    width: manifest["products.banner.toys"].width,
    height: manifest["products.banner.toys"].height,
    alt: manifest["products.banner.toys"].alt,
  },
  productImages: {
    toys: manifest["products.pet-toys"].src,
    feeding: manifest["products.feeding-hydration"].src,
    comfort: manifest["products.beds-comfort"].src,
    apparel: manifest["products.collars-apparel"].src,
  },
  contactBanner: {
    src: manifest["contact.banner"].src,
    width: manifest["contact.banner"].width,
    height: manifest["contact.banner"].height,
    alt: manifest["contact.banner"].alt,
  },
  factoryImages: [
    {
      src: manifest["contact.factory-1"].src,
      width: manifest["contact.factory-1"].width,
      height: manifest["contact.factory-1"].height,
      alt: manifest["contact.factory-1"].alt,
    },
    {
      src: manifest["contact.factory-2"].src,
      width: manifest["contact.factory-2"].width,
      height: manifest["contact.factory-2"].height,
      alt: manifest["contact.factory-2"].alt,
    },
    {
      src: manifest["contact.factory-3"].src,
      width: manifest["contact.factory-3"].width,
      height: manifest["contact.factory-3"].height,
      alt: manifest["contact.factory-3"].alt,
    },
  ],
  contactDecorations: {
    envelope: manifest["contact.paw-envelope"].src,
    paw: manifest["contact.paw-decoration"].src,
    stamp: manifest["contact.paw-stamp"].src,
  },
  contactSectionIcons: {
    story: manifest["contact.icon.story"].src,
    factory: manifest["contact.icon.factory"].src,
    contact: manifest["contact.icon.contact"].src,
  },
  contactChannelIcons: {
    email: manifest["contact.icon.email"].src,
    phone: manifest["contact.icon.phone"].src,
    wechat: manifest["contact.icon.wechat"].src,
    whatsapp: manifest["contact.icon.whatsapp"].src,
    address: manifest["contact.icon.address"].src,
  },
} as const;
