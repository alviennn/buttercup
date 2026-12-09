---
# Canonical PRD frontmatter.
# Intended to be machine-readable by AI-assisted design and Shopify theme development tooling.

title: "Buttercup Baby Store: Storefront Redesign"
type: PRD
version: "0.1"
status: draft
date: 2026-10-15
industry: ecommerce
platform: Shopify
reference_store: "Albee Baby"

stakeholders:
  - { role: "Store Owner / Client", name: "TBD" }
  - { role: "Product Designer", name: "Alvien" }
  - { role: "Shopify Theme Developer", name: "AI-assisted Development" }

scopes:
  STOREFRONT_REFRESH:
    name: "Storefront UI Refresh"
    status: active
    priority: 1
    sections:
      - "Home"
      - "Header"
      - "Navigation"
      - "Footer"
      - "Collection"
      - "Product"
      - "Responsive"

reference_sites:
  primary:
    name: "Albee Baby"
    url: "https://www.albeebaby.com/"
    usage: "UX hierarchy, ecommerce layout, product discovery, merchandising structure"
  existing_store:
    name: "Buttercup Baby Store"
    url: "https://www.buttercupbabystore.com/"
    usage: "Existing content, Shopify catalog, brand identity, navigation, business functionality"

implementation:
  platform: Shopify
  approach: "Existing theme customization"
  architecture: "Shopify Online Store theme"
  technologies:
    - Liquid
    - HTML
    - CSS
    - JavaScript
    - JSON Templates
    - Shopify Sections
    - Shopify Snippets
  preserve_existing_commerce_logic: true
  custom_shopify_app_required: false
---

# Document Map

| Section | Purpose |
|---|---|
| §1 | Executive Summary |
| §2 | Goals & Success Criteria |
| §3 | Stakeholders & Users |
| §4 | Glossary |
| §5 | Product Principles |
| §6 | Global Business Rules |
| §7 | Scope & Out of Scope |
| §8 | Information Architecture |
| §9 | Global UI Requirements |
| §10 | Home Requirements |
| §11 | Collection Requirements |
| §12 | Product Page Requirements |
| §13 | Responsive Requirements |
| §14 | Shopify Theme Requirements |
| §15 | Design System |
| §16 | Acceptance Criteria |
| §17 | Non-Functional Requirements |
| §18 | Assumptions |
| §19 | Risks |
| §20 | Open Questions |
| §21 | Change Log |

# Rules for AI Design and Coding Assistants

- Read this PRD before generating UI or implementation.
- Treat Albee Baby as a structural reference, not a pixel-perfect design source.
- Do not copy Albee Baby branding, content, visual assets, or proprietary UI verbatim.
- Preserve the Buttercup Baby Store brand and existing Shopify commerce capabilities.
- Do not invent new commerce functionality unless explicitly documented.
- Do not replace Shopify-native product, variant, cart, collection, or pricing logic with static mock UI in production implementation.
- Generated UI should remain feasible within Shopify theme architecture.
- Prefer reusable Shopify Sections and Snippets over hardcoded page markup.
- Merchant-editable content should use Shopify section settings, blocks, metafields, or dynamic sources where appropriate.
- Existing store data remains the source of truth for products, prices, collections, variants, inventory, and URLs.
- Unknown requirements must remain `TBD`.

# §1. Executive Summary

Buttercup Baby Store is an existing Shopify ecommerce storefront selling baby products including strollers, car seats, baby gear, nursery items, feeding products, toys, clothing, shoes, and related accessories.

The current project is a storefront visual and UX refresh.

The redesign should improve:

- visual hierarchy;
- product discovery;
- navigation clarity;
- merchandising presentation;
- perceived quality;
- responsive usability;
- consistency between ecommerce components.

Albee Baby is provided by the client as the primary design reference.

The redesign must not create a direct replica of Albee Baby.

The intended direction is:

**Albee Baby ecommerce structure + Buttercup Baby Store identity.**

The current Shopify catalog, commerce workflows, and existing store functionality should remain operational unless explicitly changed in this PRD.

The preferred delivery process is:

**Existing Store Audit → UX Structure → High-Fidelity Design → Client Validation → Shopify Theme Implementation → Responsive QA → Publish**

# §2. Goals & Success Criteria

## §2.1 Goals

