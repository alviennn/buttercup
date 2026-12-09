---
title: "Buttercup Baby Store — Universal Product Catalog"
type: PRD
version: "1.0"
status: draft
date: 2026-10-19
platform: Shopify Online Store
scope_id: PRODUCT_CATALOG
scope_status: proposed
base_document: buttercup-shopify-redesign-prd.md
related_amendment: buttercup-shopify-prd-amendment-v0.3.md
implementation_approach: "Existing Shopify theme customization"
preferred_technologies: [Liquid, HTML, CSS, TypeScript, JavaScript, JSON_templates]
source_of_truth: "Shopify collections, products, variants, navigation and storefront filter configuration"
---

# Product Requirements Document — Universal Product Catalog

> Standalone scope specification. This document adds requirements for a shared catalog / collection template. It does not replace the existing navigation, product detail, or visual identity specifications. **Proposed** requirements are design decisions, not claims about the current Shopify configuration.

## §1. Executive Summary

Build a consistent, reusable **Product Listing Page (PLP)** for all Buttercup Baby Store product lines. One collection template and a shared component library shall power category and subcategory pages; each page must display its own Shopify collection content and supported facets. The catalog redesign must not require a custom Shopify app or a headless storefront.

Reference for visual hierarchy and product discovery: Albee Baby, **not** for direct reproduction of assets or branding.

## §2. Applicable Collections & Routing

### §2.1 Supported product lines

| Top-level navigation | Expected collection use |
|---|---|
| Car Seats | Parent and relevant child collections |
| Strollers | Parent and relevant child collections |
| Gear | Parent and relevant child collections |
| Sale | Existing promotional / sale collection |
| Feeding | Parent and relevant child collections |
| Bath & Potty | Parent and relevant child collections |
| Toys | Parent and relevant child collections |
| Clothing | Parent and relevant child collections |
| Shoes | Parent and relevant child collections |

- Treat the **Shopify collection handle and configured navigation** as canonical; do not assume that labels equal URL handles.
- Support category and nested-category collections with the **same template** unless an approved design exception exists.
- Do not invent new product lines, child collections, menu links or filters.
- Preserve existing collection URLs and product links.

### §2.2 Page composition

```text
Global utility bar + header + primary navigation
Breadcrumbs (when available)
Collection heading + optional description / banner
Optional subcategory / featured-collection links
Catalog toolbar: count | filters | sorting
Filter sidebar (desktop) + product grid
Pagination / load-more according to existing theme capability
Optional collection SEO description (if configured)
Global footer
```

## §3. Goals and Success Criteria

| ID | Success criterion |
|---|---|
| SC-CAT-001 | All supported collection routes render the shared catalog UI without category-specific hardcoding. |
| SC-CAT-002 | Product images, title, vendor, prices, discounts, availability and links reflect Shopify data. |
| SC-CAT-003 | Only configured, applicable filter facets and values appear for a collection. |
| SC-CAT-004 | Sorting, filtering and pagination work together and remain navigable. |
| SC-CAT-005 | Product cards and grid layout are consistent across product lines. |
| SC-CAT-006 | Desktop and mobile layouts preserve usability, readable prices and clear interaction states. |
| SC-CAT-007 | Merchants can update collection imagery / descriptions using existing Shopify content or supported Theme Editor settings. |
| SC-CAT-008 | Existing store search, cart, theme apps and Product Detail Page (PDP) behavior remain intact. |

## §4. Scope

### §4.1 In Scope

- Shared Shopify collection template and responsive catalog layout.
- Collection title, breadcrumb, description and optional banner.
- Optional collection navigation / subcategory tiles when corresponding URLs exist.
- Shared product card, price and promotional badge treatment.
- Shopify-compatible facets, sorting, product counts and clear-filter behavior.
- Desktop filter sidebar and mobile filter drawer.
- Collection empty states and pagination.
- Design variants for long names, sale items, unavailable items and variants.
- Merchant-managed content with Shopify data / Theme Editor settings where practical.

### §4.2 Out of Scope

- New products / collections, catalogue import or data migration.
- Redefining inventory, shipping, tax, payments, checkout, or product variant business logic.
- Custom search backend, personalized ranking, recommendation engine or Shopify app.
- New review, wishlist, Quick Add / Quick View features or third-party integrations.
- Product Detail Page redesign (covered by the existing PDP PRD).
- Hand-creating distinct PLPs for each category.
- Headless / Hydrogen / React storefront migration.

