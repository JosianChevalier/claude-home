# The board

The canvas is a browser page beside the chat: the map drawn with boxes, the stop's code opened in its box. The agent writes two files, the page follows them.

## Prepare

After step 8 of the preparation, before the opening turn:

1. **Start the board.** From the repository's root, in the background, on the walk's directory:

       node <this skill's directory>/board/serve.mjs --base <ref> --walk <the walk's directory>

   `<ref>` is what the change is compared to: `HEAD`, the default, for uncommitted work; the branch's base for a branch. It prints the page's URL and the paths of the two files you write, the scene and the step. Open the URL in the reviewer's browser (`open`, `xdg-open`) and ask them to put it beside the chat.
2. **Write the scene**: The scene, below. One step per stop, in route order, so stop 4 is step 4.
3. **Look at the board's map once** (ask the reviewer when you cannot see it): a box with no `⤢` button has a wrong path.

A walk reopened from another session: start the board on its directory the same way; the scene and the step are already there.

## At each turn

```
 the opening turn, m    write 0 in the step file: the map
 a stop                 write the stop's number: the board moves there and opens the code
```

With the board open, the chat holds the console only. The reviewer may also move on the board by themselves (a click, the arrow keys); the chat follows only what they type.

## The scene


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