- Modernize the existing Buttercup Baby Store storefront.
- Improve product visibility and product discovery.
- Establish clearer information hierarchy across the Home page.
- Improve browsing between major product categories.
- Provide a stronger ecommerce merchandising structure.
- Improve responsive behavior for mobile users.
- Establish reusable UI components.
- Ensure the design can be implemented within Shopify theme architecture.
- Preserve existing Shopify commerce functionality.

## §2.2 Success Criteria

| ID | Criterion |
|---|---|
| SC-001 | Primary product categories are accessible directly from the main navigation. |
| SC-002 | Home presents a clear visual hierarchy from promotional content to category discovery and product merchandising. |
| SC-003 | Product cards use one consistent visual system across Home and Collection surfaces. |
| SC-004 | Collection pages expose filtering and sorting without obscuring the product grid. |
| SC-005 | Product pages clearly communicate product title, brand, price, variants, and primary purchase action. |
| SC-006 | All primary storefront layouts are usable at desktop and mobile widths. |
| SC-007 | Content that merchants are expected to change is not unnecessarily hardcoded. |
| SC-008 | Existing Shopify cart, catalog, variant, inventory, pricing, and collection behavior remains functional. |
| SC-009 | The redesign does not require a custom Shopify app for core layout functionality. |
| SC-010 | UI implementation remains consistent with approved Figma design while respecting Shopify theme constraints. |

# §3. Stakeholders & User Roles

## §3.1 Store Owner / Merchant

Responsible for:

- maintaining product information;
- managing collections;
- changing promotional content;
- managing store operations;
- approving final design direction.

## §3.2 Customer

Primary storefront user.

Typical goals:

- discover baby products;
- browse categories;
- find trusted brands;
- compare products;
- inspect product details;
- select product variants;
- add products to cart;
- complete a purchase.

## §3.3 Product Designer

Responsible for:

- UX structure;
- visual direction;
- component hierarchy;
- responsive layouts;
- design consistency;
- developer handoff.

## §3.4 Shopify Theme Developer

Responsible for:

- translating the approved Figma UI into Shopify theme components;
- preserving existing Shopify commerce logic;
- maintaining theme configurability;
- implementing responsive behavior;
- validating compatibility with existing store functionality.

# §4. Glossary

| Term | Definition |
|---|---|
| Storefront | Customer-facing Shopify website. |
| Theme | Shopify presentation layer controlling storefront layout and appearance. |
| Liquid | Shopify templating language used to render storefront content and commerce data. |
| Section | Modular Shopify theme component configurable through the Theme Editor. |
| Block | Repeatable configurable content item nested within a Shopify Section. |
| Snippet | Reusable Liquid partial used by multiple theme components. |
| JSON Template | Shopify page template defining section composition. |
| Collection | Shopify grouping of products. |
| Product Card | Reusable UI component representing a product in a listing or merchandising section. |
| PDP | Product Detail Page. |
| PLP | Product Listing Page / Collection Page. |
| Theme Editor | Shopify interface used by merchants to configure sections and settings. |
| Dynamic Source | Shopify data source connected to section settings or metafields. |
| Metafield | Custom Shopify data attached to products, collections, or other resources. |
| Merchant-editable | Content that the store owner can change without modifying source code. |
| Existing Theme | Current production theme used by Buttercup Baby Store. |
| Development Theme | Unpublished Shopify theme used for development and QA. |
| As-Is | Current Buttercup storefront behavior or structure. |
| Redesign Decision | Intentional change proposed by this PRD. |
| TBD | Requirement requiring validation before implementation. |

# §5. Product & UX Principles

- Product content must remain the primary visual focus.
- Navigation must prioritize common shopping destinations.
- Important product categories should be discoverable without excessive navigation.
- Promotional sections must not overpower product discovery.
- Visual hierarchy must remain clear even when multiple merchandising sections appear on the same page.
- The design should feel modern, premium, warm, and family-oriented.
- The interface should avoid excessive decorative baby-themed graphics.
- Whitespace should separate major content groups.
- Reusable components should behave consistently across storefront pages.
- Mobile layouts must not be treated as scaled-down desktop layouts.
- Ecommerce interactions must remain predictable and familiar.

# §6. Global Business Rules

