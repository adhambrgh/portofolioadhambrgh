import test from "node:test";
import assert from "node:assert/strict";
import { parseCommentInput } from "../lib/comments.ts";

test("trims and keeps valid input", () => {
  assert.deepEqual(parseCommentInput({ author: "  Budi ", text: " mantap " }), {
    author: "Budi",
    text: "mantap",
    parent_id: null,
  });
});

test("accepts parent_id", () => {
  assert.equal(parseCommentInput({ author: "A", text: "B", parent_id: "abc" })?.parent_id, "abc");
});

test("rejects empty, oversized, and missing fields", () => {
  assert.equal(parseCommentInput({ author: "   ", text: "x" }), null);
  assert.equal(parseCommentInput({ author: "x".repeat(41), text: "x" }), null);
  assert.equal(parseCommentInput({ author: "x", text: "x".repeat(1001) }), null);
  assert.equal(parseCommentInput({ author: "x" }), null);
  assert.equal(parseCommentInput(null), null);
  assert.equal(parseCommentInput({ author: "x", text: "y", parent_id: 1 }), null);
});
