# Design System Spec — Buttercup Baby Store
- **Figma Source of Truth:** File `vBCYIUhz0WJGSrHnJ7qMlY` → Page `Design System` (`210:80`, Board `211:20`)
  - **Foundations:** 29 Primitive Variables (`210:20`), 22 Semantic Variables (`210:50`), 7 Text Styles, 4 Effect Styles (`Elevation / Card`, `Elevation / Header Sticky`, `Elevation / Mega Dropdown`, `Elevation / Drawer`), 13 SVG Vector Icon Components (`221:54`..`221:122`).
  - **Core Components:** `Button / Interactive Set` (`222:24`, 9 variants), `Input / Search Pill (Desktop)` (`222:26`), `Chip / Filter` (`222:37`), `Card / Product` (`222:66`, 3 variants), `Section / Header (Desktop Smart Sticky)` (`222:71`), `Section / Header (Mobile 390px)` (`222:115`), `Section / Footer (Desktop 5-Col)` (`211:147`, with borderless `#EAD8A6` social SVGs, instanced across all 8 desktop screens).
- **Code Sources:** `figma-reference/src/index.css`, `assets/base.css`, `assets/reference-refinements.css`

## 1. Color Tokens (WCAG AA Verified)
| Token | Hex | Usage | Contrast / Notes |
| --- | --- | --- | --- |
| `--plum` | `#4A2E3B` | Primary brand, announcement bar, primary CTA, focus ring, Rewards tab | `11.44:1` on `#FBF9F5` (AAA) |
| `--plum-dark` | `#331E28` | Footer background, hover/pressed dark plum | AAA with `#FBF9F5` / `#EAD8A6` |
| `--butter` | `#EAD8A6` | Accent highlight, 10% Off tab, footer social SVGs, light-gold footer logo | Decorative/dark-bg accent |
| `--cream` | `#F4EFE8` | Utility nav, search pill surface, soft card surface | Light surface |
| `--warm-white` | `#FBF9F5` | Page background, sticky header, mega menu surface | Primary canvas |
| `--sage` | `#D8DFD2` | Editorial badge / soft promo surface | Accent surface |
| `--ink` | `#2E2428` | Primary headings & body text | `14.1:1` on `#FBF9F5` (AAA) |
| `--muted` | `#685B61` | Secondary labels, utility links, captions | `5.64:1` on `#FBF9F5` (AA) |
| `--muted-light` | `#6A5C62` | Input placeholders, subtle metadata | `5.53:1` on `#FBF9F5` (AA) |
| `--line` | `#E8DFD6` | Borders, dividers | Subtle structural divider |
| `--sale` | `#B84A3C` | Sale nav item, discount badges & sale price | AA large / bold UI |
| Navbar Logo | `#8A5D16` | Warm Bronze-Gold navbar logo (`logo-navbar.png`, Option 2) | High contrast on `#FBF9F5` |

## 2. Typography & Units
- **Fonts:** `--serif: "DM Serif Display", Georgia, serif` (display/section headings) | `--sans: "DM Sans", Arial, sans-serif` (UI, body, nav, prices).
- **Container:** `.page-width` max-width `1320px`, horizontal padding `32px` (desktop) / `16px` (mobile).
- **Breakpoints:** Desktop `>=1024px` (`1440px` QA), Tablet `768px–1023px`, Mobile `<=767px` (`375px` QA).
- **Logo Scale:** Navbar `76px` height (desktop) / `50px` height (mobile); Footer retains light-gold `logo.svg`.
- **Z-Index Layers:** Desktop nav `30` → Mega dropdown / Docked edge tabs `40` → Smart Sticky Header `45` → Mobile Drawer Scrim `70` → Mobile Drawer Panel `71` → Cart Drawer `>=80`.

## 3. Component Contracts & Required States
| Component | Required States | Locked Behavior |
| --- | --- | --- |
| Smart Sticky Header | `default`, `elevated`, `hidden`, `focus-within` | Hides on scroll down, reveals immediately on scroll up; never hides while focused/hovered. Uses `overflow-x: clip` on `body`. |
| 5-Col Mega Menu | `closed`, `hover/focus-within`, `active-link` | Full-width dropdown under `Sale` + 8 categories; 3 link cols + 2 editorial feature cards. |
| Buttons & CTAs | `default`, `hover`, `focus-visible`, `active`, `disabled` | Focus ring `2px solid #4A2E3B` (`offset 2px`). **No decorative `→` arrows** inside CTA labels. |
| Category Cards | `default`, `hover/selected`, `focus-visible` | On hover/select, label scales toward center & backdrop subtly darkens; horizontal swipe carousel on mobile (`375px`). |
| Product Cards | `default`, `hover-second-img`, `sale`, `sold-out`, `loading` | Responsive images, compare-at pricing, no duplicate products in same shelf. |
| Cart Drawer | `closed`, `open`, `loading`, `empty`, `error` | AJAX Shopify Cart API (`/cart/add.js`, `/cart/change.js`), quantity steppers, live subtotal. |
| Docked Edge Tabs | `default`, `hover`, `focus-visible` | Left vertical tab `Get 10% Off` (`#EAD8A6`), Right vertical tab `Rewards` (`#4A2E3B`), pinned to viewport edges without overlapping content. |
| 5-Col Footer | `desktop (5-col)`, `mobile (stacked)` | Categories, Top Brands, Store Info + Pasadena Google Maps embed, Newsletter; **no Trust Bar, no Quick Links**, borderless `#EAD8A6` social SVGs. |
