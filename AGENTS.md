<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the public storefront at `/` and load active products from the database through a shared server-only catalog helper, falling back to `src/data/local-catalog.ts` when it is unavailable; this keeps admin edits visible without taking the storefront offline.
- Send guest orders through a validated TanStack server function to both the configured Google Sheets webhook and the legacy order table when available; accepting either successful write preserves checkout during a database outage.
- Define all boutique styling and role colors in `src/styles.css` and use couture Button variants; this preserves a consistent fashion identity across every screen.

- Trust information must reflect actual payment methods and supplied customer feedback; this prevents misleading commerce claims.
- Keep illustrative reviews and proposed return terms in a separate demonstration dataset with explicit visible disclaimers; this prevents seed content from being mistaken for verified commercial claims.
- Keep generated jewelry inspirations in a separate non-orderable presentation component when the product catalog is empty; this previews the brand without inventing saleable stock or prices.

- Public pages except product detail share `SiteShell` (src/components/boutique/site-shell.tsx) for header, footer and cart; each section remains its own route so pages stay distinct and SEO-indexable.
- Homepage orderable products come from the local catalog's featured ordering (max 8); the shared set-range predicate limits visible catalog items to sets, while editorial photos and collection presentations remain separate from saleable stock. Never display unverified reviews as customer feedback.
- Admin-uploaded site images reuse the private `product-images` bucket with long-lived signed URLs because public buckets are blocked in this workspace.
- Product images are an ordered gallery: index 0 is the cover and index 1 is the card hover image; this keeps admin ordering, cards and product pages consistent without duplicate fields.
- Route all product additions through the shared cart store and mount its confirmation within CartDialog; this keeps catalog and standalone detail-page cart behavior consistent.
- Product detail URLs remain standalone headerless and footerless pages with a centered two-column presentation, scrollable desktop details and the shared CartDialog mounted directly; this preserves deep links and commerce behavior while matching the reference sheet.
- The featured homepage selection uses Embla with touch gestures and accessible controls; this preserves admin ordering while avoiding custom carousel physics.
- Public routes must call the shared server-only catalog loader rather than query the database from loaders; this keeps server access isolated and gives the storefront one consistent fallback path.
- Store category editorials and the logo-based social preview under public images; this keeps database image paths admin-managed and sharing assets accessible on every deployment without Lovable-only CDN URLs.
- Product photos live in `public/images/sets/` and catalog data references `/images/sets/...`; Lovable CDN URLs return 401 from external hosts like Vercel and Meta.
- Keep the photographed-set import definition separate from runtime reads; the database owns live catalog values, the local catalog is the fallback, and imported rows are never reseeded on page loads.
- Generate `/feeds/meta-catalog.xml` from the same database-first catalog as the storefront, with the local fallback; this keeps Meta IDs, prices, availability and cover images aligned without duplicate storage.
- Color variants are separate `products` rows sharing `variant_group`; catalog grids show one card per color (siblings linked by swatches), product pages switch coloris between sibling URLs, and the Meta feed emits `item_group_id`; this keeps per-color SKUs, photos, cart lines and stock distinct.
