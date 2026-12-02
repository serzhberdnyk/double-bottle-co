// Read-only verifier: compare Cloudflare staging table columns with the live catalog backup manifest.
import { readFileSync } from "node:fs";

const expected = {
  "internal_supply_bindings": [
    "id",
    "revision_id",
    "offer_id",
    "status",
    "priority",
    "valid_from",
    "valid_until",
    "compatibility_json",
    "approved_by",
    "approved_at"
  ],
  "catalog_preferences": [
    "id",
    "first_four_json"
  ],
  "catalog_trash": [
    "kind",
    "entity_id",
    "deleted_at",
    "updated_by"
  ],
  "management_change_clock": [
    "id",
    "version"
  ],
  "catalog_creation_drafts": [
    "id",
    "product_id",
    "slug",
    "base_release_id",
    "base_generation",
    "revision",
    "status",
    "payload_json",
    "updated_at",
    "updated_by",
    "published_release_id",
    "published_generation"
  ],
  "catalog_destinations": [
    "id",
    "slug",
    "name",
    "lat_micro",
    "lng_micro",
    "region",
    "description",
    "image"
  ],
  "catalog_editor_drafts": [
    "id",
    "product_id",
    "base_release_id",
    "base_generation",
    "revision",
    "status",
    "payload_json",
    "updated_at",
    "updated_by",
    "published_release_id"
  ],
  "internal_events": [
    "id",
    "type",
    "actor",
    "created_at",
    "data_json"
  ],
  "operations_favorites": [
    "owner_hash",
    "product_id",
    "created_at"
  ],
  "home_content_state": [
    "locale",
    "revision",
    "published_revision",
    "draft_json",
    "published_json",
    "updated_at",
    "updated_by"
  ],
  "internal_imports": [
    "id",
    "hash",
    "status",
    "source_json",
    "release_id",
    "created_at",
    "actor",
    "error"
  ],
  "operations_inquiries": [
    "id",
    "owner_hash",
    "idempotency_key",
    "request_hash",
    "status",
    "created_at",
    "snapshot_json",
    "contact_json"
  ],
  "catalog_localizations": [
    "locale",
    "source_text",
    "translated_text",
    "published_text",
    "revision",
    "updated_at",
    "updated_by"
  ],
  "map_editor_state": [
    "id",
    "revision",
    "published_revision",
    "draft_json",
    "published_json",
    "updated_at",
    "updated_by"
  ],
  "catalog_media": [
    "id",
    "path",
    "license",
    "attribution",
    "source_url",
    "approved_by",
    "approved_at"
  ],
  "catalog_media_uploads": [
    "id",
    "content_type",
    "body_base64",
    "byte_length",
    "created_at",
    "created_by"
  ],
  "internal_supplier_offers": [
    "id",
    "supplier_id",
    "source_id",
    "facts_json",
    "source_hash",
    "checked_at"
  ],
  "operations_order_events": [
    "id",
    "order_id",
    "type",
    "snapshot_json",
    "consent_ref",
    "created_at",
    "actor"
  ],
  "operations_orders": [
    "id",
    "inquiry_id",
    "kind",
    "snapshot_json",
    "execution_json",
    "created_at",
    "created_by"
  ],
  "catalog_products": [
    "id",
    "slug"
  ],
  "catalog_public_rates": [
    "id",
    "release_id",
    "variant_id",
    "option_key",
    "amount_minor",
    "currency",
    "unit",
    "audience",
    "valid_from",
    "valid_until",
    "conditions",
    "supplements_json"
  ],
  "catalog_redirects": [
    "from_slug",
    "product_id"
  ],
  "catalog_release_destinations": [
    "release_id",
    "destination_id",
    "slug",
    "name",
    "lat_micro",
    "lng_micro",
    "region",
    "description",
    "image"
  ],
  "catalog_release_products": [
    "release_id",
    "product_id",
    "slug",
    "title",
    "description",
    "description_edited",
    "category",
    "image",
    "image_alt",
    "sale_status",
    "publication_status",
    "featured_rank"
  ],
  "catalog_release_variants": [
    "release_id",
    "variant_id",
    "revision_id",
    "sale_status",
    "visible",
    "name_override",
    "image_override",
    "image_alt_override",
    "running_days_json",
    "product_id"
  ],
  "catalog_releases": [
    "id",
    "hash",
    "status",
    "base_id",
    "created_at",
    "created_by",
    "summary_json"
  ],
  "catalog_variant_revisions": [
    "id",
    "variant_id",
    "hash",
    "name",
    "duration",
    "days",
    "transport",
    "format",
    "terms_json"
  ],
  "catalog_state": [
    "id",
    "release_id",
    "generation"
  ],
  "catalog_itinerary_stops": [
    "revision_id",
    "destination_id",
    "sequence",
    "visit_type",
    "required",
    "note"
  ],
  "internal_supplier_rates": [
    "id",
    "offer_id",
    "amount_minor",
    "currency",
    "kind",
    "unit",
    "valid_from",
    "valid_until",
    "source_text"
  ],
  "internal_suppliers": [
    "id",
    "name",
    "details_json"
  ],
  "operations_throttle": [
    "key",
    "count",
    "expires_at"
  ],
  "catalog_variants": [
    "id",
    "product_id"
  ]
};
const input = process.argv[2] || "staging-column-check.json";
const payload = JSON.parse(readFileSync(input, "utf8"));
const results = payload?.[0]?.results;
if (!Array.isArray(results)) throw new Error("Unexpected Wrangler result format");
const actual = Object.fromEntries(results.map(row => [row.table_name, String(row.columns ?? "").split("|")]));
const expectedNames = Object.keys(expected).sort();
const actualNames = Object.keys(actual).sort();
const missing = expectedNames.filter(name => !(name in actual));
const extra = actualNames.filter(name => !(name in expected));
const mismatches = [];
const orderDifferences = [];
for (const name of expectedNames) {
  if (!(name in actual)) continue;
  const want = expected[name], got = actual[name];
  const wantSet = [...want].sort(), gotSet = [...got].sort();
  if (JSON.stringify(wantSet) !== JSON.stringify(gotSet)) mismatches.push({table:name,expected:want,actual:got});
  else if (JSON.stringify(want) !== JSON.stringify(got)) orderDifferences.push({table:name,expected:want,actual:got});
}
const report = {expectedTables:expectedNames.length, actualTables:actualNames.length, missing, extra, mismatches, orderDifferences, exact:missing.length===0&&extra.length===0&&mismatches.length===0};
console.log(JSON.stringify(report,null,2));
if (!report.exact) process.exitCode = 1;
