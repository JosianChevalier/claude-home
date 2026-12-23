---
tags: [sedimented-doctrine, workflow, planning, probe-sense-respond, feedback-loops]
---

# The development loop

**Thesis.** What we prescribe to develop software with agents, and why: every change is a bet, taken through study, plan and implementation (after Horthy), and what is learnt on the way goes back up to the level it contradicts.

```
        one increment
              │
              ▼
 ┌──────▶  STUDY       what to do, what could change it
 │            │  the rest is mundane: go
 │            ▼
 │  ┌───▶  PLAN        the way, in steps
 │  │         │
 │  │         ▼
 │  │      IMPLEMENT   one step                   ◀──┐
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

## Study: what could change the work

What should we do? And what do we need to know first, because the answer would change what we do or how we go about it: a doubt on feasibility, a hazard, a boundary of our model? A functional prototype answers the first, a technical spike the second (φprototypes-are-probes).

The rest is mundane, or unlikely to cause trouble: we go. Something will have been forgotten at times, and that is fine: the loop brings it back.

**Why.** Knowing ahead is worth what it can change: value of information (Howard). Studying the rest delays the code that would have taught it.

## Plan: a route, not a script

Steps toward the destination, redrawn as the terrain shows.

**Why.** The plan is made before the learning it is for (φplanning-is-everything).

## Implement: the rest is designed on the way

Each step makes the change easy, then makes the easy change (φmake-the-change-easy), and leaves the software deliverable (φcontinuous-delivery). The agent drives, the engineer steers and watches the domain code. Where the way forks, a spike on the spot.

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