## §5. Global Business Rules

- **BR-CAT-001:** Render products from the current Shopify `collection`, not a hardcoded array.
- **BR-CAT-002:** Display only products returned in the current collection result set under active storefront rules.
- **BR-CAT-003:** Product links use Shopify-generated product URLs / routes.
- **BR-CAT-004:** Price, compare-at price, variants and availability use Shopify data; promotional badges must not imply a discount that does not exist.
- **BR-CAT-005:** Filter options are generated from configured Shopify storefront facets, not static menus.
- **BR-CAT-006:** Filtering and sorting must preserve supported query parameters and remain compatible with pagination.
- **BR-CAT-007:** Absent product attributes or unsupported facets must not be invented for a collection.
- **BR-CAT-008:** Product Card must be shared by all product lines, including Sale; merchandising labels may differ only with confirmed data.
- **BR-CAT-009:** Changes to Shopify catalog taxonomy or search/filter app configuration require merchant approval.
- **BR-CAT-010:** Redesign must not modify the functionality of existing cart, checkout or product forms.

## §6. Functional Requirements

### F-CAT-001 — Collection Header

- Render collection title from `collection.title`.
- Support optional collection image and description (`collection.image`, `collection.description`) where available.
- Show a breadcrumb / Back to Catalog route if a valid navigation path is available.
- Description can be collapsed/limited visually only if the full text remains accessible; do not replace store content with fabricated copy.
- Allow collection pages without banners to remain visually complete.

### F-CAT-002 — Subcategory / Collection Discovery (Optional)

- Display optional child-collection tiles/links only when explicitly configured in Shopify Navigation or Theme Editor.
- Tile contents: image (optional), collection label and valid destination.
- Do not assume nested collection relationships based only on naming conventions.
- Responsive: horizontal scrolling or compact grid on mobile.

### F-CAT-003 — Catalog Toolbar

- Include visible product-result count where the theme/backend exposes it accurately.
- Include Sort By control with Shopify-supported options (e.g. Featured, Best Selling, Alphabetical, Price, Date) **only when enabled/available**.
- Include Filter control with active-filter indication.
- Preserve the chosen sort order while filtering.
- Avoid inventing fixed counts or options for mock Figma data.

### F-CAT-004 — Faceted Filtering

- Read supported filters from `collection.filters` / current Shopify filter data provided by the theme.
- Examples **only if configured**: availability, price, brand/vendor, product type, color, size.
- Display applied filters as removable chips and offer Clear All.
- Support appropriate input UI: checkbox/list, price range, swatch where actual data exists.
- Ensure filters with no available options do not create empty UI blocks.
- Price fields must validate number/range input and use store currency formatting.
- Do not add a filtering framework or app solely to reproduce the reference store.

### F-CAT-005 — Product Grid

- Target columns: desktop 4; tablet 2–3; mobile 2 (adaptable to actual viewport and theme constraints).
- Reuse **Product Card** for all categories; support variable title length without major layout jumps.
- Cards link to product detail; do not require Quick Add.
- Show product images using Shopify-generated responsive image URLs with image dimensions and suitable loading behavior.
- Maintain consistent image aspect ratios without cropping important product information.

### F-CAT-006 — Product Card

**Required when available:**

1. Product image.
2. Brand/vendor.
3. Product title.
4. Current Shopify-formatted price.
5. Compare-at price, only if greater than current price and applicable.
6. Availability state when needed.

**Conditional only when supported:** rating, color swatches, Sale/New/Best Seller badges, secondary image on hover.

- Never show fabricated rating or sale information.
- Sale cards use the same markup/layout as other product lines.
- Handle missing image with a neutral, nonbroken placeholder.

### F-CAT-007 — Pagination

- Use existing theme's Shopify-compatible pagination method or approve a documented change.
- Navigation between pages must retain valid sort/filter parameters.
- Do not default to infinite scroll without client approval.
- Provide loading feedback only when asynchronous page transitions are implemented.

### F-CAT-008 — Empty and Error States

