---
ongoing_work_file: "A plugin that redraws a change shown in the chat as a rich git diff, red and green, the changed words stronger inside the line; one for Claude Code, one for opencode. Empty when both are adopted and the writing rule's three diff lines are one."
rank: 106
---

# diff-mod

A change shown in the chat should read like a rich git diff: red and green, the changed words stronger inside the line. Strikethrough beats CriticMarkup and git word-diff visually; plain `+`/`-` colouring is refused. The road is a plugin that redraws the output.

The Claude Code spike, `hooks/register.tsx` in `/tmp/claude/diff-mod-spike/`, was lost in a restart: rebuild it from the notes below, outside `/tmp`. It worked on a sub-agent's report, colour codes read, no screen seen:

- The hook `ui.render` on `AssistantMessage` gets the reply's raw Markdown.
- The mod returns its own tree; the text around the diff goes through `<Markdown>`.
- Nested `Text` gives two backgrounds on one line.
- The colours are the theme's `diffAdded`, `diffRemoved`, `diffAddedWord`, `diffRemovedWord`.
- Word highlights only on a `-` line directly followed by a `+` line.
- The reply's Markdown is `e.props.text`. The theme also has `diffAddedDimmed` and `diffRemovedDimmed`. `claude plugin test` mounts the tree and catches refusals that `validate` misses.

To try it: `claude --plugin-dir <spike folder>` from a trusted folder. Docs: code.claude.com/docs/en/plugins/mods/{overview,interface,reference}.md.

- [ ] Rebuild the spike. ← next
- [ ] Look at the spike on a real screen: the look, the background width (text only), a reply still streaming, wrapped lines, several blocks, the alignment of a last one-line change.
- [ ] The opencode plugin.
- [ ] Once adopted, the three diff lines of the chat section of `output-styles/talk-like-a-map.md` become one: a change is shown in a `diff` block, the old line directly above the new one.
- [ ] To weigh: colouring headings only, through the same kind of mod.

