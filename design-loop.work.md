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
- [ ] Ideas left after `optionality`, in no file:
  - User: the chance of a wrong abstraction also depends on the complexity; which way is unsaid.
  - User: the difficult part is not finding the target but defining the path to it. `make-the-change-easy`, Finding the path, holds the path through models that are not the target, not that it is the harder part.
  - Agent, not taken: tests constrain too, from outside and with holes (`continuous-design`); a technical choice made first leaks into the model (contamination, `model-expressions`) and weighs on it (`change-inertia`).
- [ ] Deferring decisions to the right places, the consequence of the ideas above and the answer to what must be fixed. ← next
  - User: overall the development loop fights an agent bias: the wrong question at the wrong time, everything settled before the information is there. Three things, the first two here:
    1. The timing of a decision, one idea. User: it stands apart from `optionality`, which holds what an option balances, and it is named the last responsible moment (Poppendieck); the option is one leaf of it. Agent: the triage is the test the term lacks, the moment otherwise known only in hindsight.
       - User: an option lowers the cost of waiting. On the critical path that cost is infinite, nothing moves; or it reads as the price of undoing the decision taken now. At the step that needs it, refusing both the decision and the stand-in leaves domain code that cannot run: no feedback, a big batch.
       - User: who buys an option. The agent alone on the classic cases, already settled: an indirect output (Meszaros) abstracted where the architecture isolates the domain, a port in a hexagonal architecture, a repository, though a port decides what is in the model and what is out. So is a low-level abstraction that is obvious and known, an HTTP call behind an object: asking it is harassment. Asked where it weighs too much on the design: strategic design, an early abstraction. Never built where nothing varies behind it: an interface used once, between two pieces already coupled, to read a field. Agent: that last one is speculative generality (Fowler). The heuristics are filled as cases come; with none, asked: too many questions at first, never a silent choice. Agent: the line runs between the settled case and the unsettled one, not along how far the option reaches.
       - Scouted: no philosophy file has deferring as its thesis. "Last responsible moment" stands once, bound to the stages of a plan (`planning-is-everything`); "defer" is one word with no criterion (`collaborative-production`); a rival reading of the ask is cheapest at the very start (`kairos-gates`).
    2. The triage of a question, three questions in order. User: the decision is timed exactly when the work needs it, the hard constraint; a question arrives whenever it is noticed; what the timing does not answer is managed. A question has no timing of its own: it comes like a random decay, or out of a stop, a breakdown; the timing of its decision is what it is anchored to, and says whether it is worth asking at all; the triage then says what is done with those that are. So 1 and 2 are one idea, the rule then what it leaves. Agent, unconfirmed: "breakdown" read as the tool ceasing to be transparent (Heidegger, Winograd & Flores).
       - Does the work in hand depend on the answer? User: what changes the design, or what is being done, is not deferred: it is asked at the branching. The answer is the decision, an option, after which the path brings the question back, or a later iteration of the same thing, accepted on purpose. Agent: "the work in hand depends on the answer" merges the user's two wordings, the branching and the change of design.
       - Else, will the path force it later? User: then nothing is said or asked: "which database?", the interface of a driving adapter, what sits in an adapter or what it orchestrates, a transactional outbox.
       - Else, is it of any consequence? User: none, it is dropped. A real one, noticed and forgotten otherwise (a concurrency case, an edge case, a domain fact that makes a later decision moot), is written where the current step keeps its state, as `rules/documents.md` places it: the notebook for a session, the study and then the plan it is carried into, the work file's document for the step. Whether it is also asked goes by its weight: a small one, a point of care or a quick choice between two, waits written; one that may change the design is asked at once; a large one that seems able to wait is, in doubt, asked. Agent: writing and asking are two independent moves, and the one asked at once is the first question again.
    3. The bias toward the complete specification: a file of its own in the series of biases, listed in `sync-repo.work.md`.
  - Open: where 1 and 2 go.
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
- [ ] Mechanisms. No live planning skill, `write-plan` is still in `old-claude/`. `study-making` calls the end of a study once doing costs less than the next probe; still to probe on a real session.
- [ ] Know-how, probed on: a clear mandate with ordinary uncertainty; an unresolved model choice; a fork needing evidence; a technical choice that can wait; an observation that breaks the mandate.
