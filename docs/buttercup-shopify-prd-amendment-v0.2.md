# PRD Amendment — Navigation & Product Detail Additions
version: "0.2-delta"
status: draft
date: 2026-10-15
applies_to: "prd.md"

> This file contains only additions and changes requested after the base PRD.
> All requirements not mentioned here remain unchanged from the base PRD.

---

# CHANGE-001 — Utility / Top Navigation

Add the following current storefront utility navigation items:

1. Home
2. Catalog
3. Blog
4. About us
5. Brand List
6. Rewards
7. Baby Registry
8. UPPAbaby Select Your Style

## Requirements

- Preserve all confirmed destinations.
- Visual treatment, spacing, grouping, and responsive behavior may be redesigned.
- Do not remove existing destinations without explicit client approval.
- `UPPAbaby Select Your Style` should remain clearly discoverable as a dedicated branded destination.
- `Rewards` and `Baby Registry` should remain accessible without competing with primary shopping categories.
- `Catalog` may remain as a general browse destination.

---

# CHANGE-002 — Primary Shopping Navigation

Use the following top-level shopping categories:

1. Car Seats
2. Strollers
3. Gear
4. Sale
5. Feeding
6. Bath & Potty
7. Toys
8. Clothing
9. Shoes

## Implementation Rule

- Shopify Navigation / Link Lists should be the source of truth.
- Do not permanently hardcode menu hierarchy inside Liquid.
- Exact parent-child relationships must be verified against Shopify Admin once access is available.
- Items marked `TBD` are not confirmed business taxonomy.

---

# CHANGE-003 — Dropdown / Mega-Menu Content

## Car Seats

Confirmed / discoverable collections:

- Shop All Car Seats
- Infant Car Seats
- Convertible Car Seats
- Booster Seats
- Car Seat Accessories

### Design Notes

- `Shop All Car Seats` should appear first or as a clear CTA.
- Child collections should remain directly selectable.

---

## Strollers

Confirmed / discoverable collections:

- Shop All Strollers
- Full-Size Strollers
- Double Strollers
- Jogging Strollers
- Travel / Compact Strollers
- Stroller Wagon
- Stroller Accessories

### Design Notes

- Separate stroller type and stroller accessory destinations where possible.
- Exact Shopify menu labels must be verified before implementation.

---

## Gear

Discoverable collections relevant to Gear:

- Shop All Gear
- Baby Carriers & Slings
- Swings & Bouncers
- Diaper Bags
- High Chairs

Additional Gear links:
- TBD after Shopify Navigation audit.

---

## Sale

- Sale remains a direct collection / promotional destination.
- No child menu is required unless already defined in Shopify Navigation.
- Do not invent additional sale subcategories.

---

## Feeding

Confirmed / discoverable collections:

- Shop All Feeding
- Bottle Feeding
- High Chairs

Potential subcategories:

- Cups / Sippy Cups — TBD
- Plates / Bowls / Utensils — TBD
- Bibs — TBD
- Feeding Accessories — TBD

Only render additional child links when confirmed by Shopify Navigation or approved by the client.

---

## Bath & Potty

Confirmed top-level destination:

- Bath & Potty

Potential child collections:

- Bath — TBD
- Potty — TBD
- Body Care — TBD

Do not treat these as confirmed production navigation until Shopify Admin verification.

---

## Toys

Confirmed top-level destination:

- Toys

Discoverable child collection:

- Teethers & Accessories

Potential child collections:

- Books — TBD
- Rattles — TBD
- Activity Toys — TBD
- Bath Toys — TBD

Only confirmed Shopify navigation links may be implemented.

---

## Clothing

Confirmed top-level destination:

- Clothing

Potential child taxonomy:

- Baby Clothing — TBD
- Boys — TBD
- Girls — TBD
- Accessories — TBD

Exact dropdown hierarchy must be verified from Shopify Navigation.

---

## Shoes

Confirmed top-level destination:

- Shoes

Discoverable child collection:

- Girl Shoes

Potential child taxonomy:

- Boy Shoes — TBD
- Baby Shoes — TBD
- Moccasins — TBD

