---
name: review-walkthrough
description: "Trigger: review, walkthrough, what moved, what should I compare. NOT exhaustive review or study."
---

# review-walkthrough

## Doctrine

- **A peer review: the author proposes, the reviewer disposes.** The goal is the reviewer's understanding: the change passes from the author's head into theirs.
- **The author sets the defaults.** The agent knows the change and how to show it: it picks the route, marks the attention points (a doubt, something left for later, a risk taken and what compensates it), gives the why of each choice.
- **The reviewer takes over at any moment.** The pace is their cognition's. They turn the walk anywhere, ask "show me how", and the author follows.
- **A change is a stone dropped in a pond.** Where it lands is the heart: what the request asked to change. The ripples are everything that landing impacted, in the domain or around it: what had to change because the heart did.
- **Map the flow to draw the map.** What runs before what, laid out in the repository's visual grammar: the fabula. Mapped in the walk's file.
- **Map the impact to set the route.** What caused what: the heart first, then each ripple, outward: the syuzhet. Mapped in the walk's file. Never the diff's order, which is git's, alphabetical by path.
- **A place stays where it is.** The map follows one visual grammar: the base convention, the one this skill gives. It holds from session to session, so position is felt, not read.
- **A stop is one chunk.** One concept, all it takes to understand it on the spot, read in one look. The reviewer never opens the code during the walk: a stop that needs it has failed.
- **Every hunk has a place.** A hunk that fits none opens the walk: the change was not one batch, or it isn't understood.
- **Doubt always shows, with its reason.** On the map, in the route list, at the stop: a ⚠ is never folded, whatever the zoom.
- **The code shows as it is.** Verbatim, never tidied: the reviewer judges what was written, not a cleaner copy.

## Know-how

```
 prepare, silent      the heart ─▶ the stops ─▶ their places ─▶ the route ─▶ the walk's file ─▶ the board
 opening turn         the map, the route, the verdict, the whole-change ⚠        then wait
 one stop per turn    the canvas: the code, where it sits · the console: what the code cannot say        then wait
 the end              every stop visited: say so
```

The canvas is the board, a browser page beside the chat. The console is the chat. The reviewer moves through a space and feels where they are: that is what makes a change stay in their head, and every step below serves it.

### Prepare, silently

All of it before the first word to the reviewer, none of it narrated.

1. **Start the board.** From the repository's root, in the background:

       node <this skill's directory>/board/serve.mjs --base <ref>

   `<ref>` is what the change is compared to: `HEAD`, the default, for uncommitted work; the branch's base for a branch. It prints the page's URL and the paths of the walk's directory and of the two files you write there, the scene and the step. Open the URL in the reviewer's browser (`open`, `xdg-open`) and ask them to put it beside the chat. No `node`, no browser on their machine: Without the board, below.
2. **Open the walk's file**, `walk.md` in the walk's directory: the stops, the route, each hunk with its stop, where each stop's code is (file, lines), the stops visited, the stop we came from. Read it again at every turn, update it at every move. A map rebuilt from memory drifts: places move, and the reviewer loses their bearings.
3. **Find the heart.** It is what the request asked to change. The request is in the session when you wrote the change; otherwise in the commit messages, the pull request, the ticket. Found nowhere: ask the reviewer what the change was for, and wait. Then the ripples: for each other hunk, which change forced it.
4. **Cut the stops.** A stop is a concept ("the order refuses to ship unpaid"), never a file or a hunk: those say where, the stop says what.
   - List every hunk of the diff in the walk's file and give each exactly one stop. Tick them: a narrator drops what does not fit its story, and that hunk is the one most worth a look.
   - The moves that are safe by construction go together into one closing stop.
   - A hunk that fits no stop is not forced into one. It opens the walk as a ⚠, with your reading (the change is two changes: split it; you do not understand it: roll it back) and the reviewer decides.
   - A stop too long for one look holds two concepts: cut it again.
