# Project Agent Rules — Buttercup Baby Store
- **Source of Truth:** `docs/vault/{CODEBASE,INTENT,UNITS,RELEASE}.md`, `DESIGN.md`, and Figma file `vBCYIUhz0WJGSrHnJ7qMlY`.
- **Commands:**
  - Prototype Dev: `npm --prefix d:\Project\buttercup\figma-reference run dev`
  - Prototype Build: `npm --prefix d:\Project\buttercup\figma-reference run build`
  - Shopify Dev / Check: `shopify theme dev --store <store>.myshopify.com` | `shopify theme check`
  - App Typecheck / Lint / Build: `npm --prefix d:\Project\buttercup\butterproject-app run typecheck` | `lint` | `build`
- **Third-Party Boundaries:**
  - Shopify native commerce (products, variants, inventory, collections, Search & Discovery filters, Checkout, AJAX Cart API) is always the source of truth—never hardcode catalog data in Liquid.
  - Rewards program, full Gift Registry (`/apps/giftregistry`), and product reviews are third-party Shopify apps; only Find Registry (`templates/page.find-registry.json`) has a custom storefront layout.

## Confirmed Decisions & Do-Not-Repeat Rules
| Date | Decision / Rule | Reason |
| --- | --- | --- |
| 2026-12-09 | Use Palette Option 1 (Plum `#4A2E3B`, Butter `#EAD8A6`, Cream `#F4EFE8`, Warm White `#FBF9F5`) + `DM Serif Display` & `DM Sans` | Approved editorial baby boutique aesthetic |
| 2026-12-09 | Navbar logo uses Warm Bronze-Gold (`#8A5D16`, Option 2) at `76px` desktop / `50px` mobile; dark footer keeps light-gold `logo.svg` | High visibility on light header without losing warm brand tone |
| 2026-12-09 | Never use `overflow-x: hidden` on `body` (use `overflow-x: clip`) | `overflow-x: hidden` breaks Smart Sticky Navbar (`position: sticky`) |
| 2026-12-09 | Mobile Drawer z-index must stay `70`/`71` (above Header `45` and Edge Tabs `40`) | Prevents sticky header & floating widgets from overlapping mobile menu |
| 2026-12-09 | Mobile Shop by Category must be a horizontal swipe carousel; campaign banners alternate cleanly | Matches Figma mobile layout (`125:2`) & avoids cramped 4-stack |
| 2026-12-09 | Footer has 5 columns with Pasadena Google Maps, borderless `#EAD8A6` social SVGs, and NO Trust Bar or Quick Links | Explicit user design direction |
| 2026-12-09 | Brand List uses logo-first grid with NO A–Z letter filter; "More Brands" banner must NOT name unverified brands | Helps visual brand recognition & avoids unverified claims |
| 2026-12-09 | Catalog page loads all products with zero active filters by default | Explicit user requirement |
| 2026-12-09 | No decorative arrows (`→`) inside CTA buttons; maintain WCAG AA contrast (`--muted` `#685B61`, `--muted-light` `#6A5C62`) | `antislop` & accessibility standard |
| 2026-12-09 | Keep Figma (`vBCYIUhz0WJGSrHnJ7qMlY`), `figma-reference/`, and Shopify theme synced 1:1 on every UI change | Single visual source of truth |
