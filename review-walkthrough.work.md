---
ongoing_work_file: "The review-walkthrough skill migrated from old-claude/ to skills/, written from the validated mocks below. Empty when the skill lands, old-claude/skills/review-walkthrough/ is gone and the mapping row is written in sync-repo.work.md."
rank: 1
---

# review-walkthrough

Migration of `old-claude/skills/review-walkthrough/SKILL.md`, ahead of the 3.4 order of `sync-repo.work.md`. MO there: a skill is written from mocks validated in chat. The mocks are validated; what is left is below.

## Steps

- [ ] Two depths in one skill. Regular, the default: only where the domain's friction reaches the reviewer, for metis to work on it (φtransmission-belt, φ4e-cognition): the model, the public APIs, the places that force a thought; the rest trusted and folded. Deep, on request: every hunk. The README: a repository can set the depth per folder. **← current**
- [ ] Issue 6: the old skill reads the change against "the target (plan stage)"; plans (`write-plan`, `mob-from-plan`) are still in `old-claude/`. What the walk reads the change against when there is no plan.
- [ ] Write the skill from the mocks: doctrine, then know-how; the README below beside it, never linked from SKILL.md. Description kept as is: `Trigger: review, walkthrough, what moved, what should I compare. NOT exhaustive review or study.` Rationale footer: φwalkthrough-narrative, φembodied-navigation, φzoom-levels, φmechanical-refactoring, φtransmission-belt, φkairos-gates.
- [ ] A renderer for the frames, waiting on `diff-mod.work.md`: a mod reads the walk's file and draws the map coloured (folded places dimmed), either in a pane beside the chat (hook `ui.render`, `$.ui.invalidate`, ≤45% width) or by redrawing each reply (hook `ui.render` on `AssistantMessage`, the diff-mod spike's road). Docs: code.claude.com/docs/en/plugins/mods/{overview,interface,reference}.md. Open with it, in step 5: does a folded place stay on the map, dimmed?
- [ ] Probe: fresh sub-agents walk a real commit with the skill; judged against the mocks.
- [ ] `old-claude/skills/mob-from-plan` points at the old skill's opening turn: repoint at its migration.
- [ ] Mapping row in `sync-repo.work.md`, old folder deleted, this file deleted.
- Regular depth reads by kind of complexity. Essential (the domain, Brooks): shown, unless a part is really not needed. Accidental (self-inflicted): shown, to catch it before it causes problems. Obligatory (what any real system carries: persistence, HTTP, serialization; a colleague's term, no published source, defined here): folded while simple. Deciding when obligatory complexity is not simple is the hard part: the heuristics grow over time.
- Later: a web view per review, scrolled, a mini-map, deeper and back.
- Later, a gemba: a script rolls a die, and X% of walks show one folded area deeper, near what changed, so the reviewer stays in touch with it. Through a story, the reviewer picks one area to keep an eye on, usually the domain. Ideas on keeping control of the code: φconversation-as-interface (going to see), φ4e-cognition.

## Decided

- The reviewer loads no philosophy file: the know-how distills the why itself. Without it the agent applies the how without contextual intelligence: it must know the walk is embodied thinking and navigation, position felt, the reviewer moving through a space. A line of the old skill stays, as an action, where a current model still slips: it tells the change in file order, drops the hunk that fits no story, tidies the snippet, smooths the doubt.
- Kept from the old know-how: each hunk on exactly one stop, safe moves in one closing glance stop; GLANCE / READ tags; stops addressed by concept, locators on request; navigation next, number, back, map, next resuming at the first unvisited stop after a detour. No ledger at the end: the diff is in the IDE.
- A doctrine line still gets its know-how, prescriptive, with examples: a weak model cannot apply a principle. The verbatim snippet first: GPT does not keep code verbatim unprompted.
- The map, route, ledger and visited stops live in a dedicated private file, as `kaizen`'s (`skills/kaizen/scripts/grab-kaizen-file.sh`), not the notebook.
- The know-how carries the why of each doctrine line, distilled: the cliff (a map omits detail, never a hazard) for doubt showing; embodied navigation for the place that stays.
- Doctrine lines are plain statements, each with a little detail; no aphorism forced. The know-how is prescriptive, with many examples: it is written for a weak model.
- "Stop" replaces "beat": the user's mocks speak of places and stops.
- `back (b)` returns to the stop we came from, not the previous one on the route.
- The markers show where the neighbours are; moving is n, b, a number, m. A keyboard has no arrow characters to type.
- Base convention of the visual grammar, in two levels. First, in general: the code's flow runs left to right; top to bottom is abstraction, deeper below, or aside (several flows impacted, several use cases, a branch); the map says which. Second, the architecture's usual drawing places the parts (a hexagon: driving left, driven right, domain at the core; layers, top down or bottom up; an onion, the core at the centre); within a part, the first level holds. The know-how gives one example per architecture, the same change drawn in each.

## Doctrine

Validated. Sources: φwalkthrough-narrative, φembodied-navigation, φdomain-first-implementation, φzoom-levels.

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

## README, validated

````markdown
# review-walkthrough

A code review walked as a place. The agent that wrote the change guides a human through it on a map: each part of the change has a position, and the human moves between positions. It relies on embodied cognition: people find their way through a space better than through a list of files, and a place that keeps its position is recognised instead of read.

## Adapting it

Copy the skill and edit the copy. There is no override file: the skill is one whole, read whole.

### Your spatial convention: the main change

The map follows a base convention: the code's flow left to right, abstraction top to bottom, the parts placed as the architecture is usually drawn (hexagon, layers, onion). Write yours into the copy: where each bounded context, layer or module sits, and what goes left, right, or deeper.

- Write it for the team. Align it with the diagrams the team already draws, so the map matches the picture already in their heads.
- Agent doing the adaptation: when in doubt, ask the human how they picture their code and which diagrams they use. Never guess a convention.

### Depth

As written, the skill walks every hunk. Make it shallower or deeper: say what is consequential and deserves a human's eyes, what gets a glance or is skipped (generated code, formatting, mechanical renames), how deep each kind is read, and by which heuristics.
````

## Validated mocks

Made-up change with a domain heart, "an unpaid order can no longer ship". A first try on a real commit (`3b36f7d`, private TMPDIR for OpenCode) misled: its heart was also its entry point, so the walk looked like code flow.

### Opening turn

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

Why:

- The diagram takes the architecture's shape, a hexagon when hexagonal: driving left, driven right, domain at the core. Each stop only its number and name, so stops stay small and easy to see; links when they help.
- Under the rule, the list in route order, one line each: number, name, what it holds. It says what we are reviewing.
- The route starts at ★, the heart, not at the entry point.
- Verdict, then the whole-change ⚠, before the first stop.

### A stop

Stop 4, reached by typing `4` from stop 1.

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

A row with a `payment_id` becomes a `Payment`; without one, the order is unpaid.

⚠ **Every order paid before V42 comes back unpaid and can't ship.** `paid` is dropped, and nothing copies it into `payment_id`.

`✔ 1  ○ 2  ○ 3  📍 4  ○ 5`

back (b): 1 Order aggregate
next (n): 2 ShipOrder
map (m)
````

Why:

- A split screen, as in old games and strategy games: the canvas on top, the console under the rule. Top or bottom for the text, the user does not mind.
- The canvas uses the space: the code at the centre, as the character on screen, and the other stops as markers at the edges, each in its direction, as off-screen markers in a video game. Few drawn lines; boxes and frames were rejected.
- The code in highlighted `diff` blocks: one plain block for the whole frame renders in one colour and the user cannot project into it.
- A marker above or below is centred: markdown strips leading spaces, so the padding is the Braille blank, U+2800. Left and right markers go on the top or bottom line, the agent's choice: a marker between two code blocks breaks the canvas.
- A marker carries a short name and, when it helps, why the link: "the payment it stores".
- The console: the stop's verdict as its title, the tag, what the code cannot say, ⚠ with its reason.
- The pagination is both progress and jump menu: ✔ visited, 📍 here, ○ left. 📍 is kept: Unicode has no teardrop pin.
- One control per line, each named by where it leads. Back is the stop we came from.
- A blank line before each `---`: without it the line above turns into a heading.

