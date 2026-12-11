/**
 * AI receptionist waitlist: form options, validation and the migration.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MISSED_CALLS, RECEPTIONIST_FAQ, RECEPTIONIST_TRADES } from "../lib/receptionist.ts";
import {
  MISSED_CALLS_VALUES,
  RECEPTIONIST_TRADE_VALUES,
  normaliseSaMobile,
  receptionistWaitlistSchema,
} from "../lib/validation.ts";

const valid = {
  fullName: "Sipho N",
  businessName: "Sipho's Plumbing",
  trade: "plumber",
  tradeOther: "",
  area: "Khayelitsha",
  email: "Sipho@Example.co.za ",
  mobile: "+27 82 123 4567",
  missedCalls: "6-15",
  wants: "",
  consent: true,
  website: "",
};

const sql = readFileSync(new URL("../supabase/migrations/20261212000000_receptionist_waitlist.sql", import.meta.url), "utf8");

test("form options match the validation enums", () => {
  assert.deepEqual(
    RECEPTIONIST_TRADES.map((t) => t.value),
    [...RECEPTIONIST_TRADE_VALUES]
  );
  assert.deepEqual(
    MISSED_CALLS.map((m) => m.value),
    [...MISSED_CALLS_VALUES]
  );
});

test("form options match the migration checks, and the tables are service-role only", () => {
  for (const v of [...RECEPTIONIST_TRADE_VALUES, ...MISSED_CALLS_VALUES]) assert.ok(sql.includes(`'${v}'`), `${v} missing from migration`);
  assert.equal((sql.match(/enable row level security/g) ?? []).length, 2);
  assert.doesNotMatch(sql, /create policy/i);
});

test("the counts table holds no personal data", () => {
  const events = sql.slice(sql.indexOf("create table if not exists public.receptionist_events"));
  const columns = events.slice(0, events.indexOf(");"));
  for (const banned of ["email", "mobile", "name", "ip", "user_agent", "cookie"]) {
    assert.doesNotMatch(columns, new RegExp(`\\b${banned}\\b`), `${banned} must not be stored`);
  }
});

test("valid sign-up parses and normalises email", () => {
  const r = receptionistWaitlistSchema.safeParse(valid);
  assert.ok(r.success);
  assert.equal(r.data.email, "sipho@example.co.za");
});

test("consent must be ticked", () => {
  assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, consent: false }).success, false);
  assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, consent: undefined }).success, false);
});

test("mobile must be a South African mobile number", () => {
  assert.equal(normaliseSaMobile("082 123 4567"), "+27821234567");
  assert.equal(normaliseSaMobile("+27 71 234 5678"), "+27712345678");
  assert.equal(normaliseSaMobile("27612345678"), "+27612345678");
  assert.equal(normaliseSaMobile("021 123 4567"), null, "landline");
  assert.equal(normaliseSaMobile("12345"), null);
  assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, mobile: "021 123 4567" }).success, false);
});

test("trade 'other' needs the trade written in", () => {
  assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, trade: "other" }).success, false);
  assert.ok(receptionistWaitlistSchema.safeParse({ ...valid, trade: "other", tradeOther: "Locksmith" }).success);
  assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, trade: "roofer" }).success, false);
});

test("required fields and limits", () => {
  for (const k of ["fullName", "businessName", "area", "email", "missedCalls"] as const) {
    assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, [k]: "" }).success, false, k);
  }
  assert.equal(receptionistWaitlistSchema.safeParse({ ...valid, wants: "x".repeat(1001) }).success, false);
});

test("FAQ makes no promise of a date, price or accuracy rate", () => {
  const text = RECEPTIONIST_FAQ.map((f) => `${f.q} ${f.a}`).join(" ");
  assert.doesNotMatch(text, /R\s?\d|\d+%|20\d\d|January|February|March|April|May|June|July|August|September|October|November|December/);
});
