import test from "node:test";
import assert from "node:assert/strict";
import { parseAboutInput } from "../lib/aboutInput.ts";

const base = {
  heading: "A little about the person behind the code.",
  bio: ["P1", "P2", "P3"],
  interests: ["A", "B"],
  portraitUrl: null,
};

test("accepts valid about input", () => {
  const out = parseAboutInput(base);
  assert.ok(out);
  assert.deepEqual(out.bio, ["P1", "P2", "P3"]);
  assert.deepEqual(out.interests, ["A", "B"]);
  assert.equal(out.portraitUrl, null);
});

test("drops empty array entries", () => {
  const out = parseAboutInput({ ...base, interests: ["A", "  ", "B"] });
  assert.deepEqual(out?.interests, ["A", "B"]);
});

test("rejects empty bio array", () => {
  assert.equal(parseAboutInput({ ...base, bio: [] }), null);
  assert.equal(parseAboutInput({ ...base, bio: ["  "] }), null);
});

test("rejects body over limits", () => {
  assert.equal(parseAboutInput({ ...base, bio: Array.from({ length: 11 }, () => "x") }), null);
  assert.equal(parseAboutInput({ ...base, bio: ["x".repeat(2001)] }), null);
});

test("accepts portrait url", () => {
  const out = parseAboutInput({ ...base, portraitUrl: "https://example.com/p.png" });
  assert.equal(out?.portraitUrl, "https://example.com/p.png");
});

test("rejects non-object input", () => {
  assert.equal(parseAboutInput(null), null);
});