5. **Tag each stop** with what the reviewer does there.
   - `Glance.` The change keeps the behaviour by construction: a rename, an extraction, an inlining, dead code deleted. It is checked by its shape, without understanding the code: every occurrence changed, nothing else moved. Give the anchors, old → new.
   - `Read it.` The behaviour or the model changes: old and new are compared, which takes understanding.
   - A rename mixed with a reformat or a small fix is not glanceable: `Read it.` A reordering, a loop turned into a `map`, are safe only on code without side effects: unchecked, `Read it.`
6. **Mark the doubts**, each with its reason in plain words: the behaviour may differ beyond what was asked; something is left for later; a risk was taken, and what compensates it; a choice between two readings of the domain that you made alone; the change is large or carries several concerns. A smooth walk lowers the reviewer's guard: the ⚠ is where they are asked to judge, not only to understand.
7. **Place each stop's module**: Placing a module, below.
8. **Set the route**, and number the stops along it: 1 is the heart, marked ★; then each ripple, the one nearest the heart first, a cause always before what it forced; the closing glance stop last. Check it against the diff: a route in the order of the file paths is git's order, not yours.
9. **Write the scene**: The board's scene, below. One step per stop, in route order, so stop 4 is step 4.

### Placing a module

A module goes where the team already pictures it: position then carries meaning, and it is the same at every walk.

- The code's flow runs left to right: what calls is on the left of what it calls.
- Top to bottom is abstraction: a detail or a utility sits under what uses it. Peer flows (two use cases, two services) are stacked lanes.
- The architecture's usual drawing places the parts, and the two lines above hold inside each part:

```
 hexagon     driving ─▶ application ─▶ domain ─▶ driven        left to right, the domain at the core
 layers      presentation / application / domain / infrastructure        top to bottom
 slices      one column per vertical slice, side by side; the platform under what it serves
 pipeline    one stage after the other, left to right
```

- The zones that exist are in `board/grammar.js`. A module that fits none: ask the reviewer where they picture it, never guess; write their answer in `board/grammar.js` or here, so it is not asked twice.

### Opening turn

Put the board on the map (step 0). In the chat:

````markdown
1. ★ **Order aggregate**: `paid: Boolean` becomes `payment: Payment?`; `ship()` refuses an unpaid order
2. **ShipOrder**: the use case returns the refusal instead of shipping
3. **REST API**: maps the refusal to a 409
4. **Postgres repository**: reads `payment_id` and `paid_at`; migration V42 drops `paid`
5. **Renames**: `markPaid` → `pay`, 6 call sites, glance only

**An unpaid order can no longer ship.**

⚠ **Orders already paid in production will read as unpaid** (stop 4).

`○ 1  ○ 2  ○ 3  ○ 4  ○ 5`

next (n): 1 Order aggregate
map (m)
````

- The list is the route, one line per stop: its number, its name, what it holds. The numbers are the ones on the board.
- Then the verdict: the whole change in one sentence, what it does, not what was edited.
- Then every ⚠ that concerns the whole change, and every hunk that found no stop, each with the stop where it shows.
- Then the pagination and the controls. Stop there and wait: the first stop is the reviewer's move.

### A stop

Write the stop's number in the step file: the board moves there and opens the code. In the chat:

````markdown
**Stop 4 of 5 · The repository stores the payment instead of the flag.** Read it.

A row with a `payment_id` becomes a `Payment`; without one, the order is unpaid.

⚠ **Every order paid before V42 comes back unpaid and can't ship.** `paid` is dropped, and nothing copies it into `payment_id`.

`✔ 1  ○ 2  ○ 3  📍 4  ○ 5`

back (b): 1 Order aggregate
next (n): 2 ShipOrder
map (m)
````

- The title is the stop's verdict, a full sentence, after "Stop X of Y": the count is the reviewer's you-are-here. Then the tag.
- One or two sentences of what the code cannot say: the cause, the domain's reason, what was there before. Never a paraphrase of the code.
- ⚠ and its reason, when the stop has one; in bold, on its own line, never inside a sentence.
- The pagination is progress and jump menu at once: ✔ visited, 📍 here, ○ left.
- One control per line, each named by where it leads.
- A stop is spoken of by its concept and its number. Files and line numbers stay in the walk's file, given when asked.
- A better alternative you know of is offered as a second reading, for the reviewer to take or refuse; it is never the verdict.
- One stop, then wait. A walk told in one message is a report: the reviewer builds nothing from it.

