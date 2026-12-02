# CI validation and preview readiness

Checked: 2026-12-02
Branch: `cloudflare-rebuild-2026-12-02`

## Successful staging schema bootstrap

Workflow run [46851955396](https://github.com/serzhberdnyk/double-bottle-co/actions/runs/46851955396) completed successfully.

- The v144 schema baseline checksum was verified before unpacking.
- A staging-only Wrangler configuration targeted database `double-bottle-staging` with ID `413cee78-2b36-4c9d-a39d-009c22ef5ba8`.
- The preflight found 0 application tables before bootstrap.
- The resulting staging schema has 33 application tables and 101 triggers.
- `PRAGMA foreign_key_check` returned no violations.
- Checked catalog data tables were empty after schema bootstrap.
- `d1_migrations` records `0000_v144_full_schema.sql`.

The verification artifact is `double-bottle-staging-v144-schema-verification`.

## Latest build and read-only D1 audit

Workflow run [46859406230](https://github.com/serzhberdnyk/double-bottle-co/actions/runs/46859406230) completed successfully.

- Dependency installation and the Cloudflare Worker build succeeded.
- The generated Worker name is `double-bottle` and the client assets directory is present.
- The generated Worker config still includes the all-zero D1 placeholder. It is not deployable as-is.
- The staging read-only audit successfully read the staging schema and confirmed zero rows in the checked catalog tables.
- The production D1 audit found only `_cf_KV`; catalog table queries returned “no such table”. This is not the active Sites/catalog source database.
- The workflow did not deploy a Worker or write application data.

The uploaded audit/build artifact is `double-bottle-cloudflare-build-and-d1-audit`.

## Remaining blockers

- The exact Sites144 application source archive is recorded in the project version register but is missing from the currently accessible Library folder and mounted files.
- The live Sites/catalog backup manifest is paginated and currently reports incomplete. Every segment and hashed part must be fetched and verified before any import.
- The current public source is sanitized Sites108; the connected private source is a sanitized Sites24 snapshot. Neither can be deployed as the current Sites144 application.
- The current Worker config still has a placeholder D1 ID and is not wired to the staging D1 binding.
- The full catalog data has not yet been imported; staging currently contains only its schema.

## Safety

- Only the separate staging D1 schema was created.
- No production database, current site content, admin state, DNS or nameservers were changed.
- No Worker deployment or production cutover was performed.
