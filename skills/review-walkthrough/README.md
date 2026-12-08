# review-walkthrough

A code review walked as a place. The agent that wrote the change guides a human through it on a map: each part of the change has a position, and the human moves between positions. It relies on embodied cognition: people find their way through a space better than through a list of files, and a place that keeps its position is recognised instead of read.

```
 agent chat                          │  the board, a browser page
                                     │
 Stop 2 of 4 · checkout asks tax     │   application          domain
 Read it.                            │   ┌──────────────┐     ┌───────┐
 ⚠ the rate table is not versioned   │   │ checkout ①④ │────▶│ tax ② │
                                     │   │  - sum + vat │     └───────┘
 next (n): 3 invoicing               │   │  + tax.of(…) │
 map (m)                             │   └──────────────┘
```

## Installing it

Copy this folder to `.claude/skills/review-walkthrough/` in your repository. With `node` and a browser, a board opens beside the chat; without them, the walk is drawn in the chat. Nothing to install or build. Then ask the agent for a review walkthrough of a change.

## Adapting it

Copy the skill and edit the copy. There is no override file: the skill is one whole, read whole.

### Your spatial convention: the main change

The map follows a base convention: the code's flow left to right, abstraction top to bottom, the parts placed as the architecture is usually drawn (hexagon, layers, onion). Write yours into the copy, in two places:

- `board/grammar.js`: the zones of the board and the direction of the flow.
- `SKILL.md`, "Placing a module": where each bounded context, layer or module sits, and what goes left, right, or deeper.

- Write it for the team. Align it with the diagrams the team already draws, so the map matches the picture already in their heads.
- Agent doing the adaptation: when in doubt, ask the human how they picture their code and which diagrams they use. Never guess a convention.

### Depth

As written, the skill walks every hunk. Make it shallower or deeper: say what is consequential and deserves a human's eyes, what gets a glance or is skipped (generated code, formatting, mechanical renames), how deep each kind is read, and by which heuristics.

### The board

`board/` is a kickstart, meant to be changed: plain JavaScript, no dependency, `node --test` from the folder runs its tests. After `board/grammar.js`, the second file to adapt is `board/language.js`: the keywords of your language, Kotlin as shipped.
