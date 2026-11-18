# BOBOTale Website V0.3 Preview

Current direction (2026-11-18): a three-page product and factory showcase with Home, Products and Contact. Customers contact the business through external channels; no shopping or submission forms. This migration is planned, not implemented yet. Netlify will no longer be used. See [the V0.4 development and image replacement plan](docs/SHOWCASE_PLAN.md).

V0.3 adds the transparent brand logo, refined home layout, responsive design tokens, Lora/DM Sans typography and linked preview cards. V0.2 remains recoverable at `37485107c38c8a08092fb829cded9f32fc26484d` on `baseline/v0.2-2026-11-14`.

BOBOTale is an English-language brand website for original pet products and accessories. V0.2 provides a runnable, responsive foundation for brand presentation, product catalog maintenance and future business inquiries.

## Current implementation

- Home: branded hero, introduction, five illustrated category/attribute entries, story preview, featured catalog placeholders and contact CTA.
- Our Story: confirmed brand direction plus clearly labeled story placeholders.
- Products: URL-backed category filtering and data-driven product cards.
- Product Detail: `/products/:slug` gallery/specification structure with honest pending fields and unknown-product 404 handling.
- Contact: centralized placeholder business details and a disabled form that cannot report false success.
- Shared Header/Footer, active navigation, mobile menu, page metadata, skip link, visible focus states and reduced-motion support.

The four primary navigation items are strictly: Home, Our Story, Products and Contact. Shopping, payment, account and inventory features are outside this version.

## Technology

React 19, TypeScript 6, Vite 8 and React Router 8 in declarative SPA mode. Product data lives outside page components, and public images resolve through `config/assets.json`. Vite creates the static build in `dist/`.

Requirements: Node.js 20.19+ or 22.12+ (Node 24.22.1 was used for this implementation) and npm.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:5173/`.

## Validate and build

```bash
npm run typecheck
npm run lint
npm run test:browser
npm run build
npm run preview
```

`npm run test:browser` expects the development server at `http://127.0.0.1:5173` unless `PREVIEW_URL` is set. `npm run preview` serves the completed `dist/` locally and is not a production server.

## Structure

- `src/components/`: Header, Footer, layout, SEO helper and reusable product/section components.
- `src/pages/`: Home, Our Story, Products, Product Detail, Contact and Not Found pages.
- `src/data/`: maintainable catalog data and types.
- `src/config/`: site contact values and typed asset access.
- `src/styles/`: design tokens, responsive layout and component styles.
- `config/assets.json`: canonical public asset IDs, paths, dimensions, alt text and preview approval.
- `public/assets/`: only the brand images used by the runnable website.
- `assets/originals/`: protected original ZIP and source images; never deployed as the site root.
- `docs/`: product, content, design, asset, development and deployment documentation.
- `scripts/`: asset integrity, build gate and browser behavior checks.

## Content status

The supplied logo, text-free Hero banner and story illustration are used in the V0.2 preview without changing their shape, colors or proportions. Their formal commercial rights status remains pending confirmation. Product cards and specifications are intentionally labeled preview content; no item is claimed to be released or available. Business email, company address, full Bobo story, product photography/specifications and a real form endpoint still require brand-owner input.

Development previews are maintained separately from the V0.2 baseline. A localhost URL only works on the machine running Vite; external reviewers need a verified hosted HTTPS preview URL.
