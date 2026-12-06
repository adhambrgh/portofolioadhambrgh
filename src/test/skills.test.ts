import test from "node:test";
import assert from "node:assert/strict";
import { parseSkillInput, slugify } from "../lib/skillsInput.ts";

const base = {
  name: "Frontend Development",
  skills: ["React", "Next.js"],
  barValue: 80,
  color: "#5E6D8E",
  order: 1,
};

test("accepts valid skill and derives id from name", () => {
  const out = parseSkillInput(base);
  assert.ok(out);
  assert.equal(out.id, "frontend-development");
  assert.deepEqual(out.skills, ["React", "Next.js"]);
});

test("drops blank tags and trims", () => {
  const out = parseSkillInput({ ...base, skills: [" React ", "  ", "Next.js"] });
  assert.deepEqual(out?.skills, ["React", "Next.js"]);
});

test("rejects empty name", () => {
  assert.equal(parseSkillInput({ ...base, name: "  " }), null);
});

test("rejects barValue out of range or non-integer", () => {
  assert.equal(parseSkillInput({ ...base, barValue: -1 }), null);
  assert.equal(parseSkillInput({ ...base, barValue: 101 }), null);
  assert.equal(parseSkillInput({ ...base, barValue: 50.5 }), null);
});

test("rejects invalid hex color", () => {
  assert.equal(parseSkillInput({ ...base, color: "blue" }), null);
  assert.equal(parseSkillInput({ ...base, color: "#fff" }), null);
  assert.equal(parseSkillInput({ ...base, color: "#GGGGGG" }), null);
});

test("rejects non-object input", () => {
  assert.equal(parseSkillInput(null), null);
});

test("slugify collapses non-alphanumerics", () => {
  assert.equal(slugify("Database & Tools!"), "database-tools");
});