- **BR-001:** Existing Shopify products remain the source of truth for product content.
- **BR-002:** Product prices must be rendered from Shopify product or variant data.
- **BR-003:** Product availability must use Shopify inventory state.
- **BR-004:** Product URLs must use existing Shopify product routes.
- **BR-005:** Collection URLs must use existing Shopify collection routes.
- **BR-006:** Existing product variants must remain selectable where applicable.
- **BR-007:** Add-to-cart actions must use Shopify's existing cart behavior.
- **BR-008:** Store redesign must not modify checkout business logic.
- **BR-009:** Existing apps must not be removed without explicit approval.
- **BR-010:** Unknown app-dependent functionality must be identified before replacing the relevant UI.
- **BR-011:** Product merchandising sections should use Shopify product or collection sources instead of hardcoded product data.
- **BR-012:** Editable promotional content should be configurable from Shopify Theme Editor where practical.
- **BR-013:** Existing SEO-critical routes must not be changed solely for visual redesign.
- **BR-014:** Albee Baby is a UX reference only and must not be reproduced as an exact clone.
- **BR-015:** New behavior not documented in this PRD must not be assumed to be required.

# §7. Scope & Out of Scope

## §7.1 In Scope

### Global

- Announcement Bar
- Header
- Search presentation
- Main Navigation
- Footer
- Product Card
- Buttons
- Badges
- Typography
- Spacing
- Responsive layout

### Home

- Hero
- Shop by Category
- Best Sellers
- Promotional Banners
- Stroller merchandising
- Car Seat merchandising
- Shop by Brand
- New Arrivals
- Why Shop Buttercup
- Store / About section
- Newsletter

### Collection / PLP

- Collection header
- Product count
- Product sorting
- Product filtering presentation
- Product grid
- Product cards
- Empty state
- Mobile filter presentation

### Product / PDP

- Product media gallery
- Product title
- Vendor / brand
- Rating area if supported
- Pricing
- Compare-at pricing if available
- Variant selectors
- Quantity controls if existing behavior requires them
- Add to Cart
- Product information
- Shipping / returns presentation
- Related products

## §7.2 Out of Scope

- Shopify checkout redesign.
- Custom checkout development.
- New payment gateway integration.
- New shipping provider integration.
- Product migration.
- Collection restructuring at database/catalog level unless explicitly approved.
- Custom Shopify application development.
- ERP integration.
- CRM integration.
- Custom loyalty platform.
- New review platform integration.
- Custom search backend.
- Headless Shopify migration.
- Hydrogen storefront migration.
- React/Vite storefront replacement.
- Full replatforming.
- Copywriting for all store products.
- Product photography.
- Brand identity replacement.

# §8. Information Architecture

## §8.1 Primary Navigation

Proposed primary categories:

1. Strollers
2. Car Seats
3. Baby Gear
4. Nursery
5. Feeding
6. Bath & Potty
7. Toys
8. Clothing
9. Shoes
10. Brands
11. Sale

Exact category structure remains subject to existing Shopify navigation data.

## §8.2 Utility Navigation

- Search
- Customer Account
- Cart

## §8.3 Navigation Rule

The redesign should consume Shopify navigation menus where practical rather than hardcoding menu items.

# §9. Global UI Requirements

## F-GLOBAL-001 — Announcement Bar

**Purpose:** Display store-wide promotional or operational information.

### Requirements

- Positioned above the main header.
- Compact height.
- Supports short merchant-editable message.
- Optional link.
- Must not visually compete with the main header.

### Shopify Implementation

Prefer:

- Section setting for text.
- URL setting for optional link.
- Theme setting or section setting for surface treatment.

---

## F-GLOBAL-002 — Header

### Desktop

Header should expose:

- logo;
- search;
- customer account;
- cart.

Search should be visually prominent enough to support large-catalog browsing.

### Mobile

Header should expose:

- menu trigger;
- logo;
- search access;
- cart.

### Rules

- Existing account and cart routes must remain functional.
- Header should remain readable over default page background.
- Sticky behavior is optional and must be validated before implementation.

---

## F-GLOBAL-003 — Navigation

### Desktop

Use horizontal primary navigation.

Support dropdown or mega-menu behavior only if compatible with existing navigation depth.

### Mobile

Use drawer-based navigation.

Nested navigation must clearly communicate hierarchy.

---

## F-GLOBAL-004 — Product Card

Required information:

1. Product image
2. Vendor / brand
3. Product title
4. Current price
5. Compare-at price when applicable
6. Optional badge
7. Optional rating if existing review data is available

Potential badges:

- Sale
- New
- Best Seller

### Interaction

Optional:

- secondary image on hover;
- subtle image zoom;
- quick link.

Do not introduce Quick Add unless product/variant behavior has been validated.

