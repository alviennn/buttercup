# Figma reference PRD implementation

The current requirement source is `figma-reference/docs/PRD.md` v1.0.
Its visual and Home requirements supersede the earlier palette and additional
Home merchandising sections in the original PRD/amendment.

## Implemented

- Home order: Hero, Categories, Best Sellers, Promotions, Brands, Trust, Store, Newsletter.
- Ten local individual brand logos, with merchant image overrides; no sprite loaded.
- Reference Buttercup logo used locally; original artwork is not recolored.
- Mobile Shop drill-down with Back to Shop, scrim, close, Escape, and focus containment.
- Mobile search hidden; desktop search uses Shopify search.
- Favorites toggle with aria-pressed, stored on this browser only, not synced to customer accounts.
- New and Best seller badges use exact product tags `New` and `Best seller`;
  Sale and Sold out use Shopify commerce data.
- Add to Bag submits the selected variant/quantity through Shopify Ajax Cart API,
  updates cart count, reports errors, and retains the native product form.
- Product thumbnails and variant buttons expose pressed states.
- Store address and hours are merchant-editable footer settings.
- Header and footer use the exact Appendix A/B reference inventory by default.
  Both can be switched back to merchant-selected Shopify menus in section settings.
- Home photo slots prefer merchant-selected responsive Shopify images. When unset,
  they use local copies of the exact editorial photographs from the Figma prototype.
- Unconfigured Home Best Sellers displays four Figma sample cards/prices. These
  search the catalog instead of linking to nonexistent products or submitting a cart.
  Selecting a Shopify collection replaces these samples entirely.

## Merchant setup still required

- If replacing the reference navigation, assign utility/shopping menus and confirm
  all destination URLs.
- Select Best Sellers collection; upload approved hero/category/promotion/store photographs.
- Configure brand links, social accounts, policies, and store links.
- Confirm Vancouver address/hours and the shipping announcement before publishing.
- Connect existing product metafields and the existing review provider.

## Verification

Run `shopify.cmd theme check --path .` and `node tests/theme-interactions.cjs`.
The latter checks quantity boundaries, locale-aware cart endpoints, successful
cart count updates, and rejected cart requests with mocked responses.
The authenticated Shopify Home preview was checked at desktop and mobile sizes.
Reference photo fallbacks and brand assets load; mobile page overflow is resolved.
Navigation, footer store information, and real product merchandising still depend
on merchant configuration; this does not establish complete pixel parity or PDP verification.
