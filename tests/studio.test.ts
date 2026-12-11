/**
 * Studio "Book a call": form options, validation and the price label.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HEARD_FROM, STUDIO_NEEDS, fromPriceLabel } from "../lib/studio.ts";
import { HEARD_FROM_VALUES, STUDIO_NEED_VALUES, studioEnquirySchema } from "../lib/validation.ts";

const valid = {
  fullName: "Thandi M",
  email: "Thandi@Example.co.za ",
  whatsapp: "082 123 4567",
  businessName: "",
  needs: ["website"],
  message: "",
  heardFrom: "google",
  website: "",
};

test("form options match the validation enums", () => {
  assert.deepEqual(
    STUDIO_NEEDS.map((n) => n.value),
    [...STUDIO_NEED_VALUES]
  );
  assert.deepEqual(
    HEARD_FROM.map((h) => h.value),
    [...HEARD_FROM_VALUES]
  );
});

test("form options match the studio_enquiries migration checks", () => {
  const sql = readFileSync(new URL("../supabase/migrations/20261211000000_studio_enquiries.sql", import.meta.url), "utf8");
  for (const v of [...STUDIO_NEED_VALUES, ...HEARD_FROM_VALUES]) assert.ok(sql.includes(`'${v}'`), `${v} missing from migration`);
  assert.match(sql, /enable row level security/);
  assert.doesNotMatch(sql, /create policy/i);
});

test("valid enquiry parses and normalises email", () => {
  const r = studioEnquirySchema.safeParse(valid);
  assert.ok(r.success);
  assert.equal(r.data.email, "thandi@example.co.za");
});

test("enquiry needs at least one need, a known heard-from and an SA number", () => {
  assert.equal(studioEnquirySchema.safeParse({ ...valid, needs: [] }).success, false);
  assert.equal(studioEnquirySchema.safeParse({ ...valid, needs: ["crypto"] }).success, false);
  assert.equal(studioEnquirySchema.safeParse({ ...valid, heardFrom: "" }).success, false);
  assert.equal(studioEnquirySchema.safeParse({ ...valid, whatsapp: "12345" }).success, false);
  assert.equal(studioEnquirySchema.safeParse({ ...valid, message: "x".repeat(1001) }).success, false);
  assert.equal(studioEnquirySchema.safeParse({ ...valid, website: "spam" }).success, false);
});

test("price label: empty config means quote only", () => {
  assert.equal(fromPriceLabel(null), "Quoted after a short call");
  assert.equal(fromPriceLabel(0), "Quoted after a short call");
  // en-ZA groups thousands with a (non-breaking) space.
  assert.equal(fromPriceLabel(4500).replace(/\s/g, " "), "From R4 500");
});
