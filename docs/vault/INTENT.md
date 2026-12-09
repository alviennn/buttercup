# Project Intent — Buttercup Baby Store Redesign
- **Tracks:** `[x] Web` `[ ] Mobile` `[ ] ML/AI`
- **Goal & Business KPI:** Modernize `buttercupbabystore.com` into a warm, editorial, high-converting Shopify Online Store 2.0 storefront with 1:1 visual parity across Figma (`vBCYIUhz0WJGSrHnJ7qMlY`), interactive local prototype (`figma-reference/`), and production Shopify theme (`buttercup-shopify-theme.zip`).
- **Target Users:** Expecting parents, new parents, and gift shoppers in Pasadena, CA & online across the US shopping for premium strollers, car seats, nursery furniture, feeding, toys, and baby apparel.

## Scope & Non-Goals
- **In-Scope:**
  - Full Shopify OS 2.0 theme (`layout/`, `templates/`, `sections/`, `snippets/`, `assets/`, `config/`, `locales/`) backed by native Shopify products, collections, variants, filters, cart AJAX API, and routes.
  - 5-column Mega Menu (`Sale` + 8 categories), Smart Sticky Navbar (scroll-up reveal), enlarged Warm Bronze-Gold navbar logo, docked edge Rewards & 10% Off tabs, and 5-column Pasadena Maps footer.
  - Custom storefront pages: Home, Catalog (all products unfiltered by default), Blog & Article, About Us, Brand List (logo-first visual grid, no A–Z filter, generic "More Brands" banner), Find Registry (`page.find-registry`), UPPAbaby Select Your Style, PDP, Cart Drawer, Search, 404, Password.
  - Responsive Desktop (`1440px`) + Mobile (`375px`) parity (horizontal swipe Category carousel on mobile, alternating campaign banners, clean 2×2 Best Sellers).
  - WCAG AA contrast compliance, `antislop` visual/copy hygiene, and structured Figma Design System (`🎨 Design System`).
- **Non-Goals:**
  - Custom Rewards app backend or full Gift Registry creation/management UI (both remain third-party Shopify apps; only Find Registry has a custom page).
  - Custom checkout modifications outside Shopify native checkout.
  - Hardcoded static product inventory inside production Liquid templates.

## Confirmed Domain Facts & Constraints
- Store location: Buttercup Baby Store, Pasadena, CA (embedded Google Maps in footer).
- Visual identity: Warm, soft, editorial palette (Option 1: Plum `#4A2E3B`, Butter `#EAD8A6`, Cream `#F4EFE8`, Warm White `#FBF9F5`) paired with `DM Serif Display` + `DM Sans`.
- Navbar logo uses Warm Bronze-Gold (`#8A5D16`, Option 2) for contrast on `#FBF9F5`; dark plum footer retains light-gold `logo.svg`.
- Third-party boundaries: Rewards widget, Gift Registry app (`/apps/giftregistry`), review app blocks, and Search & Discovery filters are merchant-configured in Shopify Admin.

## Acceptance Criteria
- [x] 1:1 visual parity across Figma (`vBCYIUhz0WJGSrHnJ7qMlY`), `figma-reference/`, and Shopify OS 2.0 theme on Desktop (`1440px`) and Mobile (`375px`).
- [x] All 13 JSON templates and 28 Liquid section schemas parse with zero syntax errors.
- [x] Interactive prototype builds cleanly (`vite build` exit 0) and AJAX Cart Drawer + Smart Sticky Navbar + Mega Menu + Mobile Drawer operate without overlap or horizontal overflow.
- [x] WCAG AA contrast (`>=4.5:1` body, `>=3:1` UI/large) and `antislop` audit pass across Home and all 6 utility pages.
- [ ] Stage 4 Production Release audit (`docs/vault/RELEASE.md`) signed off before merchant upload/publish to live Shopify store.
