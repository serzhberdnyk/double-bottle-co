# CI validation and preview readiness

Checked: 2026-12-02
Branch: `cloudflare-rebuild-2026-12-02`

## Verified

- GitHub Actions build run: https://github.com/serzhberdnyk/double-bottle-co/actions/runs/46833695323
- Dependency installation succeeded.
- Cloudflare Worker build succeeded.
- Post-build verification succeeded.
- Generated Worker name is `double-bottle`.
- Client assets directory is present in the build output.
- Build artifact was uploaded by GitHub Actions.

## Deployment blockers

- Generated Wrangler config still contains the all-zero placeholder D1 database ID. Do not deploy until a separate preview D1 database has been provisioned and its real ID is configured.
- The available source base is sanitized Sites108, not the current registered Sites144 source. The project version register records the Sites144 archive at `/Double Bottle Co’/Актуальное/Double-Bottle-source-v144-e72faa21-2026-11-03.zip`, but that archive was not available to the current build workflow.
- The live schema has 33 tables while the available older source declares 29. Do not attach the live production database or treat the old migrations as a verified production schema.

## Safety

- This workflow only builds and validates the isolated migration branch.
- No Cloudflare Worker, D1 database, R2 bucket, or Pages project was created.
- No production database or DNS was changed.
- No deployment was performed.