Exact dropdown hierarchy must be validated after Shopify access is granted.

---

# CHANGE-004 — Desktop Navigation Structure

Recommended structure:

```text
UTILITY NAV
Home | Catalog | Blog | About us | Brand List | Rewards | Baby Registry | UPPAbaby Select Your Style

PRIMARY SHOP NAV
Car Seats | Strollers | Gear | Sale | Feeding | Bath & Potty | Toys | Clothing | Shoes
```

## Requirements

- Utility navigation and shopping navigation should be visually distinguishable.
- Shopping categories receive stronger ecommerce emphasis.
- Dropdowns should open from the shopping navigation.
- Sale may use a subtle accent treatment.
- All links must support clear hover, active, and keyboard-focus states.

---

# CHANGE-005 — Mobile Navigation

Recommended hierarchy:

```text
SHOP
Car Seats >
Strollers >
Gear >
Sale
Feeding >
Bath & Potty >
Toys >
Clothing >
Shoes >

EXPLORE
Home
Catalog
Blog
About us
Brand List
Rewards
Baby Registry
UPPAbaby Select Your Style

ACCOUNT
Customer Account
Cart
```

## Requirements

- Categories with child links use drill-down or accordion behavior.
- Do not expand the full nested menu by default.
- Provide a clear back action for drill-down navigation.
- Preserve adequate mobile touch targets.

---

# CHANGE-006 — Product Detail Page Reference

Use the current product page below as the functional content reference:

`/collections/car-seats/products/copy-of-cybex-aton-2-black-beauty`

Reference product:

**Cybex Aton G Swivel SensorSafe Infant Car Seat - Moon Black**

Observed PDP content to preserve:

- Product media / gallery
- Product title
- Price
- Product option / variant controls
- Quantity selector
- Add to Cart
- Product Details
- Tech Specs
- Functions
- Care Instructions
- Compatible with
- Reviews
- You May Also Like
- Back to Car Seats

The redesign may change presentation and hierarchy but should preserve the current information and commerce behavior.

---

# CHANGE-007 — PDP Layout

## Desktop

Recommended hierarchy:

```text
Breadcrumb

---------------------------------------------------------
PRODUCT MEDIA                  PRODUCT PURCHASE PANEL
Large media                    Brand
Thumbnail gallery              Product title
                               Rating
                               Price
                               Variant / options
                               Quantity
                               Add to Cart
---------------------------------------------------------

Product Details
Tech Specs
Functions / Features
Care Instructions
Compatible With

Reviews

You May Also Like

Back to Collection
```

## Mobile

Recommended hierarchy:

```text
Breadcrumb
Product Media
Brand
Product Title
Rating
Price
Variant / Options
Quantity
Add to Cart

Product Details      >
Tech Specs           >
Functions            >
Care Instructions    >
Compatible With      >

Reviews
You May Also Like
Back to Collection
```

Long product information groups should use accordions on mobile.

---

# CHANGE-008 — Product Media

## Requirements

- Main product media should be visually dominant.
- Support multiple product images.
- Support thumbnail or secondary-media navigation on desktop.
- Preserve media aspect ratio.
- Use Shopify product media rather than hardcoded images.
- Preserve any non-image media already supported by the active theme.

---

# CHANGE-009 — Product Information

Required elements:

1. Vendor / Brand when available
2. Product Title
3. Rating / review summary when supported
4. Current Price
5. Compare-at Price when applicable
6. Availability state when appropriate

Production values must come from Shopify product / variant data.

---

# CHANGE-010 — Variant Selection

Variant controls must use Shopify product options.

Possible UI:

- Color swatches
- Image swatches
- Option buttons
- Dropdown

## Requirements

- Never hardcode product variants.
- Selected options must resolve to the correct Shopify variant.
- Availability must update according to selected variant.
- Variant-specific media and price should update when supported by existing product data.

---

# CHANGE-011 — Quantity & Add to Cart

Quantity control:

```text
[-] 1 [+]
```

## Requirements

- Prevent invalid quantity values.
- Respect Shopify quantity rules.
- Keep controls accessible on touch devices.

