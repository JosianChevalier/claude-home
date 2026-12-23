---
tags: [sedimented-doctrine, workflow, planning, probe-sense-respond, feedback-loops]
---

# The development loop

**Thesis.** The backbone of development with agents, from an increment to its delivery: study, plan, implement (after Horthy), what is learnt going back up. The other practices attach to it.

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

What enters is an increment, the thinnest change worth something to someone (φbatch-slicing), or a small task agreed on the spot.

## Study: until it costs more than doing

What to do, and what could change it or the way: a doubt on feasibility, a hazard, a boundary of the model. A functional prototype answers the first, a technical spike the second (φprototypes-are-probes).

A question is studied while that costs less than doing it, getting it wrong included: value of information (Howard).

- Dear to undo: it shifts far left, however cheap to code.
- Cheap to get wrong: JUST DO IT (LaBeouf). What was forgotten, the loop brings back.

The design moves that line. A seam in the right place is an option (Baldwin & Clark): a wrong answer becomes cheap, so behaviour is validated first (φdomain-first-implementation) and the technical decision waits. Before a long study, look for that seam.

## Plan: carry the change, never break the system

A route in very small steps, each making the change easy or making the easy change (φmake-the-change-easy), under continuous delivery by default (φcontinuous-delivery). Value comes as early as possible, and taking a risk away is sometimes the value. The terrain redraws the route (φplanning-is-everything).

## Implement: the design goes on

The work is complex (Snowden), so the rest of the design is found here. A plan run mechanically is waterfall inside one task: every question has to be answered in the study.

The agent drives; the engineer steers and watches the domain code, where the model first shows its strain (φcontinuous-design, φcollaborative-production). Where the way forks, a spike on the spot.

## A discovery goes up to the level it contradicts

Absorbed lower, it turns into a workaround (φsystems-of-compensations). Columbus landed in America and called it Asia; Vespucci saw a new world, and it carries his name.

## Situated knowledge does the rest

The gates, how far to study, what to delegate are known where the work happens, and written in its mandate (φmandate). Any stage can be skipped, and a doubt leans toward action, small and controlled.

## Related

- How one step is walked, the terrain against the map: φmap-isnt-territory.
- Why the practices reinforce each other: φagentic-extreme-programming.
- The layers this file sits between: φthree-layer-harness.
