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
- **State:** a board section ("what is rendered now", never a log of moves) in the document the board serves: work file, study, plan, kaizen file or session notebook. A script reads the section and renders it. The board lives as long as that document does.
- **Return channel:** a message bus (files or something else). On Claude Code, `Monitor` watches it and wakes the agent.
- **Base map:**
  - The vertical axis runs Wardley-like, core on top, what serves it below. The horizontal axis has no meaning.
  - Genericity comes from reuse: the number of consumers. It is never a row, zone or position. Supporting turns generic, then platform, as it gets reused (platform emergence).
  - Geography is stable but yielding: neighbours move out of the way when something is inserted.
  - "Core downtown" stays as an alternative view, still undecided.
- **Claude Code mod facts** (demo in `/private/tmp/claude/board-demo/`, lost on restart):
  - The pane sits beside the transcript only in fullscreen rendering at ≥110 columns.
  - A `Box` takes no click. Only buttons and hotkeys do, and a hotkey shows only on a plain button.
  - `claude plugin test` mounts the drawn tree and catches refusals that `validate` misses.

## Material

`scratch/board-grammar/` (git-ignored):
- `00-brief.md`: the idea as briefed.
- `01`–`10`: 143 brainstormed ideas, one angle per file.
- `11-index.md`: the ideas in 10 clusters, with 20 open decisions and 2 pins. Unranked.
- `proto/`: the whiteboard prototype (`open scratch/board-grammar/proto/index.html`; `#3` opens step 3, `#3f` its file, `#3m`/`#3c` a context box's menu/code). The page is a full-window canvas in plain SVG, styled only by CSS classes. The agent writes `scene.js`, and the page re-reads it every second. Its scene is a mock review walk: tax pulled out of checkout. `files.js` stands in for git: each file whole, in diff form (checkout and invoicing ~280 lines).
  - The agent brings modules in one at a time: `name : depth role ~ symbol`. Role is heart (where the change means something, strong blue), ripple (changed because of it, light blue) or context (unchanged, dashed grey).
  - Links only as written, each with its sentence: `from > to : what goes along`. No link without a label.
  - `open name` with the core lines: the box shows only that core; a `⤢ N lines` button opens the whole file, GitHub style, scrolled to the core (found by matching, no line numbers).
  - A click on a context box opens a menu inside it; `show code` opens the file on the agent's `~ symbol`.
  - Code everywhere is GitHub style: syntax colours, red/green line backgrounds, the changed words of a paired -/+ line marked darker.


## Steps

- [ ] Walk large code in `proto/`: built (see Material), the user judges the look. Open: link labels collide and sit on row guides, a link crosses a box (step 5); folded-file option A (unfold in place on the board) untried; `ask why` on context boxes needs the return channel. The agent checks renders with headless Chrome (`--headless=new --screenshot`, `--virtual-time-budget`). ← next
- [ ] Interaction mode, once the layout is approved: click a place on the board to point at it or validate it (sent to the agent), and a semantic zoom in and out of abstraction layers, inspired by C4 but without its fixed levels.
- [ ] Take in the user's notes from the OpenCode plugin docs (panels, browser), then close the idea dump.
- [ ] Sort `11-index.md` with the user, starting with the 20 open decisions. Bring each cluster or decision into the chat; the user doesn't open the files.

