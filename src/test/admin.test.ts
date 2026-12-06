import test from "node:test";
import assert from "node:assert/strict";
import { isAdminEmail } from "../lib/admin.ts";

test("accepts the configured admin email, case-insensitively", () => {
  process.env.ADMIN_EMAILS = "baarighadham0@gmail.com";
  assert.equal(isAdminEmail("baarighadham0@gmail.com"), true);
  assert.equal(isAdminEmail("Baarighadham0@Gmail.com"), true);
  assert.equal(isAdminEmail("  baarighadham0@gmail.com  "), true);
});

test("rejects other emails and empty values", () => {
  process.env.ADMIN_EMAILS = "baarighadham0@gmail.com";
  assert.equal(isAdminEmail("attacker@example.com"), false);
  assert.equal(isAdminEmail(""), false);
  assert.equal(isAdminEmail(undefined), false);
  assert.equal(isAdminEmail(null), false);
});

test("supports a comma-separated allowlist", () => {
  process.env.ADMIN_EMAILS = "a@example.com, b@example.com";
  assert.equal(isAdminEmail("b@example.com"), true);
  assert.equal(isAdminEmail("c@example.com"), false);
});

test("rejects everyone when the allowlist is empty", () => {
  process.env.ADMIN_EMAILS = "";
  assert.equal(isAdminEmail("baarighadham0@gmail.com"), false);
});
