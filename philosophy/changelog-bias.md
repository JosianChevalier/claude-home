---
tags: [biases, artifacts, session-state, attractors]
---

# Changelog bias

**Thesis.** An agent writes down what it has finished, and what is written is read: the next context takes the record for a premise and brings the finished back. A file says what is left; the history goes to git, where nobody loads it.

```
 a matter is closed
        │
        ├─▶ recorded in the file ───▶ read by the next context ──▶ raised again,
        │   "done: X, because Y"      as a premise                 session after session
        │
        └─▶ recorded in the commit ─▶ loaded by nobody ──────────▶ the file holds what is left
```

## The agent archives by default

Whatever ends gets its record: a done section, a ticked item, a backlog line turned into what was done, the case with all its details. The habit is ours, engineers afraid of forgetting, learnt from the corpus. A team archives on purpose, an agent every time. Most of what was done need not stay auditable.

## A record does not stay in the past

A line in context pulls like any other, done or not (φattractors).

- **The closed comes back.** The record of a settled matter is a pink elephant (φattractors): the agent raises it again, the same inconsequential thing. Simple sabotage by the book (OSS, 1944).
- **The present drowns.** Ten stages done and one left read as ten parts past, one part present: the agent cannot weigh them apart, and the landscape designed for it is flat (φlevel-design).

## What is left, and git

A done line is removed, or rewritten as what remains. A stage done leaves at most one line, where the next stage needs it; a finding stays only where it changes the work ahead. The history goes in the commit message, and the file dies with the work (φsession-state-in-documents).

## Kept on purpose

- The done stages on a plan's map: position is state (φplanning-is-everything).
- Decision records, the one log: the agent reads their projection, never the log (φdecision-records).

## Related

- What is in context pulls what comes next: φattractors.
- The landscape, designed from where the agent stands: φlevel-design.
- State in the shortest store that outlives it: φsession-state-in-documents.
