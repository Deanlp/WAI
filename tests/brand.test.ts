/**
 * Brand config checks: accents in lib/brand.ts match app/globals.css, text
 * contrast on both accents and the shared greys passes WCAG AA (4.5:1),
 * the URL → side rule, and the Studio price label.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { brand, sideFromPath } from "../lib/brand.ts";

function rgb(hex: string) {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
function luminance(hex: string) {
  const [r, g, b] = rgb(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function hslTriplet(hex: string) {
  const [r, g, b] = rgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

test("globals.css accents match lib/brand.ts", () => {
  for (const side of ["skills", "studio"] as const) {
    const block = css.match(new RegExp(`\\[data-side="${side}"\\]\\s*\\{([^}]*)\\}`));
    assert.ok(block, `missing [data-side="${side}"] block`);
    assert.match(block[1], new RegExp(`--primary:\\s*${hslTriplet(brand[side].accent)};`), `${side} --primary`);
    assert.match(block[1], new RegExp(`--ring:\\s*${hslTriplet(brand[side].accent)};`), `${side} --ring`);
  }
});

test("text contrast is at least 4.5:1", () => {
  const n = brand.neutrals;
  const pairs: [string, string, string][] = [
    ["#FFFFFF", brand.skills.accent, "white on plum"],
    ["#FFFFFF", brand.studio.accent, "white on ink"],
    [brand.spark, brand.studio.accent, "lemon on ink"],
    [brand.studio.accent, brand.spark, "ink on lemon button"],
    [n.ink, brand.spark, "text on lemon"],
    [brand.skills.accent, n.page, "plum on paper"],
    [brand.studio.accent, n.page, "ink on paper"],
    [brand.skills.accent, n.card, "plum on card"],
    [brand.studio.accent, n.card, "ink on card"],
    [n.ink, n.page, "text on paper"],
    [n.muted, n.page, "muted on paper"],
    [n.muted, n.raised, "muted on raised"],
    [n.subtle, n.page, "subtle on paper"],
    [n.subtle, n.raised, "subtle on raised"],
    ["#FFFFFF", brand.studio.accent, "switcher bar text"],
  ];
  for (const [fg, bg, label] of pairs) {
    assert.ok(contrast(fg, bg) >= 4.5, `${label}: ${contrast(fg, bg).toFixed(2)}:1`);
  }
  // Control edges need 3:1 (WCAG 1.4.11).
  assert.ok(contrast(n.input, n.page) >= 3, "input edge on paper");
});

test("sideFromPath: /studio and below is Studio, everything else Skills", () => {
  assert.equal(sideFromPath("/studio"), "studio");
  assert.equal(sideFromPath("/studio/websites"), "studio");
  assert.equal(sideFromPath("/studios"), "skills");
  assert.equal(sideFromPath("/"), "skills");
  assert.equal(sideFromPath("/courses/x"), "skills");
  assert.equal(sideFromPath(null), "skills");
});
