---
ongoing_work_file: "The review-walkthrough skill and its board, shipped as a kickstart for a first team demo. Empty when the questions below are answered, the skill is probed against a real change, and the old skill (old-claude/skills/review-walkthrough/) is gone."
rank: 1
---

# review-walkthrough

A review walked as a place: the chat is the console; the canvas is a browser board beside it, or drawn in the chat when no browser can be opened. The skill is installable as it stands (`README.md`); everything in it past the doctrine is a first draft, unprobed.

```
 SKILL.md     doctrine: validated          know-how: drafted, never run by an agent; a surface check sends to board.md or chat.md
 scripts/     grab-walk.sh: the walk's private directory, made or reopened, passed on in a handover as kaizen's file
 README.md    validated text + install and board sections, new
 board/       the prototype rebuilt as small modules; a kickstart, checked on a throwaway repository only
```

## Questions for the user

Each one names what the draft does today.

**The walk**

1. Board and chat together. Today: with the board open the chat holds the console only, no code. Should the code stay in the chat too?
2. What the walk reads the change against. Today: the request, from the session; else commits, pull request, ticket; else the reviewer is asked. Right order, right fallback?
3. Depth. Today: every hunk. The two depths (regular: only where the domain's friction reaches the reviewer; deep: every hunk) are not written. Is regular the default for the demo?
4. Wording never validated in a mock: the tags as `Glance.` / `Read it.`; a reordering or a loop-to-map is `Read it.` unless checked free of side effects; a better alternative offered as a second reading; the end of the walk as one line with the open ⚠.
5. Placing a module. Today: three lines of base convention and a four-row table (hexagon, layers, slices, pipeline). Decided earlier: one drawn example per architecture, the same change in each; the onion is missing. Still wanted, for the board or only for the chat canvas?

**The board**

6. Who moves the board. Today: the agent writes the stop's number in a step file and the page follows; the reviewer's own clicks and arrow keys move the board but never reach the chat. Good enough for the demo, until the return channel?
7. When the scene is written. Today: whole, before the opening turn, because the map needs every module. It was meant as a few lines per step, for weak models. Which gives?
8. What a module is. Today: one box, one file (`name = path`); a stop over several files opens several boxes. A file, a class, a bounded context?
9. Where a placement correction is kept (spatialization memory). Today: "in `board/grammar.js` or in SKILL.md", not chosen per project, no wizard.
10. JavaScript with JSDoc types, no build step, no dependency: kept over TypeScript so that a clone runs with `node` alone. Keep?
11. Dictation: "make it based on the utils that it will come" was read as "a skeleton each project adapts". Was it something else?
12. A file's content is fetched again only when the scene changes: an edit to the code during the walk leaves the whole-file sheet stale until reload. Fetch at every poll?
13. A wrong path in the scene shows only as a box without its `⤢` button, and a warning in the browser's console. Should the board say it on the box?
14. Limits met, to rank: a renamed file shows as all added; a binary file is not handled; comment forms (`//`, `/*`) and the end of a declaration (braces or indent) are Kotlin-shaped beyond `board/language.js`; a bad `--base` or a folder that is no repository ends in a Node stack trace.
15. `#3f`, `#3m`, `#3c` in the URL open a file sheet, a menu or a context box's code at load: kept from the prototype for headless screenshots. Keep?

## Steps

- [ ] The user answers the questions above. **← current**
- [ ] Probe: fresh sub-agents walk a real change with the skill, a weak model among them; judged against the examples in SKILL.md.
- [ ] Install on a real project, OpenCode included: a hand-run setup (how the project works, where the code is) writes its grammar.
- [ ] The two depths, and per-folder depth in the README. Regular reads by kind of complexity. Essential (the domain, Brooks): shown, unless a part is really not needed. Accidental (self-inflicted): shown, to catch it early. Obligatory (what any real system carries: persistence, HTTP, serialization; a colleague's term, no published source): folded while simple. Deciding when obligatory complexity is not simple is the hard part: the heuristics grow over time. A folded place: does it stay on the map, dimmed?
- [ ] Return channel: a click on the board (a place, `ask why` in a context box's menu) goes on a message bus; on Claude Code, `Monitor` wakes the agent, which answers in the chat and may rewrite the scene.
- [ ] Mission brief: each change a red dot, a leader line out to a panel holding its short explanation. First version: every pin on the map with its title only; a click goes to its detail.
- [ ] Route line: a faint dotted line through the chips in step order, Tube-like.
- [ ] Setup wizard, short: the team picks among the main layout decisions, each shown as visual proposals side by side; further customization offered, never imposed. A project not yet set up: ask before running.
- [ ] Spatialization memory: a team's correction of a place is recorded, the place and never how it was reached. In doubt, ask whether it holds for this time or for good. Where it is recorded is chosen per project at setup: inlined where relevant (a folder's CLAUDE.md, a README, a small file per folder) or one file in the project's `.claude` directory.
- [ ] Look, the user picks from proposals: red for the real heart; a dark mode; a label's text on its line with no background; the focus highlight hides the arrowhead into the focused box. Open doubt: the current step's box shows a pointer though a click on it stays put.
- [ ] Miro-like navigation: drag to move, zoom in and out; next and previous still move the camera. Semantic zoom through abstraction layers, C4-like without its fixed levels. A folded file unfolded in place, untried.
- [ ] Crowded links, undecided whether worth it: links cross and pass behind boxes, a short link runs through its label, links into one box fan out near-parallel.
- [ ] Placement beyond zones, on the same solver: rough coordinates as the agent's override, a little physics, drag-and-drop by hand. To try: the main model draws an ASCII diagram, a fast sub-agent turns it into placement.
- [ ] Harness only: `old-claude/skills/mob-from-plan` repointed at this skill's opening turn; the mapping row in `sync-repo.work.md`; `old-claude/skills/review-walkthrough/` deleted.
- Later: a gemba. A script rolls a die, and X% of walks show one folded area deeper, near what changed, so the reviewer stays in touch with it.
- Later: a pane surface, `pane.md`. The home version's surface check becomes: a browser? the board; else Claude Code? a pane; else the chat. The pane is a Claude Code mod beside the transcript (fullscreen rendering, ≥110 columns; a `Box` takes no click, only buttons and hotkeys; `claude plugin test` catches what `validate` misses). Each project copies the skill and adapts the check to its own surfaces.
- Later, harness-wide: a visualization as a companion file. A notebook, an ongoing work, a walk may have a visualization file beside it, not inside it, with the same life cycle: made with it, handed over with it, deleted with it. The walk's directory is the first case.

## What holds, not yet in the skill

- **Layout authority**, highest first, the source for the wizard and for "Placing a module":
  1. The team's own picture of its project, including how its bounded contexts relate.
  2. The architecture sets which way the flow runs: vertical slices side by side across the flow, platforms underneath; domains Wardley-like inside one context, core higher, supporting lower; three-layer top to bottom; pipeline left to right; an anti-corruption layer follows what it translates; hexagon left to right along the flow; onion fits whatever is local.
  3. Zoomed into one layer: peer services are stacked lanes; a service handing off to another stays level; a utility folds under its user; an isolated domain reads application, domain, SPI, left to right.
- Geography is stable but yielding: neighbours move aside on an insertion, kept close enough for proprioception. Genericity comes from the number of consumers, never from a fixed position.
- The surface is a browser page because one page serves Claude Code, OpenCode Desktop and JetBrains Air alike.
- The agent writes only the scene; the project ships the rendering code and the grammar.

## Material, harness only

`scratch/board-grammar/` (git-ignored): the brief, 143 brainstormed ideas in ten files, `11-index.md` with 20 open decisions still to sort with the user in chat, `12-layout-modes.md` for the wizard, and `proto/`, the prototype the board was rebuilt from, with its mock review.
