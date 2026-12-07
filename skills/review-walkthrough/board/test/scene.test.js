// @ts-check
import assert from "node:assert/strict";
import { test } from "node:test";
import { filePaths, parseScene } from "../src/scene.js";

const SCENE = `
--- checkout stops computing VAT itself
checkout : application lane checkout heart   # a comment
checkout = src/checkout/Checkout.kt
orders : domain ~ Order.subtotal
checkout > tax : tax.of
open checkout
    fun total(cart: Cart): Money {
  -   return sum + vat(sum)
  +   return sum + \`\${tax.of(sum)}\`
    }

--- the map of what it touches
orders @ 300,-40
- legacy
@ checkout, orders
`;

test("a step holds its title, its statements and the code it opens", () => {
  const [first] = parseScene(SCENE);

  assert.equal(first.title, "checkout stops computing VAT itself");
  assert.deepEqual(first.statements, [
    { kind: "module", name: "checkout", zone: "application", lane: "checkout", role: "heart" },
    { kind: "file", name: "checkout", path: "src/checkout/Checkout.kt" },
    { kind: "module", name: "orders", zone: "domain", symbol: "Order.subtotal" },
    { kind: "link", from: "checkout", to: "tax", label: "tax.of" },
  ]);
});

test("the lines under open lose their common indent and keep their sign column", () => {
  const [first] = parseScene(SCENE);

  assert.deepEqual(first.open.get("checkout"), [
    "  fun total(cart: Cart): Money {",
    "-   return sum + vat(sum)",
    "+   return sum + `${tax.of(sum)}`",
    "  }",
  ]);
});

test("a place, a removal and a frame read as such", () => {
  const [, second] = parseScene(SCENE);

  assert.deepEqual(second.statements, [
    { kind: "place", name: "orders", at: [300, -40] },
    { kind: "remove", name: "legacy" },
    { kind: "frame", names: ["checkout", "orders"] },
  ]);
});

test("each module's file is known over the whole scene", () => {
  assert.deepEqual([...filePaths(parseScene(SCENE))], [["checkout", "src/checkout/Checkout.kt"]]);
});