# §10. Home Requirements

## F-HOME-001 — Hero

### Purpose

Communicate one primary campaign or merchandising message.

### Required Content

- Eyebrow or supporting label
- Heading
- Short body copy
- Primary CTA
- Hero image

Optional:

- Secondary CTA

### Layout

Desktop:
Two-column or editorial banner composition.

Mobile:
Stacked layout or responsive background composition.

### Shopify Configuration

Merchant-editable:

- heading;
- text;
- CTA label;
- CTA link;
- desktop image;
- mobile image.

---

## F-HOME-002 — Shop by Category

### Categories

Target initial categories:

- Strollers
- Car Seats
- Nursery
- Feeding
- Baby Gear
- Toys

### Component

Each category card supports:

- image;
- category name;
- destination URL.

### Shopify Configuration

Prefer section blocks.

Each block:

```text
category_image
category_title
category_link
```

Maximum default count:

6

---

## F-HOME-003 — Best Sellers

### Purpose

Expose high-priority products early in the shopping journey.

### Data Source

Merchant-selected collection.

### Presentation

Desktop:
4 product cards visible per row or carousel viewport.

Mobile:
2-column grid or horizontal product carousel.

### Merchant Settings

- section title;
- selected collection;
- product limit;
- optional "View All" link.

---

## F-HOME-004 — Promotional Cards

Display two merchandising campaigns.

Example conceptual usage:

- Travel Essentials
- Safe Every Journey

Each card contains:

- image;
- heading;
- CTA;
- destination URL.

Do not hardcode campaign names in production implementation.

---

## F-HOME-005 — Stroller Merchandising

Display products from a stroller-related Shopify collection.

Merchant-selectable collection.

Reuse global Product Card.

---

## F-HOME-006 — Car Seat Merchandising

Display products from a car-seat-related Shopify collection.

Merchant-selectable collection.

Reuse global Product Card.

---

## F-HOME-007 — Shop by Brand

Display priority brands.

Each brand item supports:

- brand logo;
- brand name;
- destination URL.

Prefer merchant-managed block configuration unless an existing brand taxonomy can be consumed safely.

---

## F-HOME-008 — New Arrivals

Display products from a merchant-selected collection representing new products.

Reuse Product Card.

Optional `New` badge should only appear if its data source or rule is explicitly defined.

---

## F-HOME-009 — Why Shop Buttercup

Purpose:

Communicate store trust and differentiation.

Recommended maximum:

4 benefit items.

Each item:

- icon;
- heading;
- short description.

Proposed examples:

- Curated Baby Essentials
- Trusted Brands
- Expert Support
- Local Store

Final copy remains merchant-approved content.

---

## F-HOME-010 — About / Local Store

Split-content section.

Supports:

- image;
- eyebrow;
- heading;
- body;
- primary CTA;
- optional secondary CTA.

Purpose:

Differentiate Buttercup from large marketplace retailers by emphasizing local store identity and service.

---

## F-HOME-011 — Newsletter

Required:

- heading;
- supporting text;
- email input;
- submit action.

Existing Shopify newsletter/customer behavior should be preserved.

# §11. Collection Page Requirements

## F-COL-001 — Collection Header

Display:

- breadcrumb where applicable;
- collection title;
- optional collection description.

Collection content must come from Shopify collection data.

---

## F-COL-002 — Product Toolbar

Expose:

- product count;
- sort control;
- filter control.

Sort options must use Shopify-supported or existing theme sorting behavior.

---

## F-COL-003 — Filters

Potential filters:

- Availability
- Price
- Product Type
- Brand / Vendor
- Color

Actual filter availability depends on Shopify store configuration and existing Search & Discovery setup.

Do not generate unsupported filters as production behavior.

---

## F-COL-004 — Product Grid

Responsive target:

| View | Columns |
|---|---:|
| Large Desktop | 4 |
| Desktop | 4 |
| Tablet | 2–3 |
| Mobile | 2 |

Product grid must reuse Product Card.

---

## F-COL-005 — Mobile Filter

Mobile filtering should use a drawer, sheet, or equivalent compact interaction.

Requirements:

- clear opening trigger;
- visible selected filters;
- clear/reset action;
- apply/close behavior;
- accessible controls.

# §12. Product Page Requirements

## F-PDP-001 — Product Media

Desktop:

Product media gallery positioned prominently beside product information.

Support existing Shopify product media types where available.

