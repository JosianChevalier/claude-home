---
tags: [architecture, feedback-loops]
---

# Optionality

**Thesis.** Where a commitment is heavy and what it serves is still moving, an abstraction with the lightest stand-in behind it is an option (Baldwin & Clark): being wrong costs a refactoring, going without costs the stand-in, and the heavy thing is paid once what it serves is stable.

```
      what depends on it, still moving
                  │
        ───── abstraction ─────          the premium
                  │
   now, a light stand-in     once stable, the heavy thing
   a call in process         the network between two services
   a store in memory         the database and its migrations
   a synchronous call        the queue and its retries
```

## What it makes cheap

- **Technical debt** (Cunningham), bought on purpose: the stand-in is the debt. It costs itself, sits in one place, and is repaid without the caller changing.
- **Design debt.** Without the line coupling spreads by contagion until the system can no longer be split: a debt nobody chose. Drawn from the start, the line lets nothing melt across it.
- **A wrong cut.** Decoupling has its own price and can be done wrong. Soft, the line is an option on the split itself: tried, and moved back for a refactoring. Hard and wrong it is a distributed big ball of mud (Foote & Yoder), dearer to untangle than no line.

Meanwhile the product runs on the stand-in and is exposed early (φdomain-first-implementation). Feedback has a price even when nothing usable comes with it: value of information (Howard).

## What it costs

The premium: the abstraction and its overhead.

The risk: the wrong abstraction (Metz), here at a seam: the premium paid and the code still coupled to what lies below, through an indirection. It is lower around the domain, where the seam is natural and an inexact abstraction still points the right way; on known ground such as storage; and once the cases have come.

## Related

- Where to cut, heavy from light, and the seam that keeps the coupling: φchange-inertia.
- A wrong answer made cheap ends the study: φdevelopment-loop.
- The model first, each exposure taken for its feedback: φdomain-first-implementation.
