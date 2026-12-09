# Production Release Sign-Off — Buttercup Baby Store Theme
- **Version / Artifact:** `buttercup-shopify-theme.zip` (5.21 MB, 86 entries) | **Date:** 2026-12-09 | **Track:** Web (Shopify OS 2.0)
- **Release Status:** `READY FOR GATE 3 APPROVAL` (awaiting explicit user confirmation before uploading/publishing to live Shopify store)

## 1. Pre-Flight Quality & Security Gate (Fresh Evidence)
- [x] **JSON & Liquid Schema Validation:** 18 JSON files (`config/`, `locales/`, `sections/`, `templates/`) + 26 Liquid `{% schema %}` blocks validated → **0 errors**.
- [x] **Security & Secret Hygiene Scan:** 59 theme source files (`*.liquid`, `*.js`, `*.css`, `*.json`) scanned for hardcoded Shopify/API keys, `localhost`, insecure `http://`, and `eval(` → **0 hits**.
- [x] **Package Integrity (`buttercup-shopify-theme.zip`):** Verified 86 entries across standard Shopify OS 2.0 directories (`assets`, `config`, `layout`, `locales`, `sections`, `snippets`, `templates`); zero dev/prototype/secret files bundled.
- [x] **Reference Prototype Build (`figma-reference/`):** `npm run build` (`vite build`) passed in `538ms` (`0` errors).
- [x] **Design & Accessibility Gate:** WCAG AA contrast (`--muted` 5.64:1, `--muted-light` 5.53:1, `:focus-visible` 11.44:1), `antislop` audit clean, Desktop (`1440px`) + Mobile (`375px`) parity synced with Figma (`vBCYIUhz0WJGSrHnJ7qMlY`).

## 2. Merchant Pre-Publish Configuration (Unpublished Staging Theme First)
1. **Backup Current Live Theme:** In Shopify Admin → *Online Store → Themes*, duplicate the currently live theme and label it `Backup-Pre-Redesign-2026-12-09`.
2. **Upload as Unpublished Theme:** Click *Add theme → Upload zip file* and upload `d:\Project\buttercup\buttercup-shopify-theme.zip`. Do **not** publish immediately.
3. **Wire Shopify Admin Data (Theme Customizer):**
   - **Header Menus:** Assign Utility / Explore menu and Primary Shopping menu (Mega Menu taxonomy).
   - **Collections & Pages:** Verify Catalog (`/collections/all`), Blog, About Us (`page.about-us`), Brand List (`page.brand-list`), and Find Registry (`page.find-registry`) template assignments.
   - **App Embeds & Blocks:** Re-enable third-party Rewards widget, Gift Registry (`/apps/giftregistry`), Product Reviews app block on `main-product`, and Shopify Search & Discovery filters.
   - **Metafields:** Connect Tech Specs, Functions & Features, Care Instructions, and Compatible With rows on PDP.
4. **Optional CLI Check (with store access):** Run `shopify theme check` and preview via `shopify theme dev --store <store>.myshopify.com`.

## 3. Rollback Plan (One-Click Recovery < 1 Minute)
- If any layout, cart, checkout, or app-embed issue appears after publishing:
  1. Go to **Shopify Admin → Online Store → Themes → Theme library**.
  2. Locate `Backup-Pre-Redesign-2026-12-09` (or the previous live theme).
  3. Click **Publish** to restore the previous production storefront immediately (zero data/order loss).

## 4. Post-Deploy Smoke Test Checklist (Run Immediately After Publish)
- [ ] **Desktop (`1440px`) & Mobile (`375px`) Home:** Hero bento, horizontal mobile Category swipe, alternating campaign banners, 2×2 Best Sellers, Pasadena Google Maps footer.
- [ ] **Navigation & Drawers:** 5-column Mega Menu hover/keyboard focus, Smart Sticky Navbar scroll-up reveal, Mobile Drawer (`z-index` above header & edge tabs), Docked `Get 10% Off` & `Rewards` tabs without overlap.
- [ ] **Commerce Critical Path:** Search → Collection (unfiltered default) → PDP variant/media switch → AJAX Slide-Over Cart Drawer add/quantity/remove → Shopify Checkout handoff.
- [ ] **Third-Party Apps & Console:** Rewards, `/apps/giftregistry`, and Reviews load cleanly with zero browser console errors.
