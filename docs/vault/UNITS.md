# Units & Bolts Breakdown

## Unit 1: Brand Identity, Design System & Figma Parity
- **Scope & Interfaces:** Color/typography/spacing/z-index tokens (`DESIGN.md`), Figma `🎨 Design System` (`210:80` — 29 Primitive + 22 Semantic Variables, 7 Text Styles, live components), WCAG AA contrast, `antislop` hygiene.
- **Dependencies / Risks:** Visual drift between Figma, `figma-reference/src/index.css`, and `assets/reference-refinements.css`.
- **Acceptance Criteria:** All tokens verified AA; zero duplicate products; zero decorative CTA arrows (`→`); Figma `Homescreen` instances live Design System components.

| Bolt | Description | Track | Status | Verification Evidence |
| --- | --- | --- | --- | --- |
| B1.1 | Palette (Option 1), Typography (`DM Serif Display` + `DM Sans`) & Bronze-Gold Navbar Logo (Option 2) | Web | `done` | Figma `vBCYIUhz0WJGSrHnJ7qMlY`, `assets/logo-navbar.png`, `DESIGN.md` |
| B1.2 | Full `antislop` + WCAG AA audit (`--muted` 5.64:1, `--muted-light` 5.53:1, `:focus-visible` 11.44:1) | Web | `done` | `figma-reference` build clean + contrast verified |
| B1.3 | Structured Figma `Design System` page (`210:80`) & all 11 screens synced 1:1 with live mock dev | Web | `done` | 29 Primitives, 22 Semantics, 7 Text + 4 Effect Styles, 13 Vector Icons, Button/Filter/Product/Header/Footer components; live Footer instanced on all 8 desktop screens, 38 CTA arrows + Lorem removed |

## Unit 2: Global Navigation, Chrome & Floating Widgets
- **Scope & Interfaces:** Smart Sticky Header (`sections/header.liquid`), 5-col Mega Menu (`snippets/reference-navigation.liquid`), Mobile Drawer (`z-index: 70/71`), Docked Edge Tabs (`snippets/floating-widgets.liquid`), 5-col Footer with Pasadena Maps (`sections/footer.liquid`).
- **Dependencies / Risks:** `overflow-x: hidden` breaks sticky header; floating tabs occluding drawer or content.
- **Acceptance Criteria:** Mega Menu mirrors live `buttercupbabystore.com` taxonomy; scroll-up reveals sticky header; zero overlap on `375px` mobile.

| Bolt | Description | Track | Status | Verification Evidence |
| --- | --- | --- | --- | --- |
| B2.1 | 5-col Mega Menu (`Sale` + 8 categories) synced with live store taxonomy | Web | `done` | `snippets/reference-navigation.liquid` & `figma-reference/src/App.tsx` |
| B2.2 | Smart Sticky Navbar (scroll-up reveal) + Mobile Drawer z-index & `overflow-x: clip` fix | Web | `done` | Verified in `assets/reference-refinements.css`, `assets/theme.js`, `figma-reference` |
| B2.3 | 5-col Footer (no Trust Bar/Quick Links, borderless `#EAD8A6` social SVGs, Pasadena Google Maps) + Docked Edge Tabs | Web | `done` | `sections/footer.liquid`, `snippets/floating-widgets.liquid` |

## Unit 3: Storefront Pages, Editorial Banners & Commerce Flows
- **Scope & Interfaces:** Home (`templates/index.json`), Catalog (unfiltered default), PDP (`sections/main-product.liquid`), AJAX Slide-Over Cart Drawer (`snippets/cart-drawer.liquid` + `CartDrawer`), Blog/Article, About Us, Brand List (logo grid, no A–Z filter), Find Registry, Password/404.
- **Dependencies / Risks:** Third-party app embeds (Rewards, Gift Registry, Reviews) must be configured in Shopify Admin after upload.
- **Acceptance Criteria:** All 13 templates & 28 sections valid; mobile Category grid swipes horizontally; campaign banners alternate cleanly on mobile.

| Bolt | Description | Track | Status | Verification Evidence |
| --- | --- | --- | --- | --- |
| B3.1 | Home hero bento, mobile horizontal Category carousel, alternating campaign banners & 2×2 Best Sellers | Web | `done` | Desktop `1440px` + Mobile `375px` QA synced with Figma `125:2` |
| B3.2 | Utility pages (Catalog, Blog, Article, About Us, Brand List, Find Registry, Password) + `antislop` fixes | Web | `done` | 13 JSON templates + 28 Liquid sections validated |
| B3.3 | AJAX Slide-Over Cart Drawer + canonical Shopify routes (`/collections/...`, `/apps/giftregistry`) | Web | `done` | `snippets/cart-drawer.liquid`, `assets/theme.js` |

## Unit 4: Production Release Packaging & Operations Sign-Off (Stage 4)
- **Scope & Interfaces:** Final JSON/Liquid validation, security/secrets scan, prototype build check, `buttercup-shopify-theme.zip` packaging integrity, merchant upload & rollback runbook (`docs/vault/RELEASE.md`).
- **Dependencies / Risks:** Live Shopify store access & merchant Admin settings (menus, metafields, app blocks) must be verified on an unpublished duplicate theme first.
- **Acceptance Criteria:** Fresh Stage 4 pre-flight checks pass with zero errors; `docs/vault/RELEASE.md` approved at Gate 3.

| Bolt | Description | Track | Status | Verification Evidence |
| --- | --- | --- | --- | --- |
| B4.1 | Stage 4 Pre-Flight Audit (JSON/Liquid syntax, security/secrets scan, prototype build, zip verification) | Web | `done` | 18 JSON + 26 Liquid schemas (0 err), 59 src files security scan (0 hits), `vite build` 538ms, zip 86 entries |
| B4.2 | Write `docs/vault/RELEASE.md` & present Gate 3 Launch Approval checklist | Web | `done` | `docs/vault/RELEASE.md` ready for Gate 3 sign-off |
