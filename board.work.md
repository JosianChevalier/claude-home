---
ongoing_work_file: "A whiteboard beside the agent chat, drawn from a per-project visual grammar, carrying the review walkthrough. Empty when the board is adopted in a review walk or dropped."
rank: 111
---

# board

A whiteboard beside the agent chat, where napkin drawing becomes the conversation's main medium. Its first use is the review walkthrough (`review-walkthrough.work.md`). "Show me billing" draws that part of the code in its module's convention, with neighbours faded. Each diff hunk sits in its module's box, and a box grows to show its diff. "Next" moves the board to the next place, and the chat explains why the change is there.

## What holds

- **Hosts:** Claude Code and OpenCode, in Ghostty, OpenCode Desktop (which has a built-in browser and GUI plugins with panels), or a browser page beside any agent. The surface is still open.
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
- `proto/`: the base-map web prototype (`open scratch/board-grammar/proto/index.html`). Its text box takes lines in the format `name [: depth] [< consumer, …]`. It also has drag-to-pin, link/unlink, a toggle to the core-downtown view, and a "play platform emergence" button. Thresholds for the reuse labels sit at the top of `app.js`.

## Steps

- [ ] Iterate on the base map with the user in `proto/`. The user judges the look; the agent cannot see it. ← next
- [ ] Take in the user's notes from the OpenCode plugin docs (panels, browser), then close the idea dump.
- [ ] Sort `11-index.md` with the user, starting with the 20 open decisions. Bring each cluster or decision into the chat; the user doesn't open the files.
- [ ] Choose the surface: Claude Code pane, OpenCode panel, or browser page.
