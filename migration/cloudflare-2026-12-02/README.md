# Double Bottle Cloudflare rebuild staging

Captured: 2026-12-02
Branch: `cloudflare-rebuild-2026-12-02`
Origin: https://doublebottle.co
Active public catalog: `rel_edit_2d61f89e3080c4116cdeed73`
Generation: 138
Published products in API: 12
Product detail DTOs captured: 12
Destinations: 8

## Verified sources

- Current public catalog API: `/api/catalog?limit=48`
- Current public product detail API: `/api/products/{slug}`
- Public routes inspected: RU, EN, catalogue pages 1–3, guide, destinations, about, Cheow Lan map, and representative product pages.
- The live admin page was inspected read-only. No admin changes were made.
- Public product DTOs are captured in `public-catalog-v138.json`. This contains catalogue data, current public prices, variant metadata, itinerary, inclusions, extras, conditions and destination data where exposed publicly.
- Public assets identified are listed in `asset-manifest.json`.

## Source-code status

The connected source repositories do not contain the latest registered Sites v144 source archive. The public source repository currently starts from the sanitized v0.8.4 / Sites108 public source, while the private repository contains an older Elysiam v24 snapshot. Neither is a verified match for the current live v144 site. The current v144 archive is recorded in the project version registry but is not available in the current library files.

Do not deploy either older snapshot as if it were v144. Use the public capture as the current content source and the older code only as a reference for the existing D1/Cloudflare architecture.

## Safety and cutover

- This branch is isolated from `main`; no production branch was changed.
- No Cloudflare resources have been created yet.
- No live database was written or changed.
- No DNS/nameserver/domain settings were changed.
- Keep `doublebottle.co` on the current origin until the Cloudflare preview passes visual, route, mobile, catalogue, language, form and database checks.
- Domain registration can remain at Dynadot. The final DNS move is a separate approved step.