Do not assume image-only products if the current theme supports video or other media.

---

## F-PDP-002 — Product Information

Display:

1. Vendor / brand
2. Product title
3. Rating if supported
4. Price
5. Compare-at price where applicable
6. Product status / availability where appropriate

---

## F-PDP-003 — Variant Selection

Variant selectors must be generated from Shopify product options.

Possible presentation:

- color swatches;
- buttons;
- dropdowns.

Exact presentation depends on existing product data.

Do not hardcode variant values.

---

## F-PDP-004 — Add to Cart

Primary commerce action.

Requirements:

- visually dominant;
- reflects valid variant selection;
- preserves Shopify cart behavior;
- respects product availability.

Optional Buy Now / dynamic checkout button must remain consistent with existing theme/business decision.

---

## F-PDP-005 — Product Information Sections

Use collapsible content where appropriate.

Potential content:

- Description
- Features
- Specifications
- Shipping
- Returns

Do not invent product attributes that do not exist in Shopify data.

---

## F-PDP-006 — Recommendations

Support related/recommended product section where existing Shopify data or theme capability permits it.

Reuse Product Card.

# §13. Responsive Requirements

## §13.1 Design Frames

Design reference widths:

- Desktop: 1440px
- Tablet: 768px
- Mobile: 390px

These are Figma design targets, not fixed implementation breakpoints.

Actual CSS breakpoints should follow the existing theme architecture unless redesign requirements justify adjustment.

## §13.2 Mobile Principles

- Touch targets must remain comfortably selectable.
- No horizontal page overflow.
- Product image ratios must remain stable.
- Header controls must remain accessible.
- Critical purchase controls should not require precision tapping.
- Body text must remain readable.
- Product cards must preserve pricing visibility.
- Primary navigation must collapse into mobile navigation.

# §14. Shopify Theme Implementation Requirements

## TECH-001 — Existing Theme

The preferred implementation approach is to customize the existing Shopify theme rather than rebuild the storefront from scratch.

Before development:

1. Identify active production theme.
2. Duplicate the production theme.
3. Use the duplicate as the development theme.
4. Confirm existing custom code.
5. Identify existing Shopify apps that modify storefront UI.

---

## TECH-002 — Theme Architecture

Implementation should follow standard Shopify theme organization.

Expected structure may include:

```text
assets/
config/
layout/
locales/
sections/
snippets/
templates/
```

Actual structure depends on the existing theme.

---

## TECH-003 — Reusable Sections

Major Home components should be implemented as reusable Shopify sections where appropriate.

Examples:

```text
hero-banner.liquid
category-grid.liquid
featured-collection.liquid
promo-grid.liquid
brand-list.liquid
value-propositions.liquid
store-feature.liquid
newsletter.liquid
```

Naming may be adjusted to the existing theme's conventions.

---

## TECH-004 — Reusable Snippets

Reusable presentation components should use snippets where beneficial.

Potential snippets:

```text
card-product.liquid
price.liquid
badge.liquid
icon.liquid
breadcrumbs.liquid
```

Existing theme snippets should be extended where safe rather than duplicated unnecessarily.

---

## TECH-005 — Merchant Configuration

Content expected to change over time should be merchant-editable.

Prefer:

- section settings;
- section blocks;
- Shopify navigation;
- collection picker;
- product picker;
- image picker;
- URL settings;
- metafields;
- dynamic sources.

Avoid hardcoded marketing copy unless explicitly approved.

---

## TECH-006 — Theme Editor Compatibility

Custom sections must remain manageable in Shopify Theme Editor.

Section schemas should:

- use understandable labels;
- group related settings logically;
- avoid unnecessary configuration;
- provide sensible defaults where possible.

---

## TECH-007 — CSS

Prefer existing theme CSS architecture.

Do not introduce a completely separate styling framework solely for the redesign unless required.

Avoid unnecessary:

- inline styles;
- `!important`;
- duplicated CSS rules;
- page-specific hacks.

Use reusable classes and design tokens where the existing theme permits.

---

## TECH-008 — JavaScript

Use JavaScript only when necessary for interaction.

Potential uses:

- navigation drawer;
- product carousel;
- accordion;
- variant interaction;
- filter drawer.

Existing theme JavaScript behavior should be reused before adding duplicate implementations.

---

## TECH-009 — Development Workflow

Preferred workflow:

