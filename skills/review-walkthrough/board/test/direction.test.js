// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { directedMove, directedStep } from "../src/direction.js";

test("the step file holds one step number, or nothing", () => {
  assert.equal(directedStep("3\n"), 3);
  assert.equal(directedStep("0"), 0);
  assert.equal(directedStep(""), null);
  assert.equal(directedStep("next"), null);
});

test("the board moves when the agent's number changes, and only then", () => {
  assert.equal(directedMove(null, 2), 2, "a first number moves it");
  assert.equal(directedMove(2, 2), null, "the same number leaves the reviewer where they went");
  assert.equal(directedMove(2, 0), 0, "0 is the map");
  assert.equal(directedMove(2, null), null, "an emptied file moves nothing");
});
