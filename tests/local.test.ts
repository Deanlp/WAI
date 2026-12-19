/**
 * Pinelands Local test section (/local): config, colours, sample labelling,
 * content rules from the design guide, and the not-yet-applied migration.
 * No zod here, so these run without installing packages.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  BANNED_WORDS,
  BUSINESSES,
  CATEGORIES,
  COLOURS,
  INTEREST_CATEGORIES,
  INTEREST_PLANS,
  INTEREST_SUBURBS,
  LOCAL,
  PLANS,
  SKINS,
  getCategory,
  listBusinesses,
  getBusiness,
  localPath,
  sectionsFor,
  todayIndex,
} from "../lib/local.ts";
import { TABS } from "../lib/brand.ts";

function luminance(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const sql = readFileSync(new URL("../supabase/migrations/20261214000000_local_interest.sql", import.meta.url), "utf8");

test("localPath builds links under the base path", () => {
  assert.equal(localPath(), "/local");
  assert.equal(localPath("join"), "/local/join");
  assert.equal(localPath("/b/x"), "/local/b/x");
});

test("the Local tab points at the section", () => {
  const tab = TABS.find((t) => t.key === "local");
  assert.ok(tab);
  assert.equal(tab.href, LOCAL.basePath);
});

test("globals.css has the Local accent block", () => {
  const block = css.match(/\[data-side="local"\]\s*\{([^}]*)\}/);
  assert.ok(block, 'missing [data-side="local"] block');
  assert.match(block[1], /--primary:\s*221 51% 16%;/);
  assert.equal(LOCAL.accent.toLowerCase(), COLOURS.brandInk.toLowerCase());
});

test("white text passes 4.5:1 on both ends of every skin and on brand ink", () => {
  for (const [key, s] of Object.entries(SKINS)) {
    assert.ok(contrast("#FFFFFF", s.dark) >= 4.5, `${key} dark ${contrast("#FFFFFF", s.dark).toFixed(2)}`);
    assert.ok(contrast("#FFFFFF", s.light) >= 4.5, `${key} light ${contrast("#FFFFFF", s.light).toFixed(2)}`);
    assert.ok(contrast(s.dark, "#FFFFFF") >= 4.5, `${key} dark text on white`);
  }
  assert.ok(contrast("#FFFFFF", COLOURS.brandInk) >= 4.5);
  assert.ok(contrast(COLOURS.brandInk, COLOURS.sun) >= 4.5, "brand ink on sun");
  assert.ok(contrast(COLOURS.muted, COLOURS.page) >= 4.5, "muted on page");
  assert.ok(contrast("#FFFFFF", COLOURS.success) >= 4.5, "white on WhatsApp green");
  assert.ok(contrast(COLOURS.error, "#FFFFFF") >= 4.5, "error on white");
});

test("slugs are unique and every business has a real category", () => {
  const slugs = BUSINESSES.map((b) => b.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const b of BUSINESSES) {
    assert.match(b.slug, /^[a-z0-9-]+$/);
    assert.ok(getCategory(b.category), `${b.slug} category`);
    assert.equal(b.hours.length, 7, `${b.slug} hours`);
  }
  assert.equal(new Set(CATEGORIES.map((c) => c.slug)).size, CATEGORIES.length);
});

test("fictional businesses are labelled as samples everywhere", () => {
  const samples = BUSINESSES.filter((b) => b.kind === "sample");
  assert.ok(samples.length >= 3);
  for (const b of samples) {
    assert.match(b.footer.legalName, /\(sample business\)/, b.slug);
    assert.equal(b.phoneDisplay, "021 000 0000", b.slug);
    for (const r of b.reviews) assert.equal(r.source, "Sample review", b.slug);
    if (b.rating) assert.match(b.rating.label, /^Sample/, b.slug);
    for (const f of b.faq) assert.match(f.a, /^Sample answer\./, `${b.slug}: ${f.q}`);
    for (const t of b.trust.filter((t) => /review|registered/i.test(t))) assert.match(t, /^Sample/, `${b.slug}: ${t}`);
  }
});

test("Happy Appliances is present and sourced; no client page without written permission", () => {
  const happy = BUSINESSES.find((b) => b.slug === "happy-appliances");
  assert.equal(happy?.kind, "own");
  assert.match(happy!.sourceNote ?? "", /own website/);
  // Happy Appliances' WhatsApp number must never be printed on a page.
  assert.doesNotMatch(JSON.stringify(happy), /555|703-4293|15557034293/);
  // Exquisite Styling waits on feature/micro-sites-exquisite for the salon's written permission.
  assert.equal(BUSINESSES.filter((b) => b.kind === "client").length, 0);
  assert.equal(BUSINESSES.find((b) => b.slug === "exquisite-styling"), undefined);
});

test("business copy avoids overclaiming words", () => {
  for (const b of BUSINESSES) {
    const { reviews: _quotes, ...copy } = b; // reviews are customers' own words, quoted as written
    const text = JSON.stringify(copy).toLowerCase();
    for (const w of BANNED_WORDS) assert.doesNotMatch(text, new RegExp(`\\b${w}\\b`), `${b.slug} uses "${w}"`);
  }
});

test("at most 8 services and review quotes under 40 words, except real quotes kept whole", () => {
  for (const b of BUSINESSES) {
    assert.ok(b.services.length <= 8, `${b.slug} has ${b.services.length} services`);
    for (const r of b.reviews.filter((r) => r.source === "Sample review")) assert.ok(r.text.split(/\s+/).length <= 40);
  }
});

test("listings: paid plans first, then free; filter keeps wider Cape Town businesses", () => {
  const all = listBusinesses();
  const firstFree = all.findIndex((b) => b.plan === "listing");
  assert.ok(firstFree > 0);
  assert.ok(all.slice(firstFree).every((b) => b.plan === "listing"));
  assert.deepEqual(listBusinesses({ category: "hair-beauty", suburb: "pinelands" }), []);
  assert.deepEqual(
    listBusinesses({ category: "hair-beauty", suburb: "thornton" }).map((b) => b.slug),
    ["thatch-and-comb"]
  );
  assert.deepEqual(
    listBusinesses({ category: "appliance-repair", suburb: "pinelands" }).map((b) => b.slug),
    ["happy-appliances"]
  );
});

test("free listings show no services, gallery or enquiry form; only Pro and Plus get the form", () => {
  for (const b of BUSINESSES) {
    const s = sectionsFor(b);
    if (b.plan === "listing") assert.ok(!s.services && !s.gallery && !s.enquiry && !s.reviews, b.slug);
    assert.equal(s.enquiry, b.plan === "pro" || b.plan === "plus", b.slug);
  }
});

test("plans are draft estimates in rand, month to month", () => {
  assert.deepEqual(
    PLANS.map((p) => p.key),
    ["listing", "starter", "pro", "plus"]
  );
  assert.equal(PLANS[0].monthly, "R0");
  for (const p of PLANS.slice(1)) assert.match(p.monthly, /^R\d+ a month$/);
});

test("today is worked out in South African time", () => {
  // Sunday 23:30 UTC is Monday 01:30 in Johannesburg.
  assert.equal(todayIndex(new Date("2026-12-13T23:30:00Z")), 0);
  assert.equal(todayIndex(new Date("2026-12-12T10:00:00Z")), 5);
});

test("interest form options match the migration, and the table is service-role only", () => {
  for (const o of [...INTEREST_CATEGORIES, ...INTEREST_SUBURBS, ...INTEREST_PLANS]) {
    assert.ok(sql.includes(`'${o.value}'`), `${o.value} missing from migration`);
  }
  assert.match(sql, /enable row level security/);
  assert.doesNotMatch(sql, /create policy/i);
  assert.match(sql, /mobile ~ '\^\\\+27\[0-9\]\{9\}\$'/);
});

test("each business gets a matched look; the switch only accepts known looks", async () => {
  const { matchedLook, parseLookChoice, resolveLook, LOOKS } = await import("../lib/local.ts");
  const want: Record<string, string> = {
    "happy-appliances": "trust",
    "bluegum-plumbing": "trust",
    "thatch-and-comb": "menu",
    "square-root-tutoring": "menu",
    "crumb-and-co": "story",
    "two-paws-dog-walking": "card",
  };
  for (const [slug, look] of Object.entries(want)) {
    const b = getBusiness(slug);
    assert.ok(b, slug);
    assert.equal(matchedLook(b), look, slug);
    assert.equal(resolveLook(b, "matched"), look);
  }
  assert.equal(LOOKS.length, 5);
  assert.equal(parseLookChoice("story"), "story");
  assert.equal(parseLookChoice("original"), "original");
  assert.equal(parseLookChoice("nonsense"), "matched");
  assert.equal(parseLookChoice(undefined), "matched");
  const b = getBusiness("happy-appliances")!;
  assert.equal(resolveLook(b, "card"), "card");
});

test("the look switch only sends people back inside the Local section", async () => {
  const { safeBackPath } = await import("../lib/local.ts");
  const home = localPath();
  assert.equal(safeBackPath(localPath("b/happy-appliances")), localPath("b/happy-appliances"));
  for (const bad of ["//evil.com", "https://x", "/other", "/local\\x", "/local/%2f%2fevil.com", "", null, undefined]) {
    assert.equal(safeBackPath(bad as string | null | undefined), home, String(bad));
  }
});

test("booking days skip closed days; nearby listings never include the business itself", async () => {
  const { nextOpenDays, nearbyBusinesses } = await import("../lib/local.ts");
  for (const b of BUSINESSES) {
    const days = nextOpenDays(b, 5, new Date("2026-12-14T08:00:00Z"));
    assert.ok(days.length <= 5);
    for (const d of days) assert.notEqual(d.hours, "Closed", `${b.slug} ${d.key}`);
    const near = nearbyBusinesses(b, 2);
    assert.ok(near.every((n) => n.slug !== b.slug));
    assert.ok(near.length <= 2);
  }
});

test("review bar links open the business page with ?look=, no redirect needed", async () => {
  const { lookHref, LOOK_COOKIE } = await import("../lib/local.ts");
  assert.equal(lookHref("happy-appliances", "menu"), "/local/b/happy-appliances?look=menu");
  assert.equal(lookHref("crumb-and-co", "matched"), "/local/b/crumb-and-co?look=matched");
  assert.notEqual(LOOK_COOKIE, "pl_look");
});
