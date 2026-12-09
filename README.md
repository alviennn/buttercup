# Buttercup Atelier — Shopify theme

An Online Store 2.0 theme implementation of the storefront refresh described in `docs/prd.md`.

The current visual direction is implemented from the approved Figma Make reference in `figma-reference/`: DM Serif Display and DM Sans typography, plum/butter/cream palette, editorial commerce layouts, and responsive Home and PDP treatments. Shopify remains the source of truth for catalog and commerce data.

## Included

- Merchant-editable announcement, navigation, logo, and footer
- Modular Home sections for hero, categories, featured collections, promotions, brands, benefits, local store, and newsletter
- Reusable product card with responsive images, compare-at pricing, sale/sold-out states, and optional second-image hover
- Collection filtering and sorting based on Shopify Search & Discovery data
- Product gallery, live variant/price state, quantity, native Shopify product form, and recommendations
- Responsive desktop, tablet, and mobile layouts

## Development

1. Create an unpublished duplicate of the production theme.
2. Run `shopify theme dev --store your-store.myshopify.com` from this directory.
3. In the Header section, assign separate **Utility / explore** and **Primary shopping** Shopify menus. Their Link List hierarchy drives desktop dropdowns and mobile accordions.
4. Connect existing product metafields or product content to the Tech Specs, Functions & Features, Care Instructions, and Compatible With rows.
5. Add the store's existing review provider to the Main product section as an app block.
6. Assign collections, add campaign/category images, and verify all app-injected storefront components.
7. Run `shopify theme check`, responsive QA, variant/media switching, quantity-rule, and add-to-cart regression testing before publishing.

The theme intentionally uses Shopify products, variants, inventory, routes, filters, forms, and recommendations rather than static commerce data.