- Empty collection: show neutral empty-catalog message and a valid browse destination.
- Filter returns zero results: show no-results message with Clear Filters action.
- Media loading failure: show fallback image treatment.
- Do not claim a Shopify network-error state unless the implementation exposes a recoverable error.

### F-CAT-009 — Responsive Interaction

- Desktop: sidebar filters, visible sort control, 4-column product grid where width permits.
- Mobile: Filter button opens accessible drawer; sort remains accessible; grid defaults to 2 columns where readable.
- Drawer must support Close, Escape, keyboard focus management, clear/apply behavior aligned with the existing theme.
- Do not allow horizontal page overflow or obstruct product titles/prices.

## §7. Shopify Theme Implementation

### §7.1 Target architecture

- Prefer extending existing `templates/collection.json` and currently assigned collection templates.
- Reuse / adapt active theme's collection main section, product card snippet, filter/sort UI, pagination and styles.
- Introduce new sections/snippets only where necessary and avoid duplicate product card implementations.
- Use theme editor settings/blocks for optional banners, descriptions and category tiles.
- Existing Shopify apps and theme JavaScript must be audited before replacing filter or variant-related components.

### §7.2 Liquid data contract

| UI area | Shopify source |
|---|---|
| Collection heading | `collection.title` |
| Description | `collection.description` |
| Collection image | `collection.image` |
| Products | `collection.products` (paginated within theme) |
| Filter facets | `collection.filters` |
| Sort options | `collection.sort_options` and active sort state |
| Product name | `product.title` |
| Brand | `product.vendor` |
| Price | Product / variant price rendered with Shopify money filters |
| Availability | Product / variant availability |
| Product image | `product.featured_media` / `product.media` |

### §7.3 TypeScript use

- **Liquid remains required** for Shopify theme rendering, section schema and store data bindings.
- TypeScript may be used for progressive enhancement (filter drawer, interactions, state synchronization) **only if compiled to browser-compatible JavaScript in `assets/`**.
- Browsers do not execute raw `.ts` theme assets; a build step is required if TypeScript is introduced.
- Prefer reusing the existing theme's JavaScript rather than adding a TypeScript build pipeline without material benefit.
- Do not create a Vite/Next.js standalone storefront as the production output.

## §8. Design System & Responsive Guidance

Adopt palette from `buttercup-shopify-prd-amendment-v0.3.md`:

| Token | Hex | Usage |
|---|---|---|
| Brand Primary / Warm Accent | `#D9BF77` | Brand accent, badges, selected promotions |
| Deep Navy | `#1D3557` | Headings, high-contrast primary CTA and navigation text |
| Muted Blue | `#457B9D` | Secondary actions, links and interaction emphasis |
| Soft Aqua | `#A8DADC` | Supporting UI surfaces |
| Soft Mint | `#F1FAEE` | Soft section backgrounds |
| White | `#FFFFFF` | Main catalog and product-card canvas |
| Border | `#E5E7EB` | Dividers and controls |
| Secondary Text | `#667085` | Supporting text |

- **Primary brand color is Warm Accent**, not Muted Blue or Deep Navy.
- Primary action buttons may remain Deep Navy for accessible contrast; brand identity and CTA color need not match.
- White / neutrals remain dominant on catalog pages to prioritize product photography.
- Use reusable Figma components, Auto Layout and coherent spacing; show desktop 1440px and mobile 390px, tablet 768px as an adaptation target.
- Reuse the global header/footer/navigation from the base PRD without redesigning them in this scope.

## §9. Acceptance Criteria

| ID | Scenario | Expected outcome |
|---|---|---|
| AC-CAT-001 | Open Car Seats and Shoes collection routes | Shared layout renders each collection's own products, title and applicable facets. |
| AC-CAT-002 | Open collection without image | Heading and grid remain correctly aligned; no broken banner. |
| AC-CAT-003 | Filter by a supported facet | Results update; selected filter shown; clear control available. |
| AC-CAT-004 | Sort filtered products | Sort is applied without unintentionally removing filters. |
| AC-CAT-005 | Navigate to next product page | Valid filter/sort state is retained according to existing theme behavior. |
| AC-CAT-006 | Show product with compare-at price | Old/new price treatment only appears for genuine discount data. |
| AC-CAT-007 | Open catalog on 390px device | Navigation, toolbar, filter drawer and 2-column grid are usable without horizontal overflow. |
| AC-CAT-008 | Open category with no applicable color facet | Color filter does not appear as a fabricated option. |
| AC-CAT-009 | Select a product card | Navigate to the correct Shopify product URL. |
| AC-CAT-010 | Merchant updates collection description | Updated Shopify content appears without hardcoded text changes. |
| AC-CAT-011 | Collection has no products / filter gives zero matches | Appropriate empty state and recovery path shown. |

