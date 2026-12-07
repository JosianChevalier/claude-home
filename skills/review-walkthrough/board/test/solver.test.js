// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { settle } from "../src/solver.js";

const WIDTH = 150, HEIGHT = 64, MARGIN = 44, TOLERANCE = 1;

/** @returns {import("../src/solver.js").Body} */
const box = (/** @type {import("../src/types.js").Point} */ wish) =>
  ({ width: WIDTH, height: HEIGHT, wish: () => wish, density: 1, margin: MARGIN, x: 0, y: 0 });

test("two boxes wishing nearly the same place end up a margin apart, pushed the short way", () => {
  const first = box([0, 0]), second = box([20, 0]);

  settle([first, second]);

  const verticalGap = Math.abs(second.y - first.y) - HEIGHT;
  assert.ok(verticalGap >= MARGIN - TOLERANCE, `vertical gap ${verticalGap}`);
  assert.deepEqual([first.x, second.x], [0, 20], "neither moved sideways, the long way out");
  assert.equal(first.y, -second.y, "equal boxes give way equally");
});

test("a box nothing overlaps stays on its wish", () => {
  const alone = box([300, 120]), far = box([900, 120]);

  settle([alone, far]);

  assert.deepEqual([alone.x, alone.y], [300, 120]);
});
