---
tags: [sedimented-doctrine, workflow, planning, probe-sense-respond, feedback-loops]
---

# The development loop

**Thesis.** What we prescribe to develop software with agents, and why: every change is a bet, taken through study, plan and implementation (after Horthy), and what is learnt on the way goes back up to the level it contradicts.

```
        one increment
              │
              ▼
 ┌──────▶  STUDY       strategic design: where to, a way there
 │            │  a way can be seen
 │            ▼
 │  ┌───▶  PLAN        the way, in steps
 │  │         │
 │  │         ▼
 │  │      IMPLEMENT   one step, tactical design  ◀──┐
 │  │         │                                      │
 │  │         ▼                                      │
 │  │      what did it teach?                        │
 │  │         ├── as expected ───────────────────────┘
 │  └─────────┤   the way is wrong
 └────────────┘   the destination is in question
```

## One increment at a time

The thinnest change worth something to someone, cut before the loop starts. A small task agreed on the spot enters the same way.

**Why.** Its worth is a hypothesis, and only its use settles it (φbatch-slicing).

## Study: strategic design ahead

The terrain from above: the destination, the hazards, the boundaries of our model, a way through. The study goes inside the model where something there has to be defined first. A functional prototype tests whether the destination is worth reaching; a technical spike explores a fork, where no way shows or too many do (φprototypes-are-probes).

**Why.** Every later step inherits a wrong destination or a wrong boundary. **Why no more.** Past the point where moving teaches more than studying, the study decides without the code that would have informed it: waterfall.

## Plan: a route, not a script

Steps toward the destination, redrawn as the terrain shows.

**Why.** The plan is made before the learning it is for (φplanning-is-everything).

## Implement: tactical design on the way

Each step makes the change easy, then makes the easy change (φmake-the-change-easy), and leaves the software deliverable (φcontinuous-delivery). The agent drives, the engineer steers and watches the domain code. A fork found on the way is spiked on the spot.

**Why.** The domain code is where the model first shows its strain, and only someone holding the model can feel it (φcontinuous-design, φcollaborative-production).

## What is learnt goes back up

As expected, the next step. The way is wrong, the plan is redrawn. The destination is in question, back to the study: an opportunity to understand before it changes anything. Columbus landed in America and called it Asia; Vespucci saw a new world, and it carries his name.

**Why.** Absorbed too low, a discovery turns into a workaround, and the next step is built on it (φsystems-of-compensations).

## What each context sets

Which hazards are gates, how far the study goes, what is delegated: each context writes them in its mandate (φmandate). Any stage can be skipped, and a doubt leans toward action, small and controlled.

**Why.** The loop holds from one context to the next; its exact heuristics do not.

## Related

- How one step is walked, the terrain against the map: φmap-isnt-territory.
- Why the practices reinforce each other: φagentic-extreme-programming.
- The layers this file sits between: φthree-layer-harness.
