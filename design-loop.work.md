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
  - User, the position: a decision is due when the work in hand depends on its answer, and not before, its last responsible moment (Poppendieck). A question can come at any time, and what is done with it is read off that moment:
    - the moment has come: asked, then decided or kept waiting by an option;
    - it lies ahead on the path: nothing said, the work brings it back;
    - no moment ahead and it matters: written down, asked if in doubt;
    - no moment ahead and it does not: dropped.
  - The agent takes the settled cases alone; what weighs on the design is asked. The exact heuristics belong to each context and fill in as cases come.
  - It stands apart from `optionality`, which holds what an option balances. No philosophy file holds it; the term stands once, in a narrower sense, the stages of a plan left unbuilt (`planning-is-everything`).
  - Apart: the bias toward the complete specification, a file of its own in the series of biases, listed in `sync-repo.work.md`.
  - It goes in a file of its own, `development-loop` pointing to it with one line. The user names the file and validates the draft below, once what it raises is settled, one question per turn:
    - Poppendieck's last responsible moment is the point past which an alternative is lost, which can come before the work depends on the answer: the name kept and the wording widened, the gap spelled out, or the name dropped.
    - `development-loop`, "dear to undo: it shifts far left", can read against "not before": is it the study that shifts, not the decision?
    - "The question is asked" against "the agent takes the settled cases alone": asked of whom; "settled" and "in doubt" about what.
    - Big Design Up Front could name the bias; it covers the early settling more than the badly timed question.

    ```markdown
    ---
    tags: [planning, workflow]
    ---

    # Decision timing

    **Thesis.** A question has no timing of its own and can come at any time: what is done with it is read off the moment of the decision it feeds, which is due when the work in hand depends on its answer and not before, its **last responsible moment** (Poppendieck).

    The bias fought is the agent's: the wrong question at the wrong time, everything settled before the information is there.

    - The moment has come: the question is asked, then the decision is taken, or kept waiting by an option (φoptionality).
    - The moment lies ahead on the path: nothing is said, the work brings the question back.
    - No such moment lies ahead and the question does not matter: it is dropped.
    - No such moment lies ahead and the question matters: it is written down, and asked if in doubt.

    The agent takes the settled cases alone; what weighs on the design is asked.

    This stays abstract: the exact heuristics and boundary conditions belong to each context, and fill in as cases come.

    ## Related

    - Whether a question is worth studying, by its cost: φdevelopment-loop.
    - What an option balances: φoptionality.
    ```
  - Agent, not taken: the four cases read as doctrine more than philosophy.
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
