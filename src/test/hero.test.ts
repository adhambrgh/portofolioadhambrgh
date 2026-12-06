import test from "node:test";
import assert from "node:assert/strict";
import { parseHeroInput } from "../lib/heroInput.ts";

const base = {
  heading: "Building digital experiences with purpose.",
  subheading: "I'm a Full Stack Web & Flutter Developer.",
  roleLabel: "ROLE",
  roleValue: "Full Stack / Flutter",
  baseLabel: "BASE",
  baseValue: "Indonesia",
  statusLabel: "STATUS",
  statusValue: "Open to work",
  ctaPrimaryLabel: "Explore My Work",
  ctaPrimaryHref: "#selected-works",
  ctaSecondaryLabel: "Get in Touch",
  ctaSecondaryHref: "#contact",
};

test("accepts a complete hero input", () => {
  const out = parseHeroInput(base);
  assert.ok(out);
  assert.equal(out.heading, base.heading);
  assert.equal(out.ctaPrimaryHref, "#selected-works");
});

test("trims surrounding whitespace", () => {
  const out = parseHeroInput({ ...base, heading: "  Hello  " });
  assert.equal(out?.heading, "Hello");
});

test("rejects missing or blank required field", () => {
  assert.equal(parseHeroInput({ ...base, subheading: "  " }), null);
  assert.equal(parseHeroInput({ ...base, roleValue: "" }), null);
});

test("rejects non-object input", () => {
  assert.equal(parseHeroInput(null), null);
  assert.equal(parseHeroInput("x"), null);
});

test("rejects heading over 200 chars", () => {
  assert.equal(parseHeroInput({ ...base, heading: "x".repeat(201) }), null);
});
