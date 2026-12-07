---
ongoing_work_file: "A whiteboard beside the agent chat, drawn from a per-project visual grammar, carrying the review walkthrough. Empty when the board is adopted in a review walk or dropped."
rank: 111
---

# board

A whiteboard beside the agent chat, where napkin drawing becomes the conversation's main medium. Its first use is the review walkthrough (`review-walkthrough.work.md`). "Show me billing" draws that part of the code in its module's convention, with neighbours faded. Each diff hunk sits in its module's box, and a box grows to show its diff. "Next" moves the board to the next place, and the chat explains why the change is there.

## What holds

- **Surface:** a browser page filling the right half of a vertically split screen, the agent chat on the left. The web wins because one page serves Claude Code, OpenCode Desktop and JetBrains Air alike. A Claude Code mod pane, or drawing inside the chat, would be welcome but is not the target.
- **Whiteboard, not editor:** the whole page is one canvas, sketch-like (Excalidraw-ish) yet laid out by the grammar, animated between steps (camera pans and zooms, boxes appear, grow, step aside). The agent drives it. The user has only next, previous, and "navigate here" (a click on a place, sent to the agent). The scope is much bigger than a base-map viewer.
- **Grammar:** each project defines its own, not UML: its bounded contexts, which ones share a vertical slice, and a stable spatial layout. The project ships the rendering code. Each step, the agent writes only a few lines of *interface* (the text between agent and board), and those lines show that step and nothing else. Weaker OpenCode models have to manage this too.
- **Placement:** the agent places each module in a zone the grammar declares: a rough region, a wished point, never a grid cell. A solver nudges overlapping boxes apart; an open box pushes its neighbours aside. Later, on the same solver: rough coordinates as the agent's override, a little physics to settle things as meant, drag-and-drop by hand. The user's own way, to try: the main LLM draws an ASCII diagram, a fast sub-agent turns it into placement.
- **State:** a board section ("what is rendered now", never a log of moves) in the document the board serves: work file, study, plan, kaizen file or session notebook. A script reads the section and renders it. The board lives as long as that document does.
- **Return channel:** a message bus (files or something else). On Claude Code, `Monitor` watches it and wakes the agent.
- **Layout:** it puts the code where the team already sees it, to spare their spatial cognition. The order of authority, highest first:
  1. The team's own picture of its project: each project and module brings its visual grammar, including how its bounded contexts relate.
  2. The architecture sets which way the flow runs:
     - vertical slices sit side by side, across the flow; platforms go underneath
     - domains read Wardley-like inside one local context: core higher, supporting lower, platform under what it serves (clustering parked in `bc-clustering.work.md`); other modes in `12-layout-modes.md`
     - three-layer: top to bottom
     - pipeline, ETL: left to right
     - ACL (anti-corruption layer): follows what it translates, from one brick to the next
     - hexagon: left to right, along the flow
     - onion: fits whatever is local
  3. Zoomed into one layer:
     - peer services are parallel lanes, stacked
     - a service handing off to another stays at the same level
     - a utility or implementation detail folds under its user, Wardley-like: folding under is the abstraction ladder
     - an isolated domain (FCIS, functional core / imperative shell): application, domain, then SPI, left to right
  - Geography is stable but yielding: neighbours move out of the way when something is inserted, and an appended step may shift what is placed, kept close enough for proprioception.
  - Genericity comes from reuse, the number of consumers, never a fixed position: supporting turns generic, then platform, as it gets reused.
- **Spatialization memory** (part of the future skill): when a team corrects where something sits, the result is recorded, where things go, never the process or how it was reached. A correction must not come back up.
  - In doubt, ask whether the correction holds for this time or for good.
  - Where it is recorded is chosen per project at setup: either inlined where relevant (the CLAUDE.md of the right folder, a README, a small dedicated file per folder), read only when relevant; or one file in the project's `.claude` directory.
  - A project not yet set up: ask before running.
- **Setup wizard:** installing the skill in a new project starts with a short wizard; short is essential. The team picks among the main layout decisions, each shown as visual proposals side by side ("this visual or that one?"), drawn from `12-layout-modes.md`. Further customization is offered, never imposed.
- **Claude Code mod facts** (demo in `/private/tmp/claude/board-demo/`, lost on restart):
  - The pane sits beside the transcript only in fullscreen rendering at ≥110 columns.
  - A `Box` takes no click. Only buttons and hotkeys do, and a hotkey shows only on a plain button.
  - `claude plugin test` mounts the drawn tree and catches refusals that `validate` misses.

