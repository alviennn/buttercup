# Codebase Grounding (Binding Gate)
- **Updated:** 2026-12-09 | **Git:** Not initialized (local workspace `d:\Project\buttercup`)
- **Primary Deliverable:** Buttercup Baby Store — Shopify Online Store 2.0 Theme (`buttercup-shopify-theme.zip`, 5.21 MB)
- **Stack & Versions:**
  - **Shopify Theme (root):** Liquid (OS 2.0 JSON templates), Vanilla JS (`assets/theme.js`), CSS (`assets/base.css`, `assets/reference-refinements.css`).
  - **Interactive Reference Prototype (`figma-reference/`):** React `^19.0.0`, Vite `^8.0.5`, Tailwind CSS `^4.0.0`, TypeScript `^5.7.0`.
  - **Embedded Shopify App (`butterproject-app/`):** React Router `7.18.2`, React `^18.3.1`, Prisma `^6.16.3`, `@shopify/shopify-app-react-router ^3.0.0`, Node `>=22.12`.
  - **Figma Design System:** File `vBCYIUhz0WJGSrHnJ7qMlY` (`🎨 Design System` page `210:80` with 29 Primitive + 22 Semantic Variables, 7 Text Styles, live components).
- **Commands:**
  - Prototype Dev: `npm --prefix d:\Project\buttercup\figma-reference run dev`
  - Prototype Build: `npm --prefix d:\Project\buttercup\figma-reference run build`
  - Shopify Theme Dev: `shopify theme dev --store <store>.myshopify.com`
  - Shopify Theme Check: `shopify theme check`
  - Shopify App Typecheck / Lint / Build: `npm --prefix d:\Project\buttercup\butterproject-app run typecheck` | `lint` | `build`

## Directory Map
| Path | Responsibility | Notes |
| --- | --- | --- |
| `layout/` | Theme layouts (`theme.liquid`, `password.liquid`) | 2 files |
| `templates/` | OS 2.0 JSON page templates (`index`, `collection`, `product`, `cart`, `blog`, `article`, `search`, `404`, `password`, `page`, `page.about-us`, `page.brand-list`, `page.find-registry`) | 13 files |
| `sections/` | Modular Liquid sections (`header`, `footer`, `hero-banner`, `category-grid`, `featured-collection`, `campaign-banner`, `promo-grid`, `brand-marquee`, `store-feature`, `main-*`, `page-*`, etc.) | 28 files |
| `snippets/` | Reusable partials (`reference-navigation`, `cart-drawer`, `floating-widgets`, `card-product`, `card-reference-product`, `facets`, `icon`, `price`, `badge`, `breadcrumbs`, `reference-image`) | 11 files |
| `assets/` | Stylesheets (`base.css`, `reference-refinements.css`), `theme.js`, brand logos, campaign & reference images, `logo.svg`, `logo-navbar.png` | 29 files |
| `config/` | Theme settings (`settings_schema.json`, `settings_data.json`) | 2 files |
| `locales/` | Translations (`en.default.json`) | 1 file |
| `figma-reference/` | React 19 + Vite 8 local interactive prototype synced 1:1 with Figma & Shopify theme (`src/App.tsx`, `src/index.css`) | Verified build passes |
| `butterproject-app/` | Separate Shopify embedded app scaffold (React Router 7 + Prisma) | Independent `package.json` |
| `docs/` | Legacy PRDs (`prd.md`, `buttercup-product-catalog-prd.md`, `buttercup-shopify-prd-amendment-v0.2.md`, `reference-prd-implementation.md`) | Superseded/wrapped by `docs/vault/` |
| `tests/` | Preview capture, image downloader, interaction test scripts (`*.cjs`) | 3 scripts |

## Verified Patterns, Schemas & Constraints
- **Commerce & Routing:** Shopify native routes (`/collections/...`, `/products/...`, `/cart`, `/blogs/...`, `/pages/...`, `/apps/giftregistry`) and AJAX Cart API (`CartDrawer` in `assets/theme.js` + `snippets/cart-drawer.liquid`). Rewards & full Gift Registry stay third-party Shopify apps; only Find Registry has a custom page template (`page.find-registry.json`).
- **Design Tokens & Accessibility (WCAG AA Verified):**
  - Palette: Plum `#4A2E3B`, Plum Dark `#331E28`, Butter `#EAD8A6`, Cream `#F4EFE8`, Warm White `#FBF9F5`, Ink `#2E2428`, Muted `#685B61` (5.64:1), Muted Light `#6A5C62` (5.53:1), Sale `#B84A3C`, Navbar Logo Warm Bronze-Gold `#8A5D16`.
  - Typography: `DM Serif Display` (display/headings) + `DM Sans` (UI/body).
  - Focus: `2px solid #4A2E3B` (`:focus-visible`, 11.44:1).
- **Navigation, Layout & Mobile Rules (Locked):**
  - Full-width 5-column Mega Menu (`Sale` + 8 categories: `Car Seats`, `Strollers`, `Gear`, `Feeding`, `Bath & Potty`, `Toys`, `Clothing`, `Shoes`) synced with `buttercupbabystore.com`.
  - Smart Sticky Navbar (reveal-on-scroll-up), enlarged Bronze-Gold navbar logo (`76px` desktop / `50px` mobile); dark footer retains light-gold `logo.svg`.
  - Mobile uses `overflow-x: clip` (never `overflow-x: hidden` on `body`, which breaks `position: sticky`), mobile drawer z-index `70`/`71` above sticky header (`45`) and docked vertical tabs (`40`).
  - Shop by Category on mobile is a horizontal swipe carousel; 5-column footer excludes Trust Bar & Quick Links, uses borderless `#EAD8A6` social SVGs, and embeds Pasadena Google Maps.
- **Hard Constraints (Do Not Violate):**
  - Keep Shopify theme, `figma-reference/`, and Figma file `vBCYIUhz0WJGSrHnJ7qMlY` visually 1:1 in sync.
  - Never hardcode catalog/inventory data in Shopify Liquid templates—always bind to Shopify objects/collections/metafields.
  - Do not list unverified brand names inside the "More Brands" banner.
  - No decorative arrows (`→`) inside CTA buttons (`antislop` rule).
