---
tags: [architecture, feedback-loops]
---

# Optionality

**Thesis.** An option is an abstraction at a seam (Baldwin & Clark), and a trade between two debts: a premium and the risk of drawing it wrong, against the coupling that spreads without it. It buys time, earlier feedback, and debt that stays where it was taken.

```
 two systems, two teams one day

 no line     A ≋≋≋≋≋≋≋≋≋≋≋ B        nothing paid today; they melt together
 soft line   A ─interface─▶ B        a direct call today, the network later
 hard line   A ──network──▶ B        paid in full today, right or wrong

 paid                                bought
 premium, always                     time
 risk, if drawn wrong                feedback and value sooner
                                     containment
```

## What is paid

The premium is the abstraction and its overhead, paid whether the option is used or not.

The risk is the wrong abstraction (Metz): the premium is paid and the code is still tied to what lies below, now through an indirection, which is worse than no abstraction. It weighs its chance times its damage (φbatch-size-economics), and each has its own handle.

- **The chance** follows what the line is drawn on, when, and how complex the thing is. Around the domain the seam is natural, and an abstraction that turns out inexact still points the right way; on known ground such as storage the shape is known beforehand (φchange-inertia). Drawn before its cases an abstraction is a guess; drawn after, it is read off them.
- **The damage** follows how hard the line is drawn. Decoupling has a price of its own and can be done wrong, so the soft line is an option on the split itself: the boundary is tried, played with, and moved back for the price of a refactoring. Drawn hard and wrong it is a distributed big ball of mud (Foote & Yoder), far dearer to untangle than no line at all.

## What is bought

- **Time.** The decision waits and a wrong answer stays cheap (φdevelopment-loop).
- **Feedback and value sooner.** Behind an abstracted infrastructure the product reaches stakeholders, then production, sometimes revenue (φdomain-first-implementation). Feedback is a good with a price even when nothing usable comes with it, value of information (Howard): other industries buy it as market studies, prototypes and customer studies.
- **Containment.** A debt taken on purpose stays cheap: behind the interface of a queue, a synchronous call costs a synchronous call, not the queueing system and its retries, and the caller never changes. Technical debt (Cunningham) bought this way stays where it was taken.

## Leaving it out is a debt too

Without the line coupling spreads by contagion: the modules melt together until the system can no longer be split. That is design debt, taken without being chosen. So the option is never weighed against zero: the abstraction chooses which debt is carried, and keeps it in one place.

## Related

- Where the study stops once a wrong answer is cheap: φdevelopment-loop.
- Where seams go, and the seam that keeps the coupling: φchange-inertia.
- The model first, each exposure taken for its feedback: φdomain-first-implementation.
- Risk and delay as holding costs: φbatch-size-economics.
