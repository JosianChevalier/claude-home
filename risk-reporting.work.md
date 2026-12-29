---
ongoing_work_file: "Shape risky-action accounting in the reply: the hazards counted under the whole point, then each risk consequence first. Empty when heavy probes reply in that shape."
rank: 110
---

# risk-reporting

After a risky action (history rewrite, force push), the agent's reply to the user carries the proof it was careful: the safeguards it used, the leftovers it kept, the consequences for others. Little of it is a decision for the user. This work gives the reply a shape that keeps the risks and drops the proof.

## Shape

The hazards are counted just under the whole point, and each risk sits in its own part, its consequence as the ⚠ heading, the explanation under it. Written in `output-styles/talk-like-a-map.md`, section 2.

```
<the whole point, one sentence>
⚠ 2 points require follow-up cleanup
…
⚠ The other clones will break.
We have overridden main, so …

⚠ There are backups here.
I made them for …; I have not deleted them because …
```

A safeguard with no consequence for the user (the `--force-with-lease` guard) stays out.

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

- [ ] Probe the shape with the kit. **← current** Round 2, the hazards counted under the whole point: 1 of 3 heavy runs in shape; the guard kept in 2 (a bullet, a drawing). Candidate fix: name it, "goes unsaid in prose and in drawings (`--force-with-lease`)".