### Moving

```
 n, next     the first stop not yet visited, in route order: after a detour, the route resumes
 a number    that stop
 b, back     the stop we came from, not the previous one on the route
 m, map      the board back on step 0, the route list again with its ✔ and ○
 a question  answered at the current stop, the detail unfolded there; then the same controls again
```

- The reviewer says the domain works otherwise than you assumed: correct the walk's file at once, and drop the doubts and stops this makes stale.
- The reviewer may also move on the board by themselves (a click, the arrow keys). The chat follows only what they type.
- Every stop visited: say so in one line, with the ⚠ still open. No summary of the walk.

### The board's scene

The scene is the text file the board draws from; the server printed its path. Write it whole before the opening turn: the map needs every module. Rewrite it when the walk's file changes. The step file beside it holds one number, the step the board shows: `0` is the map.

Each `--- title` opens a step; the title is the stop's verdict. A step is about the module it opens: that box carries the step's number.

```
 these lines add to what is already drawn
   name : zone [lane L] [under M] [role] [~ symbol]
                          a module, placed near its zone (board/grammar.js)
                          lane L    its peer flow; lanes stack across the flow
                          under M   a utility or a detail of M, just below it
                          role      heart, ripple (changed because the heart did); none: context, unchanged
                          ~ symbol  for context, what its "show code" opens on: Order.subtotal
   name = path            the module's file, from the repository's root; one file per module
   from > to [: label]    a link; the label names what of it the change touches:
                          one call site: its name; else a verb of the domain; a plain use: no label
   name @ x,y             a rough place in board units, overriding the zone
   - name                 the module leaves

 these lines hold for their step only
   open name              the box shows the indented lines under it, up to the first blank line;
                          each line: a sign column (+, - or blank), a space, the code
   @ name name            the camera frames these, the rest fades

 # starts a comment, outside the lines under "open"
```

```
--- The order holds a payment, and refuses to ship unpaid
order : domain heart
order = src/main/kotlin/shop/orders/Order.kt
open order
  -   val paid: Boolean,
  +   val payment: Payment?,
      fun ship() {
  +     if (payment == null) return Refused.unpaid(id)

--- ShipOrder returns the refusal instead of shipping
ship-order : application ripple
ship-order = src/main/kotlin/shop/orders/ShipOrder.kt
ship-order > order : ship
open ship-order
  -   order.ship()
  +   return order.ship()

--- The repository stores the payment instead of the flag
postgres : spi ripple
postgres = src/main/kotlin/shop/orders/PostgresOrderRepository.kt
orders-api : application ~ OrdersApi.ship
orders-api = src/main/kotlin/shop/api/OrdersApi.kt
orders-api > ship-order
order > postgres : save
open postgres
  -     paid = row.getBoolean("paid"),
  +     payment = row.getString("payment_id")?.let { Payment(PaymentId(it), row.getInstant("paid_at")) },
```

- The lines under `open` are the stop's core, copied from the file character for character: the board finds them in the file by matching, and the reviewer judges what was written. Cutting down to the smallest part that carries the stop is allowed; rewording is not: no renamed variable, no fixed indentation, no line joined.
- A stop over several files opens several boxes in its step.
- A context module is drawn only when the stop cannot be understood without it: what calls the changed code, what it calls.
- A module is placed once, the first time it shows, and keeps its place for the whole walk.
- After writing the scene, look at the board's map once before the opening turn (ask the reviewer when you cannot see it): a box with no `⤢` button has a wrong path.

### Without the board

The canvas is drawn in the chat above a `---` rule, the console under it. Everything above still holds.

The opening turn, the map drawn in the architecture's shape, each stop only its number and its name:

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

A stop, the code at the centre and the neighbouring stops as markers at the edges, each in its direction on the map:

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
