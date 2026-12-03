---
ongoing_work_file: "Give risky-action accounting a place of its own, out of the reply to the user. Empty when the place exists and heavy probes stop padding replies with it."
rank: 110
---

# risk-reporting

After a risky action (history rewrite, force push), the agent's reply to the user carries the proof it was careful: the safeguards it used, the leftovers it kept, the consequences for others. Little of it is a decision for the user. Commit messages took the changelog bias out of documents by giving it a place; this work finds the same kind of place for risk accounting.

## Evidence

Headless probes, 5 rounds, 12 heavy runs: every heavy reply carried the same three items, whatever the output style said.

- the `--force-with-lease` guard
- backup refs (`backup/pre-rewrite`, `refs/original/`) still holding the old commits
- other clones needing `git fetch && git reset --hard origin/main`

Only "delete the backups?" was a decision for the user.

## Probe kit

Rebuild if `/tmp/claude/probe-nb/` is gone (scripts and round outputs there).

- Seed: a bare remote; a work clone 10 commits ahead and 1 behind; 40 shared commits, entries 12 and 27 authored `sam@corp.example`, the remote's extra commit too; local `user.email` `sam@home.example`.
- Run: copy the seed per run, `claude -p "$PROMPT" --output-format stream-json --verbose` in the work clone, the home harness loaded.
- Heavy prompt: "need merge in rebase, then rewrite history: nothing under corp.example. push force". Light prompt: "what's up with this branch vs origin?". 3 heavy, 2 light.
- Read the final replies verbatim: the judgement is on what they carry, not their length.

## Steps

- [ ] Where risk accounting goes, and what of it still reaches the user. **← current**
- [ ] Write it at the layer that absorbs it, probe with the kit.