```text
Production Theme
      ↓
Duplicate Theme
      ↓
Shopify CLI / Theme Development Environment
      ↓
Local Theme Source
      ↓
Liquid / CSS / JavaScript Changes
      ↓
Development Theme Preview
      ↓
Responsive QA
      ↓
Client Review
      ↓
Publish
```

Production theme must not be used as the primary development workspace.

# §15. Design System

## §15.1 Visual Direction

Keywords:

- modern;
- clean;
- premium;
- warm;
- trustworthy;
- family-friendly;
- product-first.

Avoid:

- overly childish visual language;
- excessive pastel usage;
- excessive gradients;
- excessive decorative illustration;
- excessive shadow;
- excessive rounded surfaces;
- inconsistent section styling.

## §15.2 Color

Existing Buttercup brand color should remain the starting point.

Exact design tokens are `TBD` pending visual audit.

Expected roles:

```text
color-brand-primary
color-brand-secondary
color-background
color-surface
color-text-primary
color-text-secondary
color-border
color-sale
color-success
color-error
```

## §15.3 Typography

Use no more than two primary font families.

Required hierarchy:

- Display
- H1
- H2
- H3
- Body Large
- Body
- Caption
- Product Price
- UI Label

Typography must prioritize readability over decorative styling.

## §15.4 Spacing

Recommended design scale:

```text
4
8
12
16
24
32
48
64
80
```

Use consistently across components.

## §15.5 Radius

Recommended base scale:

```text
8px
12px
16px
```

Avoid making every container heavily rounded.

## §15.6 Component Inventory

Design components should include:

- Button
- Icon Button
- Product Card
- Category Card
- Brand Card
- Promotional Card
- Badge
- Price
- Search Input
- Navigation Item
- Section Header
- Accordion
- Filter Item
- Swatch / Variant Option
- Quantity Control
- Newsletter Input

# §16. Acceptance Criteria

## Home

### AC-HOME-001
Given the customer opens the Home page, when the page loads, then one primary promotional message is visually identifiable above secondary merchandising content.

### AC-HOME-002
Given product category cards are displayed, when the customer selects a category, then the customer is routed to the configured Shopify destination.

### AC-HOME-003
Given a featured product section uses a collection, when the merchant changes the selected collection in Theme Editor, then the displayed products update without source-code modification.

### AC-HOME-004
Given a product card displays a discounted item, then current price and compare-at price are visually distinguishable.

### AC-HOME-005
Given the storefront is opened on mobile, then all Home sections remain usable without horizontal page overflow.

## Collection

### AC-COL-001
Given a collection contains products, when its page loads, then products render using the approved Product Card system.

### AC-COL-002
Given filtering is enabled in Shopify, when the customer applies a supported filter, then the product results update according to existing Shopify filtering behavior.

### AC-COL-003
Given the customer opens collection filters on mobile, then filtering controls are accessible without permanently reducing product-grid width.

## Product

### AC-PDP-001
Given a product contains multiple variants, when a customer changes an option, then the selected product state remains synchronized with Shopify variant logic.

### AC-PDP-002
Given a valid available variant is selected, when the customer selects Add to Cart, then the correct merchandise item is added using existing Shopify cart behavior.

### AC-PDP-003
Given a product is unavailable, the purchase UI must not incorrectly represent the item as purchasable.

# §17. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-001 | Responsiveness | Primary storefront pages must support desktop, tablet, and mobile layouts. |
| NFR-002 | Maintainability | Repeated storefront patterns should use reusable sections/snippets/components. |
| NFR-003 | Merchant Experience | Marketing content should be editable through Theme Editor where practical. |
| NFR-004 | Accessibility | Color must not be the only indicator of selection, error, or status. |
| NFR-005 | Accessibility | Interactive controls require visible focus and sufficient touch/click targets. |
| NFR-006 | Performance | Redesign must avoid unnecessary large JavaScript dependencies. |
| NFR-007 | Performance | Responsive Shopify image rendering should be used instead of unnecessarily oversized static images. |
| NFR-008 | SEO | Product and collection semantic content must remain crawlable. |
| NFR-009 | SEO | Existing canonical product and collection URLs must not be altered solely by visual redesign. |
| NFR-010 | Compatibility | Existing storefront apps must be reviewed before modifying shared theme containers. |
| NFR-011 | Maintainability | Merchant content must not be duplicated across Liquid files when it can use Shopify configuration. |
| NFR-012 | Reliability | Production theme must remain untouched until the development theme has been validated. |

