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
 │            │  the rest is cheaper to do than to study
 │            ▼
 │  ┌───▶  PLAN        the way, in small steps, each delivered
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

## Study: shift left until studying costs more than doing

What should we do? And what would change what we do, or how we go about it: a doubt on feasibility, a hazard, a boundary of our model? Those questions shift left, each until studying it costs more than doing it, getting it wrong included: a hazard cheap to code and dear to undo shifts far left. A functional prototype answers the first, a technical spike the second (φprototypes-are-probes).

Past that point, JUST DO IT (LaBeouf). Something will have been forgotten at times, and that is fine: the loop brings it back.

**Why.** An early answer is worth the work it saves, less what it costs to get: value of information (Howard). Once doing is the cheaper way to learn, studying only delays it. A design that makes a wrong answer cheap brings that point closer (φarchitecture-as-optionality).

## Plan: a route, not a script

How is the change carried, adding value as early as possible and never breaking the system? The route alternates making the change easy and making the easy change (φmake-the-change-easy), in very small steps, continuous delivery assumed by default (φcontinuous-delivery). What adds value soonest goes first, and taking a risk away is sometimes the value. The route is redrawn as the terrain shows.

**Why.** The work is complex (Snowden): the plan is made before the learning it is for (φplanning-is-everything). The common reading takes the plan for the decision and the implementation for its mechanical run; every question then has to be answered in the study, waterfall inside one task.

## Implement: the rest is designed on the way

The agent drives, the engineer steers and watches the domain code. Where the way forks, a spike on the spot.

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
