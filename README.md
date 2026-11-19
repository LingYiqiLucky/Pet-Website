# BOBOTale Website V0.4 Showcase

Current direction (2026-11-18): a three-page product and factory showcase with Home, Products and Contact. Customers contact the business through external channels; no shopping or submission forms. This migration is planned, not implemented yet. Netlify will no longer be used. See [the V0.4 development and image replacement plan](docs/SHOWCASE_PLAN.md).

V0.4 adds the three-page showcase structure, responsive design tokens, Lora/DM Sans typography, data-driven product slots and centralized asset mapping. V0.2 remains recoverable at `37485107c38c8a08092fb829cded9f32fc26484d` on `baseline/v0.2-2026-11-14`.

BOBOTale is an English-language brand website for original pet products and accessories. The current version is a runnable, responsive showcase for brand presentation, product catalog maintenance and external business inquiries.

## Current implementation

- Home: branded hero, introduction, five illustrated category/attribute entries, story preview, four featured products and contact CTA.
- Products: URL-backed category filtering, a separated image/text banner and data-driven product cards with the reference-approved display prices.
- Contact: Our Story, factory imagery and five editable external contact channels; no submission form.
- Shared Header/Footer, active navigation, mobile menu, page metadata, skip link, visible focus states and reduced-motion support.

The three primary navigation items are Home, Products and Contact. Shopping, payment, account and inventory features are outside this version.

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
- `src/pages/`: Home, Products, Contact and Not Found pages.
- `src/data/`: maintainable catalog data and types.
- `src/config/`: site contact values and typed asset access.
- `src/styles/`: design tokens, responsive layout and component styles.
- `config/assets.json`: canonical public asset IDs, paths, dimensions, alt text and preview approval.
- `public/assets/`: only the brand images used by the runnable website.
- `assets/originals/`: protected original ZIP and source images; never deployed as the site root.
- `docs/`: product, content, design, asset, development and deployment documentation.
- `scripts/`: asset integrity, build gate and browser behavior checks.
- `.prettierrc.json`: shared formatting rules; handoff and maintenance instructions are in `docs/MAINTAINER_GUIDE.md`.
- `docs/REPOSITORY_WORKFLOW.md`: local development, branch management, validation, commit, push, merge and recovery commands.

## Content status

The supplied logo, text-free Hero banner, story illustration and current product/category imagery are used for preview without changing their shape, colors or proportions. Their formal commercial rights status remains pending confirmation. Product slots do not claim release, availability or inventory. Business email, company address, full Bobo story, product photography/specifications and a real form endpoint still require brand-owner input.

Development previews are maintained separately from the V0.2 baseline. A localhost URL only works on the machine running Vite; external reviewers need a verified hosted HTTPS preview URL.
