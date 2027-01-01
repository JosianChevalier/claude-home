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
  - User: overall the development loop fights an agent bias: the wrong question at the wrong time, everything settled before the information is there.
  - User, the position: a decision is taken at its last responsible moment (Poppendieck), named and nothing more. What the user adds: until then it is not brought up; the loop brings it back when the functionality needs it, or never.
  - User, the exception: a deferred decision the work can pass by unseen is taken by omission. Doing nothing wins by default, and it is not the right answer. That one is written down, so the later step meets it.
  - User: what is fought there is the default effect (Thaler & Sunstein). It is a special case of what is noticed now and serves a later step, or the reverse. Agent, not taken: the general case is the plan's state, discovered context (`planning-is-everything`); the note stands in as a forcing function (Norman).
  - Open: the user validates the passage below and says where it goes.

    > A decision is not brought up before its last responsible moment (Poppendieck), and is written down early only when the work could pass that moment without seeing it, so that the later step meets it. The rest is left to φdevelopment-loop, which brings a decision back when the functionality needs it, or never, whereas the agent's pull is to settle everything before the information exists. A deferred decision that passes unseen is still taken, by omission: the **default effect** (Thaler & Sunstein) hands it to doing nothing, which is not the right answer, and that is what the writing fights.

  - Apart: the bias toward the complete specification, a file of its own in the series of biases, listed in `sync-repo.work.md`.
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
