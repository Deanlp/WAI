/**
 * Business kits: page copy matches the seeded kits table, and every page
 * says what is in the download.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KITS, getKitCopy } from "../lib/kits.ts";

const migration = readFileSync(new URL("../supabase/migrations/20261213000000_business_kits.sql", import.meta.url), "utf8");
const seeded = [...migration.matchAll(/\('([a-z0-9-]+)',\s+'[^']+',\s+(\d+),\s+(true|false),\s+'(kits\/[^']+)'/g)].map((m) => ({
  slug: m[1],
  price: Number(m[2]),
  onSale: m[3] === "true",
  file: m[4],
}));

test("every kit in the migration has page copy, and the other way round", () => {
  assert.equal(seeded.length, KITS.length);
  assert.deepEqual(
    seeded.map((k) => k.slug).sort(),
    KITS.map((k) => k.slug).sort()
  );
});

test("no kit is seeded on sale", () => {
  for (const k of seeded) assert.equal(k.onSale, false, `${k.slug} must start off sale`);
});

test("slugs are URL-safe and unique", () => {
  const slugs = KITS.map((k) => k.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("each kit lists what is inside, its format and a disclaimer", () => {
  for (const k of KITS) {
    assert.ok(k.inside.length >= 3, `${k.slug}: list what is inside`);
    assert.ok(k.format.length > 0, `${k.slug}: format`);
    assert.ok(k.disclaimer.length > 0, `${k.slug}: disclaimer`);
  }
});

test("getKitCopy finds known slugs only", () => {
  assert.equal(getKitCopy("tutor")?.slug, "tutor");
  assert.equal(getKitCopy("../etc"), undefined);
});
