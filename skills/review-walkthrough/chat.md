# The chat canvas

The canvas is drawn in the chat, above a `---` rule; the console is under it. A split screen, as in old strategy games: the map at the opening, then at each stop the code at the centre and the other stops as markers at its edges, each in its direction on the map, as off-screen markers in a video game.

## Prepare

After step 8 of the preparation, before the opening turn: **draw the map once in the walk's file**, in the architecture's shape, each stop only its number and its name. The map at the opening turn, at `m`, and every marker's direction are read from it: a map redrawn from memory drifts, and the markers point the wrong way.

## At each turn

The opening turn and `m`: the map from the walk's file, then the console.

````markdown
```
                           ___________________________
                          /                           \
                         /        2  ShipOrder         \
  3  REST API ────────▶ <              │                > ──▶  4  Postgres
                         \        1  Order ★           /
                          \___________________________/

                               5  Renames · glance
```

---

1. ★ **Order aggregate**: `paid: Boolean` becomes `payment: Payment?`; `ship()` refuses an unpaid order
…
````

A stop: the code at the centre, the neighbouring stops as markers at the edges, then the console.

````markdown
← 2 ShipOrder · ← 3 REST API

```diff
 // PostgresOrderRepository
-    paid = row.getBoolean("paid"),
+    payment = row.getString("payment_id")?.let { Payment(PaymentId(it), row.getInstant("paid_at")) },
```

```sql
-- V42__order_payment.sql
ALTER TABLE orders ADD COLUMN payment_id text, ADD COLUMN paid_at timestamptz;
ALTER TABLE orders DROP COLUMN paid;
```

↙ 1 Order ★ ✔⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀▼ 5 Renames · markPaid → pay

---

**Stop 4 of 5 · The repository stores the payment instead of the flag.** Read it.
…
````

- The code is copied from the file, character for character, cut down to the smallest part that carries the stop. Cutting is allowed, rewording is not: no renamed variable, no fixed indentation, no comment added inside it.
- Each piece of code in its own highlighted block, `diff` for a change, the language otherwise; the file or class named in a first comment line.
- A marker carries the stop's number, a short name, ✔ once visited and, when it helps, why the two are linked. Left and right markers share the top or the bottom line; a marker never goes between two code blocks.
- Markdown strips leading spaces: a marker is pushed to the right with Braille blanks (U+2800), never with spaces.
- A blank line before each `---`: without it the line above turns into a heading.
