---
ongoing_work_file: "The sweep sees only what git sees. Empty when list-work.sh lists tracked and untracked-not-ignored work files only, and the stray copy under jobs/ is deleted."
rank: 109
---

# sweep-git-aware

`skills/ongoing-work/scripts/list-work.sh` walks the filesystem, so it lists `*.work.md` that git ignores: Claude Code's runtime data under `~/.claude` (`jobs/`, `projects/`) shows in the harness backlog. Seen: `jobs/575c783f/tmp/slides.work.md`, a stale staging copy a background job of `~/Projects/formation-agentique` wrote to `$CLAUDE_JOB_DIR/tmp/` and `cp`'d into place; it comes out rank 1.

- [ ] `list-work.sh` takes its files from git: tracked plus untracked not ignored (`lean-files.work.md`, untracked today, still listed). **← current**
  - Open: a root that is not a git repository, what the sweep does there.
- [ ] Sweep `~/.claude`: the `jobs/` copy gone, every other item still there.
- [ ] Delete `jobs/575c783f/tmp/slides.work.md`.
