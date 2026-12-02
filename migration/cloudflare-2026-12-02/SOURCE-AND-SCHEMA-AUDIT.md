# Source and schema compatibility audit

Checked: 2026-12-02
Migration branch: `cloudflare-rebuild-2026-12-02`

## Available application source

The public GitHub repository is based on sanitized Double Bottle v0.8.4 / Sites108. The private repository `serzhberdnyk/double-bottle` contains an older sanitized Sites24 snapshot. Neither is a verified match for the currently registered live Sites144 application source.

The current v144 source archive is recorded in the project version register as `Double-Bottle-source-v144-e72faa21-2026-11-03.zip`, but it is not present in the accessible Library folder or mounted files for this migration session.

The public source has a Cloudflare-oriented Vite/Vinext scaffold, a D1 binding named `DB`, Drizzle migrations, and RU/EN/TH routes. Its checked-in `db/schema.ts` does not represent the full current live application schema.

## Live source database

The connected Sites/catalog service currently reports:
- 33 application tables
- 32 monitored application tables and 96 change-monitoring triggers
- catalog generation 138
- change version 19912
- schema digest `5ad70d876356713fc818840ff6721b0cf326ff92ca31ae98a464f28de2d4b92a`

Its paginated backup manifest is incomplete until every table segment and every hashed backup part is retrieved and revalidated. The largest current table is `catalog_media_uploads` (53 rows, approximately 28.6 million serialized characters). A partial backup is not safe to restore.

## Cloudflare staging schema

A staging-only baseline was applied to D1 `double-bottle-staging` (`413cee78-2b36-4c9d-a39d-009c22ef5ba8`) in workflow run [46851955396](https://github.com/serzhberdnyk/double-bottle-co/actions/runs/46851955396).

Read-only verification reported:
- 33 application tables
- 101 triggers
- clean `PRAGMA foreign_key_check`
- migration record `0000_v144_full_schema.sql`
- zero rows in the checked catalog tables

This confirms that a staging schema baseline is present. It does not by itself verify that the currently available application source code matches v144 or that all source-table columns, indexes, triggers and constraints have been reconciled against a completed full backup manifest.

## Cloudflare production D1 distinction

A read-only audit of Cloudflare D1 `double-bottle-db` (`0608e9cc-0a0e-4e19-9ea1-3d257f5cc272`) returned only the platform table `_cf_KV`. Queries for catalog tables returned “no such table”. This D1 is not the active Sites/catalog source database. No writes were made to it.

## Safe next sequence

1. Restore access to the exact Sites144 application source archive.
2. Retrieve a complete, stable Sites/catalog checkpoint: all 33 table manifests, segments and hashed parts, with unchanged change version.
3. Verify exact schema compatibility between the checkpoint and the staging baseline, including columns, indexes, foreign keys and triggers.
4. Restore the verified data into staging only, with special handling and integrity checks for the 53 media-upload rows.
5. Reconcile row counts, primary keys, hashes, foreign keys and public catalog readbacks.
6. Build the matching v144 application against staging and run visual, route, mobile, language, form and database checks.
7. Plan DNS only after preview acceptance and separate approval.

## Safety state

- The staging D1 schema exists; its application data is empty.
- No catalog data import has been completed.
- No Cloudflare Worker was deployed.
- No production D1 or Sites/catalog data was written or changed.
- No current site content, admin settings, DNS or nameservers were changed.