Add to Cart:

- Must be the primary CTA.
- Must add the selected valid variant to Shopify cart.
- Must respect availability.
- Sold-out / disabled states must be visually clear.
- Preserve existing cart behavior after add-to-cart.

---

# CHANGE-012 — Product Details

The redesign must preserve the current product content structure.

Supported information may include:

- Overview
- Feature descriptions
- Technical information
- Lists
- Compatibility information
- Care instructions

Do not rewrite or truncate existing product content solely to fit the visual layout.

---

# CHANGE-013 — Tech Specs

The reference product includes structured technical information such as:

- Age Range
- Child Height
- Child Weight
- Product Group

Recommended UI:

```text
TECH SPECS
Age Range       ...
Child Height    ...
Child Weight    ...
Product Group   ...
```

## Requirements

- Use structured rows, cards, or accordion content.
- Actual values must come from current product content or Shopify metafields when available.
- Do not introduce new metafields without confirming the existing data model.

---

# CHANGE-014 — Functions / Features

The PDP must support long product feature lists.

Recommended presentation:

- Bullet list
- Structured text list
- Accordion on mobile

Avoid generating arbitrary icons for product safety claims.

---

# CHANGE-015 — Care Instructions

Provide a dedicated Care Instructions section.

Possible UI:

- Accordion
- Collapsible row
- Structured product information block

Source data should come from existing product content or metafields where available.

---

# CHANGE-016 — Compatibility

Preserve the existing `Compatible with` content.

The layout should support items such as:

- Bases
- Accessories
- Rain covers
- Insect nets
- Sun shades
- Compatible stroller systems

Preferred presentation:

- Bullet list; or
- linked product cards if existing Shopify references already support them.

Do not introduce new product-reference logic without confirming the store data structure.

---

# CHANGE-017 — Reviews

Preserve the current Reviews area.

## Requirements

- Keep the existing review provider / Shopify app integration.
- Do not replace app-generated review markup before the review app is identified.
- Reserve layout space for:
  - rating summary;
  - review count;
  - review list / widget;
  - write-a-review action when supported.

---

# CHANGE-018 — You May Also Like

Preserve a product recommendation section.

## Requirements

- Reuse the global Product Card.
- Prefer Shopify product recommendations, existing theme logic, or merchant-selected collection.
- Do not hardcode recommendation products.

Recommended display:

- Desktop: 4 product cards
- Mobile: horizontal carousel or 2-column product grid

---

# CHANGE-019 — Back to Collection

Preserve the current contextual return link such as:

`Back to Car Seats`

The destination should remain dynamic / collection-aware where practical.

---

# CHANGE-020 — Shopify PDP Data Mapping

| UI Element | Preferred Shopify Source |
|---|---|
| Product Title | `product.title` |
| Vendor | `product.vendor` |
| Price | selected variant / `product.price` |
| Compare-at Price | `variant.compare_at_price` |
| Media | `product.media` |
| Options | `product.options_with_values` |
| Variants | `product.variants` |
| Availability | selected variant availability |
| Quantity | product form quantity input |
| Description | `product.description` |
| Reviews | Existing review app / integration |
| Recommendations | Shopify product recommendations / existing theme logic |
| Structured Specs | Existing metafields if present; otherwise current product content |

---

# CHANGE-021 — Product Form Principle

The redesigned purchase panel must remain a valid Shopify product form.

Conceptual structure:

```liquid
{% form 'product', product %}
  <!-- variant selector -->
  <!-- quantity -->
  <!-- add-to-cart -->
{% endform %}
```

Exact implementation must follow the active theme's existing product-form architecture.

Do not replace existing variant-selection JavaScript until its dependencies are understood.

---

# CHANGE-022 — Color Palette

Use the following color palette as the primary visual direction for the Buttercup Baby Store redesign.

## Core Palette

