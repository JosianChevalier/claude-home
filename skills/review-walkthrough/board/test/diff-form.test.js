// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { diffForm, hasChanges, wholeFile } from "../server/diff-form.js";

const DIFF = `diff --git a/Tax.kt b/Tax.kt
index 1111111..2222222 100644
--- a/Tax.kt
+++ b/Tax.kt
@@ -1,3 +1,3 @@
 class Tax {
-  fun of(amount: Money) = amount * 0.2
+  fun of(amount: Money, at: Address) = amount * rateFor(at)
 }
\\ No newline at end of file
`;

test("a diff holding the file whole becomes its lines, marked and numbered on both sides", () => {
  assert.deepEqual(diffForm(DIFF), [
    { kind: "ctx", code: "class Tax {", old: 1, now: 1 },
    { kind: "del", code: "  fun of(amount: Money) = amount * 0.2", old: 2, now: null },
    { kind: "add", code: "  fun of(amount: Money, at: Address) = amount * rateFor(at)", old: null, now: 2 },
    { kind: "ctx", code: "}", old: 3, now: 3 },
  ]);
});

test("a diff without a hunk says nothing changed", () => {
  assert.equal(hasChanges(DIFF), true);
  assert.equal(hasChanges(""), false);
});

test("a file the base does not have is all added; an unchanged one all context", () => {
  assert.deepEqual(wholeFile("a\nb\n", "add"), [
    { kind: "add", code: "a", old: null, now: 1 },
    { kind: "add", code: "b", old: null, now: 2 },
  ]);
  assert.deepEqual(wholeFile("a\n", "ctx"), [{ kind: "ctx", code: "a", old: 1, now: 1 }]);
});
