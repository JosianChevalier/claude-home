---
ongoing_work_file: "How a work session learns: study, plan, implement, and the design loop above them. Empty when the philosophy, doctrine, mechanisms and know-how hold it and the branch is on main."
rank: 111
---

# design-loop

**What it must fix.** A session stayed far too long in study, asking questions that belonged several steps into the implementation of the plan. A rule against that one question would be tampering: the work session is what is being designed, studies and plans are its instruments.

```
 1 philosophy ← here ──▶ 2 doctrine ──▶ 3 mechanisms ──▶ 4 know-how, probed

 development-loop ──────┐
   └ epistemic actions  ├──▶ defer each decision to its place
 optionality ───────────┘
 the two loops, loosely tied to φmandate
```

One idea per session, one file per concept: `development-loop` prescribes, the others hold what it leans on. The user: the philosophy stays abstract and says so; there are gates, and each context may need to instantiate the exact heuristics and boundary conditions. The user's words are the source of the idea, not the wording: the agent formulates. "User" marks what they said; "agent" an inference they have not taken.

## 1. Philosophy

- [ ] `three-layer-harness` does not know doctrine sedimented into philosophy, the intermediate `development-loop` is tagged as (`sedimented-doctrine`).
- [ ] The cost of an option: drafted in `optionality`, not validated; once it is, `development-loop` points to it and the lines below go. ← next
  - User, an option is an abstraction at a seam, and a trade:
    - Paid: the premium, the abstraction and its overhead, always; the risk of the wrong abstraction, chance times damage: the premium paid and still tied to what is below, through an indirection.
    - The chance follows what it is drawn on, low around the domain, a natural seam, and on known ground such as storage; when, an abstraction drawn early against one drawn once the cases have come; and the complexity. The damage follows how hard it is drawn: decoupling has a price and can be done wrong, so an interface with a direct call is a small option on the split itself, to experiment and step back; the network comes later. Drawn hard and wrong, it is a distributed big ball of mud, far dearer to untangle than no line at all.
    - Bought: time, the decision waits; feedback and value sooner, feedback being a good with a price (market studies, industrial prototypes); containment, a chosen debt stays cheap (a direct call standing in for the network between two future microservices, or for a queue) and coupling does not spread.
    - Not buying is not free: the modules melt together, design debt, a system that cannot be split.
  - User, by an "ok" on the agent's wording, the rule under the examples: where a commitment is heavy and what it serves is still moving, abstract it and run the lightest stand-in behind; the heavy thing is paid once what it serves is stable. Well placed it lowers the price of technical debt, of design debt, and of a wrong cut.
  - Open: which way the complexity moves the chance of a wrong abstraction; out of the draft until answered.
  - At validation: `development-loop`, Study, gives up its sentence on the option and points to `optionality`.
  - Agent, taken loosely ("I guess it does work"): chance and damage as the two levers on the risk. Agent, not taken: prior art for the risk, the wrong abstraction (Metz), and for the premium, real options.
  - Held: why the model comes first and how the rest stays open, `domain-first-implementation`; what that changes in a study, `development-loop`.
  - Agent, not taken: tests constrain too, from outside and with holes (`continuous-design`); a technical choice made first leaks into the model (contamination, `model-expressions`) and weighs on it (`change-inertia`).
  - User: the difficult part is not finding the target but defining the path to it. `make-the-change-easy`, Finding the path, holds the path through models that are not the target, not that it is the harder part.
  - Prior art: value of information (Howard), taken by the user; real options (Baldwin & Clark), agent. BAPO (Bosch) shares the rationale of the model first and stays out of the files.
- [ ] Deferring decisions to the right places, the consequence of the ideas above and the answer to what must be fixed.
  - Agent: a question belongs to the step that needs its answer. `development-loop`, Study, may already be the whole answer: only what could change the work is asked ahead.
- [ ] The two loops, loosely tied to `mandate`.
  - User: the design loop is always the top one, cascade control (control engineering). The user is always on the execution loop, once the mandate is clear and the execution bounded; in or on is about the design loop.
  - User: the loops are fractal, like making the change easy and making the easy change; their relative size depends on the limit of the mandate we can give. A clear mandate is enough to enter execution.
  - User: the what and the how are fractal. A roadmap points to a distant dreamt future, a feature or large change to a capability, broken down into increments that each add a functional capability. All this is outside the agentic loop; one unit of work a stakeholder cares about, a card on the kanban board, enters it.
  - Agent: `batch-slicing` holds the increment and its steps, nothing above.
  - User: domain code falls on either side; the heuristic is that it needs clear expressions of the model.
  - Agent: `mandate` uses "in the loop" as a mode per task; its wording would follow. In cascade control the inner loop never contests its target, here model tensions climb.
  - Not Argyris' double loop, nor a loop that improves the workflows: both readings were refused.

## 2 to 4

- [ ] Doctrine, derived once the philosophy is validated.
- [ ] Mechanisms. No live planning skill, `write-plan` is still in `old-claude/`; agent's hypothesis: with nowhere to put later questions, the study absorbs them. `study-making` calls the end of a study once doing costs less than the next probe; still to probe on a real session.
- [ ] Know-how, probed on: a clear mandate with ordinary uncertainty; an unresolved model choice; a fork needing evidence; a technical choice that can wait; an observation that breaks the mandate.