| Token | Hex | Role |
|---|---|---|
| Warm Accent | `#D9BF77` | Promotional accent, subtle highlights, selected decorative elements, badges, and warm supporting surfaces |
| Soft Aqua | `#A8DADC` | Secondary accent, supporting UI surfaces, category highlights, soft promotional backgrounds |
| Soft Mint | `#F1FAEE` | Primary soft background, light section background, low-emphasis surfaces |
| Muted Blue | `#457B9D` | Secondary action, supporting CTA, links, selected UI states |
| Deep Navy | `#1D3557` | Primary text, primary button, navigation emphasis, strong contrast elements |

## Visual Direction

The interface should feel:

- warm;
- calm;
- premium;
- family-friendly;
- trustworthy;
- clean;
- modern.

The palette should balance warm and cool tones without making the interface feel overly playful or childish.

## Color Usage Rules

### Deep Navy — `#1D3557`

Primary usage:

- primary button;
- main navigation text;
- page headings;
- high-emphasis text;
- footer background;
- important icons.

This should be the strongest brand anchor.

### Muted Blue — `#457B9D`

Secondary usage:

- secondary CTA;
- links;
- hover states;
- selected navigation states;
- supporting icons;
- informational elements.

Do not use Muted Blue and Deep Navy with equal emphasis.

Deep Navy remains the primary action color.

### Soft Aqua — `#A8DADC`

Supporting usage:

- category card background;
- subtle section highlight;
- icon background;
- promotional supporting areas;
- inactive / secondary visual elements.

Avoid using Soft Aqua as body text or primary CTA background.

### Soft Mint — `#F1FAEE`

Primary soft surface.

Use for:

- alternate section background;
- promotional background;
- product information section;
- subtle page surface differentiation.

Do not replace the entire website background with Soft Mint.

White should remain the dominant ecommerce canvas.

### Warm Accent — `#D9BF77`

Use selectively for:

- sale / special promotion accent;
- small badges;
- decorative underline;
- promotional labels;
- editorial highlights;
- premium detail accents.

Avoid using this color for large primary CTA areas.

## Recommended Surface Balance

Target visual balance:

- 55–65% White / Neutral
- 15–20% Soft Mint
- 8–12% Deep Navy
- 5–10% Muted Blue
- 3–6% Soft Aqua
- 2–5% Warm Accent

This is a visual guideline, not a strict implementation ratio.

## Recommended Supporting Neutral Colors

Add neutral colors to prevent the interface from becoming too saturated.

| Token | Hex | Role |
|---|---|---|
| White | `#FFFFFF` | Main storefront background |
| Text Primary | `#1D3557` | Primary text |
| Text Secondary | `#667085` | Secondary text |
| Border | `#E5E7EB` | Divider, card border, input border |
| Surface | `#FFFFFF` | Card and product surfaces |
| Surface Soft | `#F8FAF9` | Neutral soft background |

## Button Usage

### Primary Button

Background:
`#1D3557`

Text:
`#FFFFFF`

Hover:
use a slightly lighter or darker navy derived from `#1D3557`.

### Secondary Button

Background:
transparent or `#FFFFFF`

Border:
`#457B9D`

Text:
`#457B9D`

### Promotional Button

Use Warm Accent only when the button belongs to a specific campaign.

Do not use Warm Accent as the default primary CTA.

## Product Card Usage

Product cards should remain mostly neutral.

Recommended:

- white background;
- navy text;
- soft gray borders;
- muted blue for subtle interaction;
- warm accent for promotional badges;
- soft aqua / soft mint only for supporting states.

Avoid giving every product card a colored background.

## Header & Navigation

Recommended:

- Header background: `#FFFFFF`
- Navigation text: `#1D3557`
- Hover state: `#457B9D`
- Sale item: `#D9BF77` or a derived warm tone
- Active underline / indicator: `#457B9D`

## Footer

Recommended:

- Background: `#1D3557`
- Primary text: `#FFFFFF`
- Secondary text: light neutral
- Link hover: `#A8DADC`
- Accent details: `#D9BF77`

## Accessibility

- Do not use color as the only status indicator.
- Ensure sufficient text contrast.
- Avoid using `#A8DADC`, `#F1FAEE`, or `#D9BF77` for small text on white backgrounds.
- Deep Navy should be preferred for readable text and high-priority actions.

