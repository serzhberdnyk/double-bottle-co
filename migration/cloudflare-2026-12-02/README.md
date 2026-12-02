# Double Bottle Cloudflare rebuild staging

Captured: 2026-12-02
Branch: `cloudflare-rebuild-2026-12-02`
Origin: https://doublebottle.co
Active catalog release: `rel_edit_2d61f89e3080c4116cdeed73`
Catalog generation: 138
Catalog change version: 19912

## Current state

- A separate Cloudflare D1 database named `double-bottle-staging` exists: `413cee78-2b36-4c9d-a39d-009c22ef5ba8`.
- The staging schema bootstrap completed successfully in GitHub Actions run [46851955396](https://github.com/serzhberdnyk/double-bottle-co/actions/runs/46851955396).
- The staging database has 33 application tables and 101 triggers. Its foreign-key check is clean.
- The baseline migration recorded in `d1_migrations` is `0000_v144_full_schema.sql`.
- Key catalog tables in staging are still empty. No live catalog rows or uploaded media have been imported.
- A separate read-only audit completed successfully in [run 46859406230](https://github.com/serzhberdnyk/double-bottle-co/actions/runs/46859406230). It built the Worker and queried the two D1 databases without writing data or deploying a Worker.
- The Cloudflare database named `double-bottle-db` contains only the platform table `_cf_KV`; it does not contain the live Double Bottle catalog. The current source catalog is exposed through the connected Sites/catalog service, not this Cloudflare D1 database.

## Verified current catalog source

The live catalog connector reports:
- 33 application tables and 96 change-monitoring triggers
- generation 138 and change version 19912
- 53 uploaded media rows
- 27,326 public rate rows
- 6,742 published release-product rows
- 10,060 release-variant rows

The public read-only API capture in `public-catalog-v138.json` contains 12 product DTOs. It is useful as a public-content snapshot, but it is not a complete database backup.

The current full backup manifest is paginated and reports `complete: false` until every table segment and every hashed part has been retrieved and verified against the same change version. It must not be treated as a finished backup or imported partially.

## Application source status

The registered Sites v144 source archive is `Double-Bottle-source-v144-e72faa21-2026-11-03.zip`, recorded in the project version register, but it is not present in the currently accessible Library folder or mounted files.

The public GitHub source is a sanitized Sites108 snapshot. The connected private repository is an older sanitized Sites24 snapshot. Neither is a verified copy of the live Sites144 application source. The v144 schema baseline used for the empty staging database is not a substitute for the full v144 application source archive.

Do not deploy either older application snapshot as the current live site.

## Safe cutover boundary

- Keep `doublebottle.co` on its current origin.
- Do not point the current application at the empty Cloudflare D1 database.
- Do not deploy the stale sanitized application snapshot as v144.
- Complete the full source backup, verify the staging column/constraint mapping, import and reconcile data, and test the preview before planning DNS changes.
- Dynadot registration, DNS and nameservers remain untouched. Any final domain cutover requires separate approval.
