---
tags: [architecture, workflow, planning, hexagonal-architecture]
---

# Architecture as optionality

**Thesis.** Architecture buys options (Baldwin & Clark): where a wrong answer is made cheap, the question leaves the study and the decision waits for whoever knows more, at every stage of the loop.

```
 "Which database?", on a wiki

 SQL all through the code
   study   ████
   do      ██
   wrong   ████████████████████   rewrite the app
           ▶ keep studying

 behind one interface, a page saved and loaded
   study   ████
   do      ██
   wrong   █                      write one more adapter
           ▶ JUST DO IT
```

## The price of being wrong

A question is studied until studying it costs more than doing it, getting it wrong included (φdevelopment-loop). The last term is the one a design can move. So before a question gets a long study, another comes first: can the design make a wrong answer cheap?

An option has a price as well, the seam to write and to read. It is bought where being wrong would cost more.

## What it looks like in the loop

| Stage | The option | Its reference |
|---|---|---|
| Study | is spotted: what would let this wait? The answer to the question itself is worth little once it can | value of information (Howard) |
| Plan | orders the steps: behaviour validated first, technical decisions at the latest | last responsible moment (Poppendieck) |
| Implement | is bought, then used: the behaviour runs on the simplest adapter, and what it teaches makes the choice | dependency inversion (Martin) |

FitNesse, a wiki, went this way (Martin): the database was put off behind an interface while the wiki got built, pages went to flat files, and by the end no database was needed. Studied up front, the question would have been answered for nothing.

## Related

- The loop these stages belong to, and where a study ends: φdevelopment-loop.
- Behaviour validated on fakes, each exposure chosen for its feedback: φdomain-first-implementation.
- Why the plan keeps its options open: φplanning-is-everything.
