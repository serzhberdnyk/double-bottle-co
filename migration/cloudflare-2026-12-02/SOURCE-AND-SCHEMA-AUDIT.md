# Source and schema compatibility audit

Checked: 2026-12-02
Migration branch: `cloudflare-rebuild-2026-12-02`

## Available application source

The GitHub repository base is the sanitized public Double Bottle v0.8.4 source, corresponding to ChatGPT Sites 108. This is 36 Sites releases behind the registered live version 144. It is a reference snapshot, not an exact reconstruction of the current production source.

The project has a working Cloudflare-oriented Vite/Vinext scaffold:
- `@cloudflare/vite-plugin`
- Wrangler
- D1 binding named `DB`
- optional R2 binding
- Drizzle migrations and schema
- public routes for home, catalog, tour details, destinations, about, guide, privacy and credits
- RU, EN and TH locale routing

## Schema mismatch

The available Sites108 source declares 29 SQLite/D1 tables in `db/schema.ts` and 14 migrations in `drizzle/meta/_journal.json`.

The current live catalog status reports 33 application tables. Four current database tables are not declared in the available older source:
- `catalog_preferences`
- `catalog_trash`
- `management_change_clock`
- `home_content_state`

This is a concrete incompatibility. Do not point the older application at the live production database or assume these four tables are optional. Their semantics, SQL indexes, triggers and relationships must be recovered from the exact Sites144 source or a verified live schema export before writing a D1 migration.

## Current content source

The current public catalogue and all 12 current public product-detail DTOs were captured from the live read-only API in `public-catalog-v138.json`. They share release ID `rel_edit_2d61f89e3080c4116cdeed73` and generation 138. This is public presentation data, not a full production database backup. It does not include private drafts, contacts, enquiries, credentials, hidden source data or administrative state.

## Safe next sequence

1. Obtain the exact Sites144 source or a verified export of its schema and migrations.
2. Confirm all 33 live tables, columns, constraints, indexes, triggers and views against the source.
3. Provision a separate Cloudflare preview project and a separate D1 database. Do not attach the live production database.
4. Restore the verified 33-table data snapshot into that separate D1 database, with all constraints, indexes and triggers restored and validated.
5. Build and run functional checks against the preview database.
6. Only after the preview passes, plan the DNS change. Keep Dynadot registration and the existing domain untouched until explicit approval.

## Current safety state

No Cloudflare account/project/database/bucket has been created by this migration branch. No production database write occurred. No current site content, admin settings, DNS or nameservers were changed.