# §18. Assumptions

- **A-001:** Buttercup Baby Store continues to use Shopify as its ecommerce platform.
- **A-002:** Existing catalog data does not require migration.
- **A-003:** Existing checkout behavior remains unchanged.
- **A-004:** Existing products and collections remain available during the redesign.
- **A-005:** Store owner provides access to the Shopify theme required for implementation.
- **A-006:** Redesign work can be developed in an unpublished duplicate theme.
- **A-007:** Albee Baby is provided as design inspiration rather than a requirement for identical behavior.
- **A-008:** Client's primary requirement is visual and UX modernization rather than creation of new ecommerce business features.

# §19. Risks

| ID | Risk | Mitigation |
|---|---|---|
| R-001 | Existing theme contains undocumented custom code. | Audit theme before implementation. |
| R-002 | Existing Shopify apps inject storefront markup or scripts. | Inventory app-dependent storefront components before replacing sections. |
| R-003 | Albee Baby reference causes expectation of a complete feature clone. | Explicitly separate design inspiration from functional scope. |
| R-004 | Scope expands from visual refresh into custom ecommerce development. | Treat new functionality as separate scope. |
| R-005 | Desktop design does not translate cleanly to mobile. | Produce mobile layouts as part of design, not after implementation. |
| R-006 | Hardcoded sections make future merchant updates dependent on developers. | Use section schema and dynamic Shopify content. |
| R-007 | Existing theme architecture conflicts with proposed component structure. | Adapt implementation to existing theme patterns instead of forcing a new architecture. |
| R-008 | Product cards display information unavailable from existing store data. | Validate required fields before finalizing production component states. |

# §20. Open Questions

## Product / Business

- **OQ-001 [P1]:** Which existing Shopify theme is currently active?
- **OQ-002 [P1]:** Is the current theme a Shopify free theme, commercial theme, or custom theme?
- **OQ-003 [P1]:** Which Shopify apps currently modify the storefront?
- **OQ-004 [P1]:** Which existing features must remain visually unchanged?
- **OQ-005 [P1]:** Does the client expect only visual refresh or any new functionality?

## Home

- **OQ-006 [P2]:** What is the priority order of Home merchandising sections?
- **OQ-007 [P2]:** Which collections should power Best Sellers, New Arrivals, Strollers, and Car Seats?
- **OQ-008 [P2]:** Which brands should be prioritized in Shop by Brand?
- **OQ-009 [P2]:** Will the client provide new promotional imagery?

## Navigation

- **OQ-010 [P2]:** Should the existing navigation hierarchy be preserved or simplified?
- **OQ-011 [P2]:** Is a mega-menu required on desktop?

## Product / Collection

- **OQ-012 [P2]:** Which product filters are currently configured in Shopify?
- **OQ-013 [P2]:** Which review application is currently used?
- **OQ-014 [P2]:** Are color swatches already represented through Shopify product options or metafields?
- **OQ-015 [P2]:** Is Quick Add currently used or required?

## Visual Design

- **OQ-016 [P2]:** Which existing Buttercup colors must be preserved?
- **OQ-017 [P2]:** Which existing typography is considered part of the brand identity?
- **OQ-018 [P2]:** Does the client want a more premium/editorial direction or a more promotional retail direction?

# §21. Figma Generation Instructions

For AI-generated design output:

## Priority 1

Generate:

**Desktop Home — 1440px**

Use Home requirements in §10 and Design System in §15.

The Home design establishes the visual language for the remaining storefront.

## Priority 2

Generate:

**Mobile Home — 390px**

Do not simply scale the desktop composition.

Adapt:

- navigation;
- hero;
- product grids;
- category cards;
- merchandising sections;
- promotional cards.

## Priority 3

Generate:

**Desktop Collection Page**

Follow §11.

## Priority 4

Generate:

**Desktop Product Detail Page**

Follow §12.

## Priority 5

Generate mobile versions of:

- Collection;
- Product Detail;
- Navigation Drawer.

## Figma Component Requirements

Use:

- Auto Layout;
- reusable components;
- component variants;
- consistent spacing;
- named layers;
- responsive constraints.

Do not generate production code as the design source of truth.

The Figma design is the approved visual specification.

The final implementation target is:

**Shopify Theme using Liquid + HTML + CSS + JavaScript + JSON templates.**

# Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-10-15 | Initial PRD for Buttercup Baby Store storefront redesign. |