## §10. Non-Functional Requirements

- **NFR-CAT-001 — Accessibility:** Clear labels, visible keyboard focus, non-color-only states, accessible filter-drawer interaction; target WCAG 2.2 AA where feasible, subject to theme audit.
- **NFR-CAT-002 — Performance:** Responsive images, lazy-load offscreen product media, avoid large new JavaScript dependencies; measure performance rather than claim untested targets.
- **NFR-CAT-003 — SEO:** Retain server-rendered collection/product links, semantic headings, canonical handling and existing URLs.
- **NFR-CAT-004 — Maintainability:** One shared collection structure and reusable product card; no category-specific markup duplication.
- **NFR-CAT-005 — Compatibility:** Validate existing filter app/Search & Discovery configuration and app-injected UI before implementation.
- **NFR-CAT-006 — Deployment:** Implement and QA on duplicate/unpublished development theme; do not modify live theme directly.

## §11. Risks & Dependencies

| ID | Risk / dependency | Mitigation |
|---|---|---|
| R-CAT-001 | Some desired filters are not configured for a category. | Only design functional facets from confirmed Shopify configuration; label unverified facets TBD. |
| R-CAT-002 | Active theme already provides specialized filter scripts/app UI. | Inspect code/app integrations before refactoring. |
| R-CAT-003 | Child navigation is not represented as actual Shopify collection relationships. | Drive child links from merchant configuration, not inferred hierarchy. |
| R-CAT-004 | New UI is too complex for the Rp3,000,000 refresh scope. | Prioritize template reuse, existing theme components and baseline accessibility. |
| R-CAT-005 | Figma contains static cards mistaken for production data. | Treat mock products/prices as visual placeholders only. |

## §12. Open Questions (Verify with Merchant / Shopify Admin)

- **OQ-CAT-001 [P1]:** What is the name/version of the currently published Shopify theme?
- **OQ-CAT-002 [P1]:** Which existing collection templates and filter/search apps are in use?
- **OQ-CAT-003 [P1]:** Which collection handles and menu link structures are authoritative for Car Seats through Shoes?
- **OQ-CAT-004 [P1]:** Which Shopify Search & Discovery facets and sort options are currently configured?
- **OQ-CAT-005 [P2]:** Is pagination or Load More currently used, and should its behavior stay unchanged?
- **OQ-CAT-006 [P2]:** Are ratings, color swatches and New/Best Seller labels backed by live data or apps?
- **OQ-CAT-007 [P2]:** Should collections display optional collection banners and subcategory links on every category or only selected ones?
- **OQ-CAT-008 [P2]:** Is a TypeScript build pipeline already present, or should the existing theme JavaScript remain unchanged?

## §13. Figma AI Generation Instructions

Generate **only the universal Product Catalog / Collection Page**, not the homepage or PDP. Use the existing Buttercup global header, both navigation levels and footer from the base design. Produce:

1. A **1440px desktop collection page** with optional banner/description, subcategory links, desktop filter sidebar, sort toolbar and 4-column product grid.
2. A **390px mobile collection page** with compact title, filter drawer trigger, sort control and 2-column grid.
3. A **mobile filter drawer state** and **zero-results state**.
4. Reusable components for Product Card, price states, badges, filter group, filter chip, sort control and pagination.

Use representative product photos/content only as **design placeholders**; do not fabricate factual store ratings, discounts or inventory. Demonstrate one Car Seats example and indicate that the **same design is data-driven for Strollers, Gear, Sale, Feeding, Bath & Potty, Toys, Clothing and Shoes**. Do not generate unique page layouts for those categories. Use the palette in §8 with `#D9BF77` as the **primary brand color**.

## Change Log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-10-19 | Initial dedicated reusable catalog/collection PRD covering all product lines. |
