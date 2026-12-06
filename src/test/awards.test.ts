import test from "node:test";
import assert from "node:assert/strict";
import { parseAwardInput, slugify } from "../lib/awardInput.ts";

const base = { title: "Best Capstone Project", issuer: "Universitas X", year: 2025, order: 1 };

test("accepts a valid award and derives an id from the title", () => {
  const out = parseAwardInput(base);
  assert.ok(out);
  assert.equal(out.id, "best-capstone-project");
  assert.equal(out.description, null);
  assert.equal(out.imageUrl, null);
});

test("accepts optional description and image", () => {
  const out = parseAwardInput({
    ...base,
    description: "Juara 1 tingkat nasional",
    imageUrl: "https://example.com/badge.png",
  });
  assert.ok(out);
  assert.equal(out.description, "Juara 1 tingkat nasional");
  assert.equal(out.imageUrl, "https://example.com/badge.png");
});

test("rejects empty title or issuer", () => {
  assert.equal(parseAwardInput({ ...base, title: "  " }), null);
  assert.equal(parseAwardInput({ ...base, issuer: "" }), null);
});

test("rejects year outside range and non-integer", () => {
  assert.equal(parseAwardInput({ ...base, year: 1900 }), null);
  assert.equal(parseAwardInput({ ...base, year: 2200 }), null);
  assert.equal(parseAwardInput({ ...base, year: 2025.5 }), null);
});

test("rejects description over 300 chars", () => {
  assert.equal(parseAwardInput({ ...base, description: "x".repeat(301) }), null);
});

test("rejects negative order", () => {
  assert.equal(parseAwardInput({ ...base, order: -1 }), null);
});

test("respects an explicit id but rejects an invalid one", () => {
  assert.equal(parseAwardInput({ ...base, id: "custom-id" })?.id, "custom-id");
  assert.equal(parseAwardInput({ ...base, id: "Bad ID!" }), null);
});

test("slugify collapses non-alphanumerics", () => {
  assert.equal(slugify("Juara 1 — Nasional!"), "juara-1-nasional");
});
