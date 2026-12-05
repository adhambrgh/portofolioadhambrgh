import test from "node:test";
import assert from "node:assert/strict";
import { parseProjectInput } from "../lib/projectInput.ts";

const valid = {
  name: "  Proyek Baru ",
  description: " Deskripsi proyek. ",
  category: "web",
  techStack: [" Next.js ", "TypeScript", ""],
  repoUrl: "https://github.com/adhambrgh/x",
  liveUrl: "",
  image: "",
  featured: true,
  order: 3,
};

test("trims input and derives a slug from name", () => {
  const result = parseProjectInput(valid);
  assert.ok(result);
  assert.equal(result.name, "Proyek Baru");
  assert.equal(result.description, "Deskripsi proyek.");
  assert.deepEqual(result.techStack, ["Next.js", "TypeScript"]);
  assert.equal(result.id, "proyek-baru");
  assert.equal(result.liveUrl, null);
  assert.equal(result.image, null);
  assert.equal(result.featured, true);
  assert.equal(result.order, 3);
});

test("accepts an explicit slug and empty tech stack", () => {
  const result = parseProjectInput({ ...valid, id: "custom-id", techStack: [] });
  assert.ok(result);
  assert.equal(result.id, "custom-id");
  assert.deepEqual(result.techStack, []);
});

test("rejects unknown category and missing fields", () => {
  assert.equal(parseProjectInput({ ...valid, category: "mobile-app" }), null);
  assert.equal(parseProjectInput({ ...valid, name: "" }), null);
  assert.equal(parseProjectInput({ ...valid, description: "x".repeat(501) }), null);
  assert.equal(parseProjectInput(null), null);
  assert.equal(parseProjectInput({ ...valid, featured: "yes" }), null);
});

test("rejects non-http urls and negative order", () => {
  assert.equal(parseProjectInput({ ...valid, repoUrl: "ftp://x" }), null);
  assert.equal(parseProjectInput({ ...valid, liveUrl: "example.com" }), null);
  assert.equal(parseProjectInput({ ...valid, order: -1 }), null);
  assert.equal(parseProjectInput({ ...valid, order: 1.5 }), null);
});

test("rejects too many tech tags", () => {
  const techStack = Array.from({ length: 13 }, (_, i) => `t${i}`);
  assert.equal(parseProjectInput({ ...valid, techStack }), null);
});