## Material

`scratch/board-grammar/` (git-ignored):
- `00-brief.md`: the idea as briefed.
- `01`–`10`: 143 brainstormed ideas, one angle per file.
- `11-index.md`: the ideas in 10 clusters, with 20 open decisions and 2 pins. Unranked.
- `12-layout-modes.md`: alternative layout modes the setup wizard can propose.
- `proto/`: the whiteboard prototype, its own git repo, one commit per increment (`open scratch/board-grammar/proto/index.html`; `#0` or no hash is the map, `#3` opens step 3, `#3f` its file, `#3m`/`#3c` a context box's menu/code). A click test drives real clicks: `node clicks.mjs` in `/private/tmp/claude/board-cdp/` (lost on restart). The page is a full-window canvas in plain SVG, styled only by CSS classes. The agent writes `scene.js` (its header documents the syntax), and the page re-reads it every second. `grammar.js` stands for the team's grammar: zones as rough wished points, the flow direction. Its scene is a mock review walk: tax pulled out of checkout. `files.js` stands in for git: each file whole, in diff form (checkout and invoicing ~280 lines).
  - The agent brings modules in one at a time: `name : zone [lane L] [under M] role ~ symbol`, or `name @ x,y` to override. Role is heart (where the change means something, blue-tinted card), ripple (changed because of it, light blue border) or context (unchanged, dashed grey). Wishes come from zone and lane; `solve()` nudges overlapping boxes and labels apart.
  - The walk opens on the map: every module in view, nothing open. Each step puts one numbered chip on the box it opens (checkout carries 1 and 4). A chip click goes to its step, a box click to its first step, a context box opens its menu; `M` or the map button goes back to the map.
  - Look: warm paper with a dot grid, white rounded cards, amber for "look here" (new box glow, current chip).
  - Links only as written: `from > to [: label]`. The label reminds a reader of the idea, naming the part the change touches: one call site, the function's name; a domain verb when it says it better; a plain use in many places, no label. Labels are bodies the solver nudges, links curves through them.
  - `open name` with the core lines: the box shows only that core; a `⤢ N lines` button opens the whole file, GitHub style, scrolled to the core (found by matching, no line numbers). A close-up frames the open box with the boxes it links to.
  - A click on a context box opens a menu inside it; `show code` opens the file on the agent's `~ symbol`.
  - Code everywhere is GitHub style: syntax colours, red/green line backgrounds, the changed words of a paired -/+ line marked darker.


## Steps

- [ ] The user judges the navigation and the look. Open doubts: a click on the open box at step 4 jumps back to step 1 (staying put may be better); on step 1 the new checkout box shows no amber glow.
- [ ] Mission brief: each change a red dot, a leader line out to a panel holding its short explanation; next shows where things happened and labels them. First version: every pin on the map with its title only; a click on one goes to its detail.
- [ ] Install on a real project, OpenCode: a hand-run setup (how the project works, where the code is) writes its grammar; starting a review walk generates the page from it.
- [ ] Route line: a faint dotted line through the chips in step order, Tube-like.
- [ ] Crowded links, undecided whether worth it: in a crowded scene links cross each other and pass behind boxes, a short link runs through its label, links into one box fan out near-parallel.
- [ ] Look, the user picks from proposals:
  - Red for the real heart.
  - A dark mode.
  - A label's text sits on its line with no background; the focus highlight hides the arrowhead into the focused box.
- [ ] Miro-like navigation: drag to move around the board, zoom in and out "depending on the size of the stuff". Next/prev still moves the camera.
- [ ] Interaction mode:
  - Click a place on the board to point at it or validate it, sent to the agent.
  - `ask why` in a context box's menu: the click (module, symbol) goes on the message bus, `Monitor` wakes the agent, which answers in the chat and may rewrite `scene.js`.
  - Semantic zoom in and out of abstraction layers, inspired by C4 but without its fixed levels.
  - Folded file (GitHub's collapsed text, unfolded in place on the board), the user's other option, untried.
- [ ] Take in the user's notes from the OpenCode plugin docs (panels, browser), then close the idea dump.
- [ ] Sort `11-index.md` with the user, starting with the 20 open decisions. Bring each cluster or decision into the chat; the user doesn't open the files.
