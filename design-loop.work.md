---
ongoing_work_file: "How a work session learns: study, plan, implement, and the design loop above them. Empty when the philosophy, doctrine, mechanisms and know-how hold it and the branch is on main."
rank: 111
---

# design-loop

The whole unit of work lives on the branch `claude/zealous-ptolemy-gp5lwf`, drafts included, and reaches `main` at the end: the user's exception to trunk-based.

**What it must fix.** A session stayed far too long in study, asking questions that belonged several steps into the implementation of the plan. A rule against that one question would be tampering: the work session is what is being designed, studies and plans are its instruments.

```
 1 philosophy ← here ──▶ 2 doctrine ──▶ 3 mechanisms ──▶ 4 know-how, probed

 study-plan-implement ──┐
   └ epistemic actions  ├──▶ defer each decision to its place
 optionality ───────────┘
 the two loops, loosely tied to φmandate
```

One idea per session, one file per concept: a single file for all of it was refused. The user: the philosophy stays abstract and says so; there are gates, and each context may need to instantiate the exact heuristics and boundary conditions. The user's words are the source of the idea, not the wording: the agent formulates. "User" marks what they said; "agent" an inference they have not taken.

## 1. Philosophy

- [ ] `study-plan-implement` as the high-level dev loop. ← next: the draft lists three stages and shows no loop; to redesign around the figure, the limit of ideation and the types of epistemic action inside it.
  - User: the core idea is the high-level dev loop, and it sits in a wider one, their delivery diagram (Shodo): business priorities → kanban backlog → software teaming → CI/CD pipeline → production → instrumentation → business priorities. A task is 1 or 2 days, done means running in production.
  - Agent: the dev loop is the inside of software teaming, a box the diagram leaves closed. Its returns: as expected, next step; the way is wrong, back to the plan; the destination is in question, back to the study; what the study cannot settle climbs to the priorities.
  - User: strategic design ahead, tactical design as we go, anything downstream as we go; strategy can be challenged at any time by what the territory shows. The study often needs the boundaries of the model, and may define how something works inside it.
  - Prior art told, not taken yet: Twin Peaks (Nuseibeh), the what and the how worked out together; satisficing (Simon), stopping at the first way that is good enough.
- [ ] Architecture as optionality; `sync-repo.work.md` already wants the file.
  - User: decisions pushed to the latest possible moment; behaviour validated before any technical decision, dependency inversion making it possible; the study stops at buying the optionality.
  - User: the difficult part is not finding the target but defining the path to it. `make-the-change-easy`, Finding the path, holds the path through models that are not the target, not that it is the harder part.
  - User: most difficult problems come from modeling, concurrency and sharding from aggregate boundaries. Held by `continuous-design`.
  - Prior art: value of information (Howard), taken by the user; real options (Baldwin & Clark), agent.
- [ ] Deferring decisions to the right places, the consequence of the ideas above and the answer to what must be fixed.
  - Agent: a question belongs to the step that needs its answer. Strategic ahead, tactical as we go may already be the whole answer.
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
- [ ] Mechanisms. No live planning skill, `write-plan` is still in `old-claude/`; agent's hypothesis: with nowhere to put later questions, the study absorbs them. `study-making` stops when a probe costs more than it saves, to compare with the limit above.
- [ ] Know-how, probed on: a clear mandate with ordinary uncertainty; an unresolved model choice; a fork needing evidence; a technical choice that can wait; an observation that breaks the mandate.
