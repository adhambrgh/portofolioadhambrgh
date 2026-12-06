import test from "node:test";
import assert from "node:assert/strict";
import { parseHeadingInput } from "../lib/headingInput.ts";

test("accepts valid heading", () => {
  const out = parseHeadingInput("selected_works", { heading: "Some things I've built." });
  assert.ok(out);
  assert.equal(out.key, "selected_works");
  assert.equal(out.heading, "Some things I've built.");
});

test("trims whitespace", () => {
  const out = parseHeadingInput("selected_works", { heading: "  Hello  " });
  assert.equal(out?.heading, "Hello");
});

test("rejects blank heading", () => {
  assert.equal(parseHeadingInput("selected_works", { heading: "   " }), null);
});

test("rejects heading over 200 chars", () => {
  assert.equal(parseHeadingInput("selected_works", { heading: "x".repeat(201) }), null);
});

test("rejects invalid key", () => {
  assert.equal(parseHeadingInput("Bad Key!", { heading: "Hi" }), null);
});

test("rejects non-object input", () => {
  assert.equal(parseHeadingInput("selected_works", null), null);
});
