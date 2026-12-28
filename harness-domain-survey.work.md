# harness-domain, the survey: seven raw reports

Material for `harness-domain.work.md`, whose "Survey" section maps it; deleted with it. The current harness (`philosophy/`, rules, skills) read against each theme of that file and against the five agent biases of `philosophy-ideas.work.md`: what already says it, what contradicts it, what would change. No new file is proposed anywhere.

Unverified: each report is one sub-agent's reading, run on Fable where Opus was wanted, with part of `philosophy/` swept by grep and not read whole. A quote and its line number are checked against the file before anything is decided on them. Line numbers are those of 2026-12-29, commit 2ab9e8d.

1. Problem space / solution space, the philosophy as exploration
2. A bounded context is a level; designed whole, read in parts
3. Contexts depend on each other; always-on rules and harness elements
4. Testing, the craft doctrine
5. Test-first, for agents too; practices and cognitive load
6. The kaizen skill and testing the harness
7. The five agent biases

---

## Survey: problem space / solution space, and the philosophy as exploration

Scope read: all `philosophy/` theses, the harness-design and DDD files in full, `rules/`, the harness-facing skills (`kaizen`, `writing-philosophy`, `strategic-design`, `decision-records`, `study-making`), `agents/philosophy-*`, `CLAUDE.md`, `.claude/CLAUDE.md`, `docs/harness-layout.md`. The other skills and philosophy files were grepped, not read whole. Paths relative to `/Users/josian/.claude`.

Counts: SAYS IT 19, CONTRADICTS 9, WOULD CHANGE 15.

### Premises to check first

- **Open question 5 is half true.** `philosophy/three-layer-harness.md:32` gives two seams, only one of them pace: "Between the philosophy and the two below, inertia: the lifecycles differ. Between the doctrine and the know-how, commodification". Line 38 gives the doctrine "the know-how's lifecycle, a wider coverage". The file defines the layers by pace of change only at the philosophy seam.
- **The words "problem space" and "solution space" appear nowhere** in `philosophy/`, `rules/`, `skills/`, `agents/`. The only problem/solution split written is Vernon's, for software, in `fractal-bounded-contexts.md:13` and `skills/strategic-design/SKILL.md:11`. Nothing applies it to the harness.
- **The corpus is not written as a problem statement today.** It names itself rationale, theory and practices (see CONTRADICTS 2, 3). "The philosophy is the problem space" holds over the existing files only through idea 1 (a practice accepted is the next layer's problem). Not a false premise, but the claim depends on idea 1 to stand.

### SAYS IT

The philosophy as my understanding of the activity, what I want:

- `philosophy/three-layer-harness.md:42`: "Updating it updates our understanding of the activity itself: Boyd's orient, destroying a world and building another. Our own mental models change, not only the agent's instructions." Same words as the draft's "my understanding of the activity".
- `philosophy/three-layer-harness.md:7`: "the philosophy is where we want to go, on a lifecycle of its own." The "what I want" half.
- `philosophy/change-inertia.md:54`: "Philosophy, the understanding of the activity | know-how in rules and skills | the doctrine and the rationale ref". The philosophy and the harness already drawn as two sides of a seam.
- `philosophy/harness.md:7` and `philosophy/README.md:5`: "What the harness serves is one socio-technical system". The harness stated as serving something the philosophy describes.

The philosophy produces the harness, downward:

- `philosophy/three-layer-harness.md:48`: "Downward, as consequence: a change in a layer trickles down into every layer below it."
- `skills/writing-philosophy/SKILL.md:41`: "a rule or skill this file underpins: a practice at odds with it, or one it should crystallize". The move from the philosophy to an element, named.
- `philosophy/abstraction-ladder.md:34`: "fast layers propose, slow layers dispose; the slow constrain the fast, the fast keep the slow alive". The upper layer as the given of the lower one, the nearest existing statement of idea 1.

The loop closing back to the philosophy:

- `philosophy/three-layer-harness.md:48`: "Upward, as feedback: the know-how absorbs the variety; whatever survives the absorption is what reaches the philosophy."
- `philosophy/kaizen.md:9`: "a few in the rationales, when the understanding of the activity itself has changed".
- `skills/kaizen/SKILL.md:11`: "the philosophy only when the understanding of the activity changed."
- `philosophy/embedded-reflexive.md:28`: "Orient (Boyd): destroying a world, building another | the philosophy | the engineer alone".
- `philosophy/metis-kairos.md:42`: "the engineer's Observe starves and the philosophy goes stale."
- `philosophy/continuous-design.md:55`: "each change is steered by what the code answers, and the answer reshapes the model in turn." The software loop the draft's line 166 leans on ("as it does in software").
- `philosophy/transmission-belt.md:35`: "A belt runs both ways... Without it you get the veteran's condition mechanised: a type that revises while the code does not."

Problem and solution in DDD terms:

- `philosophy/fractal-bounded-contexts.md:13`: "A subdomain is a part of the problem, a bounded context a part of the solution (Vernon)... the two cuts need not coincide."
- `skills/strategic-design/SKILL.md:11`: "Subdomains are the problem, contexts the solution (Vernon)".

The philosophy carries no boundaries:

- `philosophy/transmission-belt.md:31`: "so the philosophy does not draw the line: the doctrine and the know-how of each layer give the belt the heuristics for its own". The closest existing line to "no boundaries, only a disposition".
- `philosophy/README.md:29`: "The three are lenses, felt in every file, never bins... Sorting the files into three fails by design".

The claim, one step meta (DDD applied to the harness itself):

- `philosophy/README.md:29`: "A practice that existed before agents, small batches, trunk-based development, domain-driven design, is applied to both sides, and each file says what it did for a team and what it does for a context." Partial: per practice, never the harness designed as a domain.
- `philosophy/change-inertia.md:53-55`: the seam table puts "the bounded context: integrity within, none owed between" two rows above the philosophy and the corpus. The bounded-context reading already sits beside the harness rows, unconnected.

Sediment and exploration, as words already in use:

- `philosophy/navigation/tags.md:62`: "sedimented-doctrine | Doctrine settling into philosophy: what we prescribe, each element with its why." Carried by one file only, `development-loop.md:2`.
- `philosophy/three-layer-harness.md:44`: "It also has uses beyond the harness: a reflection base, notes, material to produce content from." The only line treating the philosophy as something other than a fixed reference.

### CONTRADICTS

1. **Sediment is a pejorative in this corpus.** `philosophy/systems-of-compensations.md:33`: "Sedimentation (Husserl). The layer is sediment on a flaw whose genesis is forgotten". `philosophy/compensations-in-software.md:29`: "Each is process on a design problem; each has side effects that call for more process". `rules/compensation.md:3`: "A problem met is a symptom until its root is found." The draft's "the accepted way of doing is taken as the problem, and the work starts there" (work file 164) is what these three name as anchoring a compensation.
2. **The philosophy is the argumentation of decisions, not the problem.** `philosophy/three-layer-harness.md:32`: "Design rationale in the Rittel/Kunz (IBIS) lineage, the insight behind ADRs: a decision and its argumentation have different readers and different lifecycles." Table line 11: "why".
3. **Every other file names it rationale or theory.** `philosophy/harness-elements.md:18`: "Philosophy file | theory: why the prescriptions hold". `philosophy/harness-shape.md:12`: "Rationale: φ… why lives in the rationale". `docs/harness-layout.md:9`: "philosophy/ (rationale)". `CLAUDE.md:55`: "serve harness improvement only".
4. **The corpus holds practices, which are solutions.** `philosophy/README.md:29`: "every file is one practice, three readings, one system." `philosophy/development-loop.md:7`: "The backbone of development with agents... study, plan, implement".
5. **Anchor and hard core, not exploration.** `skills/writing-philosophy/SKILL.md:10`: "Philosophy is the anchor of the harness... without an anchor it swings ever wider". `philosophy/kaizen.md:41`: "The philosophy is the mean the fixes regress to." `philosophy/three-layer-harness.md:17`: "a hard core never targeted from inside". `three-layer-harness.md:50`: "A bump never changes the destination".
6. **The exploration is placed in the harness's sessions, not in the philosophy.** `philosophy/harness-direction.md:13`: "the harness's own systematic exploration, which is ours. The second encodes metis, the practical sense of sessions, into techne".
7. **The philosophy is revised when it was wrong, not when the harness changed the work.** `philosophy/three-layer-harness.md:11`: "at kaizen, by reasons and falsification". `philosophy/embedded-reflexive.md:30`: "rewriting it means the engineer's understanding of software development, or how it is presented, was wrong". The draft's line 166 has a second trigger: the elements and their constraints changed the way of working, with no failure.
8. **The corpus is cut, as modules with dependencies.** `skills/writing-philosophy/SKILL.md:66-69`: "Using a concept is taking a dependency... linked to a philosophy file, it pulls our own module". `philosophy/change-inertia.md:55`: "The philosophy corpus | one idea | one idea per file". A cut by concept, not by context, so it coexists with "not into contexts"; but line 31's "layers of what it is about" meets `README.md:29`, "never bins".
9. **Specifying from outside is named the fault.** `philosophy/continuous-design.md:33`: "The fault was ontological, the specification from outside". A weaker tension, by my reading: a problem space written apart from the elements and feeding them top-down has that shape unless the loop of line 166 is what answers it.

### WOULD CHANGE

1. `philosophy/three-layer-harness.md:7-13` (thesis and table): the layers defined by what each answers and its pace; takes the problem space and solution space reading, or points to where it lives. Open question 5.
2. `philosophy/three-layer-harness.md:30-44` ("Why the layers"): the two seams, inertia and commodification, gain or yield to a third reason; the Rittel/Kunz line (32) is the sentence the new reading displaces.
3. `philosophy/three-layer-harness.md:46-50` ("Two directions"): the upward direction is feedback from failure only; the return by changed practice has no line.
4. `philosophy/fractal-bounded-contexts.md:13`: the only home of problem and solution in DDD terms; idea 1 (sedimented, the line never sharp) is "a DDD file" and this paragraph states the two cuts as clean.
5. `philosophy/harness.md:7-11` and `philosophy/README.md:3-5,29`: page one says what the harness serves; the claim (DDD applied to the harness) has no sentence there, and "every file is one practice" is the line idea 1 reinterprets.
6. `philosophy/harness-elements.md:7,18`: "Every element but the philosophy file points to its rationale"; the philosophy file row reads "theory: why the prescriptions hold".
7. `philosophy/harness-shape.md:7,12,29`: "a pointer to its rationale", "Reasons stay in the rationale": the pointer's meaning shifts from reasons to the problem answered.
8. `philosophy/kaizen.md:9,24-31,41` and `skills/kaizen/SKILL.md:11,14,61`: "the rationales", "goes on trial in its rationale", "the mean the fixes regress to": the wording of the top layer and what sends a change up to it.
9. `philosophy/embedded-reflexive.md:24-30`: the escalation table and "was wrong" as the only cause of a rewrite.
10. `skills/writing-philosophy/SKILL.md:10,18-23,61-84`: doctrine "the anchor of the harness", and "Where a concept lives" and "Grow, then cut" as the corpus's cutting rules; an exploration with no boundaries rewords the first and has to square with the second.
11. `philosophy/change-inertia.md:54-55`: the two harness rows of the seam table, where the philosophy is the heavy side of a seam.
12. `philosophy/abstraction-ladder.md:40`: the sighting "Knowledge | philosophy | know-how" reads the three layers as variety absorption, a third reading to reconcile.
13. `philosophy/systems-of-compensations.md:30-34`, `philosophy/compensations-in-software.md:29,38`, `rules/compensation.md:3-6`: a line telling an accepted solution taken as the next problem from a compensation, or idea 1 contradicts them (CONTRADICTS 1).
14. `philosophy/navigation/tags.md:17,41,62` and the frontmatter tags: "sedimented-doctrine" on one file, `ddd` and `bounded-contexts` described for code models only.
15. `CLAUDE.md:55` and `docs/harness-layout.md:9,36`: "philosophy/ (rationale)", "on-demand rationale": the always-loaded naming of the layer.

Checked and unaffected: `skills/strategic-design/SKILL.md` (already Vernon's split, for a codebase), `skills/decision-records/SKILL.md`, `skills/study-making/SKILL.md`, `rules/documents.md`, `rules/session-design.md`, `agents/philosophy-scout.md`, `agents/philosophy-guide.md` (line 12 follows `harness.md` as page one, whatever it says).

---

## Survey: "a bounded context is a level; designed whole, read in parts"

Scope read: all of `philosophy/` (incl. README, navigation/tags.md), `rules/`, every `skills/*/SKILL.md` and companions, `CLAUDE.md`, `.claude/CLAUDE.md`, `docs/harness-layout.md`. Paths relative to `/Users/josian/.claude`.

Counts: SAYS IT 21 · CONTRADICTS 14 · WOULD CHANGE 15.

### Premises the harness does not support

- **"A context is a level" against "a context is not what loads together".** Every existing use of *level* (φlevel-design sense) means what one reader holds in one run: `philosophy/level-design.md:21` "The reader holds its weights and the context loaded for it", `philosophy/dreamt-agent.md:23-25` "what the LLM reads ... The level is what selects which character is dreamt", `skills/kaizen/SKILL.md:59` "level design: what loads together, where each sits". With that meaning, the two draft sections cannot both hold: a level is exactly what loads together. The bridge is not free; one of the two words has to move.
- **"Inside a context the design goes from strategy to tactics".** The harness says strategic design stops at the boundary: `philosophy/fractal-bounded-contexts.md:9` "that inside is hidden from strategic design", `skills/strategic-design/SKILL.md:12` "what is inside has no strategic existence until it says something the outside cannot".
- **"A mandate is cut the same way" (as a description of today).** Both sides of the mandate sit in one text loaded by both agents: `CLAUDE.md:14-29` (brief side line 18, receiving side lines 22-27), and `docs/harness-layout.md:17` "Claude, main session and subagents: edit `CLAUDE.md`". Today the mandate is the "one agent could read both" case, not the cut one.

### SAYS IT

Bounded context, one model, conceptual integrity, one kind of problem:

- `philosophy/fractal-bounded-contexts.md:9` "A bounded context (Evans) is the limit of applicability of one model" (the draft's first sentence, verbatim source).
- `philosophy/fractal-bounded-contexts.md:13` "A context is built for one purpose, one subdomain's problem, and kept small: a small model keeps its conceptual integrity (Brooks)".
- `skills/strategic-design/SKILL.md:11` "one purpose per context, and small, so each model keeps its conceptual integrity".
- `philosophy/change-inertia.md:33` "Integrity is required within each context, not between them." (the compatibility idea, said for code).
- `philosophy/change-inertia.md:53-55` the seam table already carries harness rows next to the bounded-context row: "Codebase-wide conventions | one context's practice | the bounded context", "Philosophy ... | know-how in rules and skills | the doctrine and the rationale ref".
- `philosophy/model-phenomenology.md:26` "A model with conceptual integrity is one whose bounded context fixes the vocabulary against which it is simple".
- `philosophy/ubiquitous-language.md:15-17` "Ubiquitous means in every expression of one model ... Its limit is the bounded context".
- `philosophy/field-terms.md:44` "Doctrine names the terms of the philosophy it points to ...: the file and the skill then pull the same way." (everything in it pushes the same way, at file scale).

Not a deployment unit, one model in several media:

- `philosophy/fractal-bounded-contexts.md:9` "a microservice is a context, a context is not a microservice".
- `philosophy/model-expressions.md:16-20` "Bounded context = system of cohesive expressions"; "layer boundaries are expression boundaries, not model boundaries."
- `philosophy/model-expressions.md:43` "Confusion — treating one expression as a bounded context (or a context as one expression)".
- `philosophy/guest-codebase.md:14` "The seam is the bounded context, not the repository".
- `philosophy/compensations-in-software.md:27` "coupled systems collaborating on one responsibility become fragments of one model spread across all of them" (the two sides designed apart).

Designed whole, writer and reader different agents:

- `philosophy/level-design.md:13-15` "## Designed whole ... The landscape is shaped as a whole. A fence does not block only the spot it stands on."
- `philosophy/level-design.md:7` "designs it from where the reader stands, not from where the writer stands"; `philosophy/embedded-reflexive.md:7` "An agent writing a harness element is reflexive; the agent that will read it is embedded."
- `philosophy/harness.md:11` "not three components but three properties of one system, deeply intertwined, and never designed apart."
- `philosophy/conversation-continuity.md:32-38` one file designs both sides of the handover: "it is the prompt the human carries from one session to the next" and "What crosses ... Not the author's account of its own work."
- `skills/handover/SKILL.md:17` "The successor: Runs on the same harness and the same repo ... it has most of the context." plus `:52` "the successor would load this skill and write one instead of acting" and `CLAUDE.md:41` "Pasted handovers, plans, specs are context to act from": the handover model is already split in two parts read by two agents (skill for the writer, a CLAUDE.md line for the reader), unnamed as such.
- `philosophy/session-state-in-documents.md:27` "the next agent can resume from the current shared model instead of reconstructing it from chat."
- `skills/kaizen/SKILL.md:87` "A projection is the exception: the small part a neighbour needs, restated there to spare loading the whole home" (a part of one home read elsewhere); `:82` "one doctrine line above all three?" (a doctrine above several skills).

Doctrine fixed, know-how fine implementation; holding only one's own:

- `philosophy/three-layer-harness.md:17,40` "Doctrine is fixed during execution"; "questioned at kaizen, never during execution" (the draft's "does not change it").
- `philosophy/context-splitting.md:12,20` "a context that changes hats carries the harness of each one"; "loaded with that step's harness only" and `skills/kaizen/SKILL.md:94` "An agent is one step's context: the skills and facts that step needs, nothing of the step before or after" (an agent holds nothing of what its step does not need, said by step, not by context).

### CONTRADICTS

The word *level*:

- `philosophy/level-design.md:21` + `philosophy/dreamt-agent.md:23-25` + `philosophy/immutability.md:13` "Code is the level an agent walks through": a level is one reader's loaded terrain, per run.
- `skills/kaizen/SKILL.md:59` "several pulls on the same agent ──▶ level design: what loads together, where each sits": level design is defined by co-loading, the thing the draft says a context is not.
- `philosophy/level-design.md:13` the heading "Designed whole" exists with another whole: one landscape in one reader's context, not a model spread over several readers.
- `philosophy/fractal-bounded-contexts.md:19` "A level is a shell above and a map below: φzoom-levels": in the very file the draft cites, *level* is a zoom scale. Same in `philosophy/abstraction-ladder.md:7` "levels ordered by abstraction", `philosophy/metis-kairos.md:7` "Each level absorbs the variety it can hold", `skills/clean-code-ts/SKILL.md:11` "each abstraction layer is a zoom level with its own model". The work file itself uses it a fourth way (test levels, lines 22, 48, 198).

The word *context*:

- `philosophy/context-splitting.md:7,20` "A context is spent along two axes"; "One hat per context"; `philosophy/context-economics.md:7` "Context is the scarce resource"; `skills/kaizen/SKILL.md:94` "An agent is one step's context". Bare "context" in harness files means the window, i.e. precisely what loads together. "A context is a level", unqualified, reads as the opposite claim.

Strategic / tactical, doctrine / know-how:

- `philosophy/fractal-bounded-contexts.md:9`, `skills/strategic-design/SKILL.md:12`: no strategic existence inside a context (see premises).
- `philosophy/ux.md:15` and `skills/ux/SKILL.md:11` "Strategic: which models the screen exposes ... Tactical: how that view is expressed in the grammar"; `philosophy/navigation/tags.md:69` "tactical-ddd | DDD building blocks in code; here, the aggregate". Strategic = which model, tactical = its expression/building blocks; not intent vs fine implementation.
- `philosophy/three-layer-harness.md:32` "Two seams. ... Between the doctrine and the know-how, commodification: the head of the distribution codified out of the rule that holds in the tail too." The doctrine/know-how seam is Pareto head vs fat tail, and `:38` gives both "the know-how's lifecycle": a coverage difference, not a strategy/tactics one.
- `philosophy/harness-shape.md:26-27` "Spread out. The doctrine heads the file, or sits with the part of the know-how it governs"; "Every rule and skill carries a doctrine marked so". Doctrine is owned by a file, and each element has its own; the draft has one doctrine per context, then "dispatched over elements".
- `philosophy/three-layer-harness.md:9-13` the layers are harness-wide strata located by file part and load time ("Lives in", "Loaded"), not the inside of a context.
- `philosophy/navigation/tags.md:62` "sedimented-doctrine | Doctrine settling into philosophy" (tag of `philosophy/development-loop.md:2`): doctrine housed in the philosophy layer, outside any context.

Loading as the organising principle; compatibility:

- `philosophy/context-economics.md:7` "All harness structure derives from this constraint"; `philosophy/harness-elements.md:7` "Choosing one is a loading decision first"; `philosophy/README.md:84` "the harness is shaped by what loads and when". Structure is derived from loading alone; the draft adds a second principle that "decides" instead of it.
- `philosophy/harness-elements.md:13` rule "every session, or whenever its scope matches"; `skills/kaizen/SKILL.md:93` a description is "listed in every prompt, main and sub-agent alike"; `docs/harness-layout.md:16-17` rules and `CLAUDE.md` go to main session and subagents. Every agent holds always-on elements and every skill's activation line, whatever its workflow: "holds nothing of the contexts its own does not talk to" is false of the current harness (the work file's open question 3).
- `philosophy/agentic-extreme-programming.md:17,35` "Feeling pulled between two sides is the test: the set is not coherent"; "The practices of the harness hold each other up". The whole set is claimed coherent; the draft has unrelated contexts that "pull in other directions" as the normal case.
- `philosophy/process-units.md:20` "'Workflow' is used in the sense of Anthropic's split: ... predefined code paths". The draft's "an agent on a workflow" / "one workflow on its entities" covers sessions and dispatches too; the harness term is narrower.
- `skills/handover/SKILL.md:3,17` "Do NOT use for reading incoming handovers"; the successor has "CLAUDE.md, rules, skills and source ... already in front of it". The skill models the reader as holding the whole harness, not a part of a shared context; the reading side is a negative trigger, not a designed half.

### WOULD CHANGE

- `philosophy/level-design.md:13-17` (Designed whole): say which whole, one reader's landscape or a model across readers; today only the first. Its Related (`:52-58`) and tags (`:2`) have no link to bounded contexts.
- `philosophy/level-design.md:19-21` (The reader's landscape): the place where writer and reader as different agents sharing one model would attach; today it only says the reader lacks the writer's concepts.
- `philosophy/fractal-bounded-contexts.md` (whole, 19 lines; tags `:2` without harness-design): nothing on the harness; the "context is a level" bridge and the non-deployment-unit transposition would land here or be pointed from here; `:19` "A level is ..." needs its sense pinned.
- `philosophy/model-expressions.md:9` the media list is software only ("oral discussion, domain code, SQL schema, REST contract, UI ..."); the draft cites this file for harness elements as expressions of one model, which it does not yet say.
- `philosophy/three-layer-harness.md:9-13,32` table and "Why the layers": add or reject the strategic/tactical reading of the doctrine/know-how seam beside commodification, and say whether layers are per context or harness-wide (work file open question 5).
- `philosophy/harness-shape.md:15-29` (Doctrine: Spread out, Identifiable, Agents differ): doctrine per file becomes doctrine of a context dispatched over elements; what an element's own `## Doctrine` then holds has to be restated.
- `philosophy/harness-elements.md:7,11-19` thesis and table: no unit above the element exists; "loading decision first" would take a prior question (which context, compatible with what); `:43` "A fresh context holds only what the definition declares" is the nearest hook.
- `philosophy/context-economics.md:7,25,29` thesis, Cohesion ("One concept per rule file"), Loading policy: cohesion unit is the file; "all structure derives" from loading would be qualified.
- `philosophy/context-splitting.md:20-22` "One hat per context ... loaded with that step's harness only ... the agent definition declares what loads": the composition rule would be restated as compatibility by bounded context, and the bare word "context" disambiguated.
- `skills/kaizen/SKILL.md:59,94` (and `philosophy/kaizen.md:19-20,30` "a know-how step pulling against it"): "level design: what loads together" and "An agent is one step's context" are the operative lines the new reading replaces or renames.
- `philosophy/conversation-continuity.md:30-38` + `skills/handover/SKILL.md:15-17,52` + `CLAUDE.md:41`: the three places that hold the handover model; naming them as parts of one context, writer side and reader side, is the modification.
- `philosophy/mandate.md:13-22` + `CLAUDE.md:14-29` (+ `philosophy/exploring.md:19-21`, brief and report in one file): both sides in one text loaded by both; either the claim "cut the same way" is dropped or the Delegation section is split by reader.
- `skills/strategic-design/SKILL.md:3,19-21` description and session: scoped to a software domain ("the repo's domain code", "handover for the code"); cutting the harness into contexts with it needs the scope widened, or the skill left as is and only pointed to.
- `philosophy/navigation/tags.md:17,30,69` (bounded-contexts, conceptual-integrity, tactical-ddd) and `philosophy/README.md:24-26,61`: descriptions speak only of software models and of "what loads when, for whom".
- `rules/documents.md:14` "What crosses between sessions belongs to the `ongoing-work` and `handover` skills" and `rules/session-design.md:3,13`: one kind of problem (session continuity) already spread over two rules, two skills and a CLAUDE.md line, each with its own Doctrine heading; the first candidate context whose doctrine would be gathered and re-dispatched.

---

## Survey: contexts depend on each other; where always-on rules and harness elements sit

Theme of `harness-domain.work.md`: idea 4 (l.21), remark l.26, draft l.186-190, open questions 3 (l.126) and 4 (l.127).
Read: all of `rules/`, `CLAUDE.md`, `AGENTS.md`, `.claude/CLAUDE.md`, `.claude/README.md`, `docs/harness-layout.md`, `README.md`, `agents/`, `commands/`, `output-styles/`, `opencode-rules/`, every `SKILL.md`; in `philosophy/`, 22 files whole (the eight named, plus level-design, kaizen, README, model-expressions, harness-direction, context-economics, process-units, abstraction-ladder, change-inertia, mandate, agentic-extreme-programming, tags.md), the other ~50 by grep on the theme's vocabulary, hits read in place.

Paths are relative to `/Users/josian/.claude/`.

### Premises the harness qualifies (read first)

P1. **"Always-on rules sit in every agent's context" (Q3) is only partly true.** Always-on text has four tiers with different reach:
- `rules/*.md`: shared, both clients, sub-agents included (`docs/harness-layout.md:16`).
- `CLAUDE.md`: "Claude, main session and subagents" (`docs/harness-layout.md:17`); its `Postures` and `Delegation` sections are absent from `AGENTS.md`, which has `Mission command` instead (`AGENTS.md:28`).
- `output-styles/talk-like-a-map.md`: "Main session only ... subagents other than forks do not receive it" (`docs/harness-layout.md:18`).
- `.claude/CLAUDE.md`: "Loaded only when this repository is the working directory" (`.claude/CLAUDE.md:3`).
And a rule is not always-on by definition: "every session, or whenever its scope matches" (`philosophy/harness-elements.md:13`); "scoped rules inject when a touched file matches their path pattern" (`philosophy/context-economics.md:29`). No rule in `rules/` is scoped today.

P2. **"Handover is the model and the tooling that answer session design" (draft l.188) is narrower than what the harness holds.** The philosophy gives that place to the work file: "The work file is the handoff mechanism" (`philosophy/session-state-in-documents.md:47`); "Sessions share one channel, the working document. The handover is not a second one: it is the prompt the human carries" (`philosophy/conversation-continuity.md:32`). What answers session design today is spread over two rules, two skills, one output style and one tool (see map, cluster A).

P3. **"Kaizen builds on session design: a direct dependency" (draft l.188) is not what the files show.** The `kaizen` skill cites no session-design file, loads none of them, and carries its own state file and its own handover line (`skills/kaizen/SKILL.md:19-27`). The explicit link runs the other way: `handover` names Kaizen (`skills/handover/SKILL.md:29`). The dependency exists only implicitly, through the always-on rules.

P4. **Work file l.145 is off by one**: `rules/session-design.md:22` cites none of the six neighbours listed (it cites conversation-as-interface, zoom-levels, session-state-in-documents, conversation-continuity, change-inertia). The five other citers check out.

---

### SAYS IT (14)

Dependencies between parts, already stated:

S1. `rules/documents.md:10` — "What crosses between sessions belongs to the `ongoing-work` and `handover` skills." An always-on rule naming the skills that hold the rest of its model: a declared dependency, rule to skill.

S2. `skills/handover/SKILL.md:17` — "Runs on the same harness and the same repo. CLAUDE.md, rules, skills and source are already in front of it". Always-on text stated as the ground every element builds on (Q3, the "every other depends on it" reading).

S3. `philosophy/level-design.md:40` — "What the weights or the preloaded context hold is not spelled out; what departs from the default is." Same in `skills/kaizen/SKILL.md:87` and `skills/writing-philosophy/SKILL.md:63` ("the loaded context already hold is not written"). Every element is written presupposing the always-on layer.

S4. `skills/kaizen/SKILL.md:88` (dup. `skills/writing-philosophy/SKILL.md:65`) — "A projection is the exception: the small part a neighbour needs, restated there to spare loading the whole home". A tactical pattern for a dependency between two elements already exists and is named (l.26: tactical patterns).

S5. `skills/writing-philosophy/SKILL.md:66-73` — "Using a concept is taking a dependency: ... linked to a philosophy file, it pulls our own module ... Other files depend on it." Dependency vocabulary exists, at the philosophy layer only.

S6. `philosophy/context-splitting.md:23` — "Skills are composable because this composition is deterministic: the agent definition declares what loads." And `philosophy/harness-elements.md:43` — "A sub-agent that counts on a skill it never receives." A declared-dependency rule and its failure, at element level (Q4, tactical).

S7. `philosophy/level-design.md:21` — "A concept the writer holds and the reader lacks is an obstacle: a term from a philosophy file the reader never loads". The cost of an undeclared dependency.

S8. `skills/strategic-design/SKILL.md:26` — "The map: the lifecycle as a lane above, the contexts below, each arrow the question one context asks another." The harness's own notation for dependencies between contexts; applied to product domains, never to the harness.

S9. `skills/strategic-design/SKILL.md:30` and `philosophy/change-inertia.md:52` — "supporting and generic stay thin (Khononov)"; "Supporting and generic subdomains | core domain ... | concerns offloaded out of the core". The strategic classification the draft borrows ("supporting for it") is already in the corpus.

The layout hides contexts / grouping across kinds:

S10. `philosophy/navigation/tags.md:63,52,54` — "session-design | How sessions are shaped, chained and steered"; "harness-design"; "kaizen". Tags already cut the philosophy by kind of problem, across the flat folder; `skills/kaizen/SKILL.md:22` loads by tag ("the core, `navigation.sh tag kaizen`"). The only existing cross-kind grouping; it stops at `philosophy/`.

S11. `philosophy/change-inertia.md:53` — "Codebase-wide conventions | one context's practice | the bounded context: integrity within, none owed between". With `philosophy/guest-codebase.md:14` — "The seam is the bounded context, not the repository".

Elements as building blocks (Q4):

S12. `philosophy/harness-elements.md:7` — "A harness is a few kinds of element, each with one job: what it holds, when it loads, and the test that tells it is in the right place." Elements already read as the building blocks, with a placement test each.

S13. `philosophy/harness-elements.md:51` — "The layers each element is written in: φthree-layer-harness." With `philosophy/harness-shape.md:28` — "A skill or rule is know-how with a little doctrine; an agent is doctrine with little know-how, the steps living in the skills it composes." Close to the draft's "the doctrine is dispatched over elements" (l.176).

S14. `philosophy/context-economics.md:29` — "Loading is a policy, not a taxonomy". Supports that what loads together is not the unit of design.

---

### CONTRADICTS (10)

C1. `skills/handover/SKILL.md:29` — "When Kaizen itself continues, that is its temporary file". The supposed upstream (session design) knows its downstream (kaizen): the dependency is written in reverse. See P3.

C2. `skills/kaizen/SKILL.md:19,26-27` — "Its temporary file survives `/clear` ..."; "handover  when crossing `/clear`, point to the file's absolute path, not its contents". Kaizen re-implements state file and handover beside `ongoing-work`/`handover` instead of building on them; its Rationale (`:96`) cites neither φsession-state-in-documents nor φconversation-continuity, and no file tagged `kaizen` is tagged `session-design`.

C3. `philosophy/session-state-in-documents.md:47` and `philosophy/conversation-continuity.md:32` — the work file, not the handover, is the mechanism (quotes in P2). "Handover its model" cannot coexist as worded.

C4. `README.md:44` — "a normal agent harness, each piece in its usual place"; `docs/harness-layout.md:5` — "Shared      rules/*.md, skills/, agents/, commands/, tools/run". The layout by kind is presented as the intended structure, cut by client (Shared / Claude / OpenCode), not as something that hides anything.

C5. `.claude/README.md:5-6` — "Claude Code discovers rules, skills, agents, commands and output styles only under `.claude/`." The by-kind folders are the client's discovery contract: an external constraint, where the draft (l.190) reads a design choice "as the old frameworks did".

C6. `philosophy/harness-elements.md:7` — "Choosing one is a loading decision first (φcontext-economics), a reliability decision second". And `:13-19`, the table's columns "Holds | Loaded | Test". An element is defined by loading, with no column for the context or model it belongs to; Q4's "tactical building blocks of a context" has no hook here.

C7. `philosophy/harness-elements.md:23` — "These elements are not the process units (φprocess-units): an element materializes a unit." Mirrored in `philosophy/process-units.md:18`. Elements are already positioned against another axis, the process tree; a second reading (elements express a context's doctrine) sits beside it unstated.

C8. `philosophy/three-layer-harness.md:12` — "Doctrine ... Lives in `## Doctrine` in rules and skills; `CLAUDE.md`"; `philosophy/harness-shape.md:27` — "Every rule and skill carries a doctrine marked so". Doctrine is located per file, and every file owes one: against a doctrine that belongs to a context and is dispatched over its elements; and a harness-wide convention where S11 says none is owed between contexts.

C9. `philosophy/harness-shape.md:28` — "In an agent, and in `CLAUDE.md`, the doctrine is the posture and the objective". CLAUDE.md is read as the doctrine layer of the whole harness (a layer), which is the "outside the contexts" answer to Q3; S2/S3 read it as a base others depend on. Both readings are live in the corpus; neither is stated.

C10. Term collision, corpus-wide: "context" means the agent's window. `philosophy/context-splitting.md:7` — "A context is spent along two axes"; `skills/kaizen/SKILL.md:95` — "An agent is one step's context"; `philosophy/context-economics.md:7`. "Contexts depend on each other" reads there as windows depending on each other. Also `skills/kaizen/SKILL.md:59` — "several pulls on the same agent ──▶ level design: what loads together, where each sits": the unit of design named is what loads together.

Lesser, a framing rather than a clash: `philosophy/agentic-extreme-programming.md:27` — "Practices that depend on each other make a rugged fitness landscape", and `philosophy/harness.md:11` — "never designed apart ... the practices reinforce each other". Dependency is mutual reinforcement there, with no direction.

---

### WOULD CHANGE (9)

W1. `philosophy/harness-elements.md` (thesis `:7`, table `:11-19`, Related `:47-51`) — place the elements as the tactical blocks a context's doctrine is dispatched over; say where the always-on rule sits (Q3 and Q4 both land here). Today: loading and process units only.

W2. `philosophy/three-layer-harness.md:12` (the "Lives in" column) and `philosophy/harness-shape.md:26-28` ("Spread out", "Identifiable", "Agents differ") — doctrine located per file; to hold, the doctrine of a context spans several elements and `CLAUDE.md`'s status is said once.

W3. `skills/kaizen/SKILL.md:19-27` and `:96` — make the dependency on session design real or drop the claim: the private file and handover line either point to `ongoing-work`/`handover` or stay kaizen's own, named as such; the Rationale gains or keeps out the session-design files.

W4. `skills/handover/SKILL.md:29` — the Kaizen sentence is the reverse edge; it moves to `kaizen` or is acknowledged as a two-way relation.

W5. `rules/documents.md:7-10` and `rules/session-design.md:17,20` — both always-on rules use "work file" and "notebook", defined only in `ongoing-work` and by `grab-notebook`; if always-on rules are a base context, they depend downward on a skill's term; if they belong to session design, they are that context's always-on part. One line either way.

W6. `philosophy/context-economics.md:29` ("Loading policy") — the one place that lists what is always-on; it would carry, or point to, the answer to Q3 and the tiers of P1.

W7. `docs/harness-layout.md:3-10` and `README.md:38-50` — the two figures of the layout by kind; if the layout "hides its contexts", these are where the contexts get shown beside the folders (a figure changed, no folder moved; moving folders is packaging, out of scope).

W8. `philosophy/navigation/tags.md` and the `tags:` frontmatter — the existing grouping by kind of problem; extending it is the cheapest way a context becomes visible across `rules/`, `skills/`, `agents/`, which carry no tags today.

W9. `philosophy/fractal-bounded-contexts.md:9-13` and `skills/strategic-design/SKILL.md:26,30` — hold "context", "supporting", the map's arrows for product domains only; "supporting for it" (draft l.188) uses supporting as a relation between two contexts where these use it as a class against the core. A sentence applying them to a harness, or the draft's word changes.

Dangling references met on the way (not the theme, one line): `skills/clean-code-ts/exceptions/SKILL.md:8` cites `@rules/exception-strategy.md`, which does not exist; `skills/clean-code-kotlin/comments/SKILL.md:105` uses `[[philosophy/ubiquitous-language]]`, the old link form; `philosophy/kairos-gates.md:41` names "the planning and study skills", no planning skill exists.

---

### Dependency map

#### Always-on layer, and what it holds that others rely on

```
 tier                         reach                               holds, relied on below
 ──────────────────────────── ─────────────────────────────────── ─────────────────────────────────────────────
 rules/session-design         all agents, both clients            one beat per turn, map + you-are-here, "the work file"
 rules/documents              all agents, both clients            four stores, the notebook, rewrite-never-amend, prewriting
 rules/compensation           all agents, both clients            five whys, compensation named
 rules/home-harness           all agents, both clients            pointer ──▶ docs/harness-layout.md
 rules/claude-questions       all agents, both clients            pointer ──▶ agent claude-code-guide (built-in)
 CLAUDE.md                    Claude main + sub-agents            Postures, Delegation (mission order, andon), φ convention,
                                                                  "Skill descriptions: front-load the literal trigger"
 AGENTS.md                    OpenCode                            same minus Postures/Delegation; ──▶ opencode-rules/delegation.md
 output-styles/talk-like-a-map  main session only (forks too)     the reply pipeline; uses notebook, names handover
 .claude/CLAUDE.md            only when the repo is the project   trunk-based, live-on-edit; ──▶ skill ongoing-work
 tools/run doc (SessionStart) main session                        the tools list: grab-notebook, replace-text
```

#### Explicit edges (X names or calls Y)

```
 rules/documents:9        ──▶ tool grab-notebook
 rules/documents:10       ──▶ skills ongoing-work, handover
 rules/session-design:17,20 ─▶ "the work file" (ongoing-work's term; skill not named)
 .claude/CLAUDE.md:11     ──▶ skill ongoing-work
 output-style:11          ──▶ notebook, handover
 handover:29              ──▶ kaizen (its temporary file)          ◀ reverse of the draft's direction
 handover:12,17           ──▶ the state file (ongoing-work, unnamed); CLAUDE.md + rules as given
 kaizen:22                ──▶ philosophy tag "kaizen" via navigation.sh (7 files)
 kaizen:55                ──▶ agent philosophy-scout
 kaizen:23 script         ──▶ tools/private_temp_dir.py
 kaizen:82 (example)      ──▶ study-making, handover, ongoing-work as objects it edits
 strategic-design:21      ──▶ work file, decision-records, handover
 review-walkthrough:154   ──▶ handover (carries the walk's directory)
 decision-records:17      ──▶ CLAUDE.md of the project (pointer to the projection)
 writing-philosophy:108-9 ──▶ navigation/tags.md, navigation.sh
 agent philosophy-guide:10 ─▶ agent philosophy-scout; philosophy/README.md, harness.md
 command philosophy-guide ──▶ agent philosophy-guide
 hooks skill              ──▶ hooks/README.md, the tools list
 doc-extract, wake-and-run, ux, agentic-patterns, clean-code-*: no edge to another element
```

#### Implicit edges (presupposed, never named)

- Every "X is a session" skill (`kaizen:10`, `study-making:10`, `strategic-design:16`, `writing-philosophy:16`) presupposes one beat per turn from `rules/session-design` and the output style; none cites them.
- `ongoing-work:15-16` and `:54-58` restate, as skill doctrine, what `rules/session-design:9` holds always-on ("Common ground starts empty"): a projection, or a copy.
- `kaizen:84-95` ("Writing an element") is the working definition of the elements for every other skill, and duplicates two lines of `writing-philosophy:63-65` word for word.
- Sub-agent briefs in `doc-extract` and `kaizen:65` (the probe) presuppose `CLAUDE.md` Delegation.

#### Clusters the edges draw (shared philosophy in the Rationale lines)

```
 A  session design      rules session-design, documents · skills ongoing-work, handover · output style · tool grab-notebook
                        φ session-state-in-documents, conversation-continuity, conversation-as-interface, zoom-levels
                        leaned on by: strategic-design, review-walkthrough, study-making, decision-records (φsession-state)
 B  harness work        skills kaizen, writing-philosophy, hooks · agents philosophy-scout, philosophy-guide · .claude/CLAUDE.md
                        φ kaizen, three-layer-harness, harness-shape, harness-elements, level-design, attractors, field-terms
                        edge to A: only handover:29 (reverse) and the always-on rules
 C  modelling           skills strategic-design, ux, decision-records
                        φ fractal-bounded-contexts, model-expressions, model-phenomenology, change-inertia
 D  code craft          skills clean-code-ts/kotlin/python (+ comments, exceptions)
                        φ typestate, immutability, nominal-value-objects, error-ladder, ubiquitous-language; no edge out
 E  delegation          CLAUDE.md Delegation · AGENTS.md Mission command · opencode-rules/delegation
                        φ mandate, context-splitting; always-on only, no skill
 isolated               doc-extract, wake-and-run, agentic-patterns (no Rationale line, no edge)
```

Shared by A and B through philosophy: φcontext-economics (cited by handover, ongoing-work, kaizen, writing-philosophy, documents, CLAUDE.md) and φattractors, φlevel-design (documents, kaizen). `rules/documents` is the one element whose Rationale spans A and B.

---

## Survey: testing, the craft doctrine (software side)

Scope read: all of `philosophy/` (71 entries, README and navigation included), `rules/`, every `skills/**` markdown and script, `agents/`, `prompts/`, `commands/`, `opencode-rules/`, `CLAUDE.md`, `.claude/CLAUDE.md`, `docs/harness-layout.md`. Paths relative to `/Users/josian/.claude`.

### Premises checked

- **"No home in philosophy/" : true as stated, with one caveat.** No file has testing as its thesis, `philosophy/navigation/tags.md` has no testing/tdd tag, `philosophy/README.md` has no entry on tests. Caveat: `philosophy/continuous-design.md` §"Specified from within" and §"Express the behaviour, shape the constraint" (lines 37-51) are a de facto home for the acceptance-test half: five paragraphs and a table, not a line.
- **"Four scattered lines" : false on the count, right on the four files.** The four named files are the only ones stating testing doctrine, but they hold about ten passages (continuous-design 37, 41, 43-47, 49, 51; domain-first 9, 13; feedback-loops 19, 21; atomic-commit 11, 23, 26). Eleven more philosophy files mention tests in passing (list under SAYS IT, peripheral).
- **Cooper is already cited**, at `philosophy/domain-first-implementation.md:9`, for the use-case boundary. The work file lists him only as prior art "from the weights".
- **The brief's expectation that the clean-code skills carry testing know-how : false.** Three occurrences of the word "testable", nothing else. No skill, rule, agent or prompt says anything on how to write, place, keep or delete a test. `rules/` : zero hits.
- Absent everywhere: "one assert per test", coverage, mocks/stubs/spies as doctrine, test levels by name (unit/integration), consolidation, deleting a test, the 80% heuristic applied to tests, red/green as a cycle (only "green" as an adjective, 3 times).

### SAYS IT (22)

Doctrine, the four named files:

- `philosophy/domain-first-implementation.md:9` — "Its tests, written as the domain asks for them (TDD, Cooper's reading: at the use-case boundary), bring the fake driven adapters with them: domain and fakes grow entangled." Unit of behaviour; only the driven side replaced; Cooper. The closest existing statement of the theme's first idea, in one sentence.
- `philosophy/domain-first-implementation.md:13` — "**Domain and fakes.** Consumer: the engineer. Answers whether the model holds." Driven side replaced by fakes; the test as first consumer (partly).
- `philosophy/continuous-design.md:37` — "The acceptance test is written wherever the domain logic expresses the use case, often the driving port, in one bounded context, so it is a test on the model and part of it; the end-to-end test, the whole deployable service from its entry point, is another thing." Boundary of the behaviour = use case / port; two levels told apart.
- `philosophy/continuous-design.md:37` — "Tests are code: a good test is the executable specification". Tests specify behaviour (the what).
- `philosophy/continuous-design.md:37` — "Below it, outside-in TDD: each object specified from its own outside by tests at the inner loops (φfeedback-loops)." The second kind of test (inside the flow), partly; see CONTRADICTS for the unit it names.
- `philosophy/continuous-design.md:41-47` — "The tests specify the constraints that should drive the model, and they are not enough"; table row "contains: clear boundary conditions". Tests lock behaviour, not design (partly).
- `philosophy/continuous-design.md:49` — "the behaviour wanted is expressed first, in the acceptance test, and the constraint that allows it is shaped inside, consciously." Test at the boundary first, the inside free.
- `philosophy/continuous-design.md:51` — "That is the loop of acceptance-test-driven development, make it work, make it right, make it fast (Beck) ... As detail comes, a new test". TDD as an iterative discovery loop (partly).
- `philosophy/feedback-loops.md:21` — "Tests are not placed in these loops: we mostly use ATDD, and anchor some kind of testing at nearly every level." Loose classification of levels, the only line on it.
- `philosophy/feedback-loops.md:19` — "**Change.** Something we believe we can do; the compiler and the tests answer." Tests as the innermost feedback.
- `philosophy/atomic-commit.md:23` — "Fold: ... a green step and the refactor that follows it; tests on one unit of behavior, which ask one functional change." The phrase "unit of behavior" verbatim; several tests on one behaviour belong together (adjacent to merging correlated tests).
- `philosophy/atomic-commit.md:11` — "All of it: production and its tests together". Tests travel with the behaviour.
- `philosophy/atomic-commit.md:26` — "What stands is validated at once, by shape for a move, by the tests for a behavior."

Peripheral, each one idea touched in passing:

- `philosophy/make-the-change-easy.md:48-52` — table: Refactor / tests "preserved"; Redesign / "can break"; Feature / "change with it". Tests bound to behaviour survive a refactor.
- `philosophy/mechanical-refactoring.md:13` — "Tests confirm the move; they are not what makes it safe." and `:42` — "A refactor does not change the underlying model, so tests and observable behavior are preserved."
- `philosophy/change-inertia.md:33` — "tiny bounded contexts, each ... free to keep the architecture, test strategy, model, and style that work in its context." and `:27` "the approach to mocks" as a team convention. Classification and strategy depend on the team and its scope.
- `philosophy/batch-size-economics.md:17` — "TDD and an automated pipeline cut it a lot." and `:52`. TDD as a cut in transaction cost.
- `philosophy/4e-cognition.md:20` — "Fast feedback drove TDD". TDD as a cognitive practice.
- `philosophy/agentic-extreme-programming.md:13` — "Testable code is better cut; better-cut code ships faster." and `:27` "trunk commits without fast tests and small steps are worse than branches."
- `philosophy/compounding-decisions.md:41` and `:53`, `philosophy/planning-is-everything.md:11`, `philosophy/agentic-trunk-based-development.md:33` — tests as a check between steps / an epistemic action / "self-correcting like a failing test". Non-regression role, no doctrine.
- `skills/clean-code-python/SKILL.md:26` — "The decision takes values and returns values, testable without a double." The only know-how line touching test doubles. Also `skills/clean-code-python/SKILL.md:107`, `skills/clean-code-ts/SKILL.md:76`, `skills/clean-code-kotlin/SKILL.md:75` — "cohesive behaviour that is composable, testable, and injectable" on domain services (the work file's discount example is a domain service).
- `rules/documents.md:19` — "Remove scaffolding so it does not outlive its purpose: debug traces, temporary files, a done work file." The general form of "guiding tests are scaffolding and go"; tests are not in its list.

Harness-side hits, for the other surveyor (not counted): `philosophy/level-design.md:44-50` (§Probes), `skills/kaizen/SKILL.md:24,64`, `philosophy/process-units.md:42`, `philosophy/three-layer-harness.md:17` and `philosophy/harness-shape.md:33` (Pareto head / fat tail: the 80% heuristic in its general form), `philosophy/guest-codebase.md:53`, `skills/study-making/SKILL.md:12-13`.

### CONTRADICTS (4, none frontal)

No passage pushes one test class per class, mocks everywhere, one assert per test, or tests that always stay. What exists is tension:

- `philosophy/continuous-design.md:37` — "each object specified from its own outside by tests at the inner loops". The unit named is the object, in the vocabulary of outside-in (Freeman & Pryce) TDD; nothing says these tests are guides that go. Against the unit of behaviour and the consolidation, and against `domain-first-implementation.md:9` in the same corpus.
- `philosophy/context-splitting.md:22` — "one sub-agent per workflow step ... (TDD → test-writer, green implementor, refactorer)", with `:12` and `:20` "Two hats (Beck), one at a time. One hat per context". TDD by the letter, frozen into a three-agent pipeline with a mandatory green; against the fluent practice (several tests at once, a change with no test first).
- `philosophy/agentic-extreme-programming.md:13` — "turn all the knobs to 10 (Beck)", and `philosophy/batch-size-economics.md:52` "the knob is at 10". Weak: the files argue practices are complements, not that each is kept to the letter, but the wording reads against "applied to the measure of what one can do".
- `philosophy/atomic-commit.md:11` — "production and its tests together", read with `:23`. Weak: says nothing on a test that leaves; a reader can take it as "every test written lands and stays". Silent rather than contrary.

Practice, not doctrine: `skills/review-walkthrough/board/test/` holds four test files, each named after one source module (`solver`, `direction`, `scene`, `diff-form`); `skills/review-walkthrough/README.md:40` only says how to run them.

### WOULD CHANGE (9)

Candidate hosts, by widening an existing file:

- `philosophy/continuous-design.md:35-51` — strongest candidate. Evidence: already holds the acceptance test, the driving port, the end-to-end distinction, outside-in TDD, the ATDD loop, tests versus design as constraints. Cost: the file's thesis is code-as-specification and it is already 83 lines; the testing doctrine would be a second thesis in it. At minimum line 37's last sentence changes (the object as unit).
- `philosophy/domain-first-implementation.md:9` — second candidate. Evidence: the Cooper sentence and "domain and fakes" are the theme's first idea, and the file is 18 lines. Cost: its thesis is the order of exposure; testing would outgrow it. At minimum it becomes the pointer to wherever the doctrine lands.
- `philosophy/feedback-loops.md:21` — host for the loose classification only. Evidence: the single line already refuses to place tests in the loops. Modification: that line widened to say what a level depends on.
- `philosophy/atomic-commit.md:23` — host for the consolidation's merging half only. Evidence: "tests on one unit of behavior" folded into one change. Modification: line 11 qualified so that "its tests" are those that stay.

Passages to realign wherever the doctrine lands:

- `philosophy/context-splitting.md:12,20,22` — the TDD three-agent example, to square with a fluent TDD or be replaced by another example of the temporal cut.
- `philosophy/make-the-change-easy.md:48-52` and `philosophy/mechanical-refactoring.md:42` — the Tests column ("preserved / can break / change with it") is where "a guiding test anchors an implementation choice" meets the refactor/redesign split: a line or a pointer.
- `philosophy/navigation/tags.md` and `philosophy/README.md` (walks, line 116 fork) — no testing tag, no index line; the host's tags and its README line change.
- `skills/clean-code-python/SKILL.md`, `skills/clean-code-ts/SKILL.md`, `skills/clean-code-kotlin/SKILL.md` — no testing know-how at all. If the doctrine is to reach an agent writing code (work file line 35: "the code-writing skills ... build on it"), these are the only existing know-how files that could take it, as a section plus a `Rationale:` ref.
- `rules/documents.md:19` — the scaffolding list, if guiding tests are to be named among what does not outlive its purpose. Optional: one word.

---

## Survey: "Test-first, for agents too" against the current harness

Theme: `harness-domain.work.md` lines 57-112, two halves: (1) what test-first buys, (2) practices and cognitive load, plus the exaptation thesis (line 59).
Scope read: all of `philosophy/` (71 files, README and navigation/tags.md included), `rules/`, every `skills/*/SKILL.md` and companions, `agents/`, `CLAUDE.md`, `.claude/CLAUDE.md`, `docs/harness-layout.md`. Paths below are relative to `/Users/josian/.claude/`.

Counts (one per bullet): SAYS IT 47, CONTRADICTS 12, WOULD CHANGE 26 (6 absences, 8 passages to rewrite, 12 candidate hosts). The 3 premise notes are counted apart.

### Premises the harness shows to be off

- **"No home in `philosophy/` today, four scattered lines"** (work file line 37) undercounts, at least for test-first. Beyond `continuous-design`, `domain-first-implementation`, `feedback-loops`, `atomic-commit`, TDD or tests-as-process appear in: `context-splitting.md:12,20,22`, `4e-cognition.md:20`, `batch-size-economics.md:17,52`, `compounding-decisions.md:41,53`, `planning-is-everything.md:11`, `mechanical-refactoring.md:13,42`, `make-the-change-easy.md:48-52`, `parse-dont-validate.md:15`, `change-in-place.md:11`, `agentic-extreme-programming.md:13,27`. No home is still true; "four lines" is not: about a dozen files would be touched or repointed.
- **"The testing skills, the code-writing skills ... all build on it"** (line 35): no testing skill exists in `skills/`, and the three `clean-code-*` skills hold no test-first know-how at all, only the word "testable" (three lines). No rule mentions tests. In the live harness test-first is philosophy-only, and thin.
- Not a false premise, but a live divergence the theme does not mention: the harness's only written agentic form of TDD is the strict three-role cut (`context-splitting.md:22`), the opposite of "the green is usually skipped by an agent".

### SAYS IT

#### Half 1: what test-first buys

The interface seen from outside; test and implementation in different contexts
- `philosophy/context-splitting.md:22` "one sub-agent per workflow step, composed with only that step's skills and context (TDD → test-writer, green implementor, refactorer)": test and implementation in different agent contexts, already written, as a temporal cut.
- `philosophy/context-splitting.md:12` "Different types of operation require different skills (the two hats of TDD)": the mental-context version.
- `philosophy/continuous-design.md:37` "outside-in TDD: each object specified from its own outside by tests at the inner loops": the signature thought from outside (but see CONTRADICTS, per-object).
- `philosophy/domain-first-implementation.md:11` "the engineer is its first consumer, at once: the first feedback is the domain expressed": first-consumer idea, stated of the engineer, not of the test.
- `philosophy/continuous-delivery.md:23` "driving from the domain, its first consumer is the engineer": same, second site.
- `skills/clean-code-python/SKILL.md:108` "A dependency is a `Protocol`, declared by the consumer, in the consumer's words": the consumer-side signature, as know-how.
- `skills/clean-code-ts/SKILL.md:12` (also kotlin:12, python:14) "Intention-revealing interfaces (Evans): a reader digs into a function to see how, never to understand what": the what over the how, without the test.

The red, the green, the live status as a stop condition
- `philosophy/compounding-decisions.md:41` "Check between steps. A check does not reset the chain, it shortens it to what the check misses ... Tests, a script that validates an output": tests as checks, and a check has a miss rate; the nearest thing to "a test never seen red is unproven". Partial.
- `philosophy/continuous-delivery.md:13-15` "The invariant: always working, zero regression. Works now: not 'will work once the next stage lands'": everything works at any point, so the work can stop; said of commits, not of the red-green cycle.
- `philosophy/make-the-change-easy.md:48-52` table "Refactor | nothing: the model holds | preserved | the shape of the diff ... Feature | what the code does | change with it | the tests": what validates the tinkering inside, per kind of step.
- `philosophy/mechanical-refactoring.md:42` "A refactor does not change the underlying model, so tests and observable behavior are preserved": the inside reshaped on shape alone, tests holding.
- `philosophy/atomic-commit.md:23` "Fold: an addition and its polish; a green step and the refactor that follows it": the green is not a state worth keeping on its own; partial support for "the green keeps its place, often skipped".
- `philosophy/atomic-commit.md:36` "By hand, the atomic commit is the smallest change one can think of, taken for the epistemic action ... Agentic, generation is cheap and the price moves to validating": the same practice kept for an agent for another reason, the shape of the theme's argument.
- `philosophy/continuous-design.md:51` "make it work is passing the test roughly, making it right is the design": green and refactor named, at the acceptance level.

Immediate, localized feedback
- `philosophy/4e-cognition.md:20` "Fast feedback drove TDD; with an agent it drives the shortest possible turn".
- `philosophy/feedback-loops.md:19` "Change. Something we believe we can do; the compiler and the tests answer."
- `philosophy/planning-is-everything.md:11` "the compiler, the tests and the runtime compute the consequences of a change faster than the engineer can simulate them".
- `philosophy/batch-size-economics.md:35` "A small batch exposes each change alone": localized, against the combinatorics (n(n−1)/2 pairs, same line).
- `philosophy/domain-first-implementation.md:9` "A whole project can run as a CLI with no database until its algorithms are validated": no whole workflow to build first.
- `philosophy/parse-dont-validate.md:15` "The feedback is the fastest there is: the checker, in the editor, before any test runs": a loop inside the test's.

The minimum of code; over-engineering
- `philosophy/batch-slicing.md:15,19` "Each piece is pulled: built because its user asks for it ... All of CRUD when only read is used": only what is asked for, at increment level, not at test level.
- `philosophy/aggregates.md:15` "Anything not forced stays out, which is why well-derived aggregates come out small": the same minimum, derived from invariants.
- `rules/documents.md:14` "LLMs carry an additive bias (Adams): they add beside, and keep": the agent bias, stated for documents only.
- `philosophy/context-economics.md:21` "Under pressure, the cheap local move is to add": same bias, for harness files.

That rule is a heuristic: unrepresentable instead of defensive code
- `rules/compensation.md:5` "A null check, a retry, a catch, a rule added beside a problem left in place is a compensation": defensive code named as the symptom, the root elsewhere.
- `philosophy/always-valid-domain.md:7,29` "Enforced by structure first, the invalid state unrepresentable ... If a structure can represent a state, code will produce it."
- `philosophy/parse-dont-validate.md:27-29` "Unrepresentable, therefore unchecked ... Three checks it deletes": the check removed, so nothing left to test; "not tested" itself is unsaid.
- `philosophy/continuous-design.md:63` "persistence and concurrency trouble comes from consistency boundaries left undefined (φaggregates); distributed workflows between services come from boundaries drawn wrong": almost verbatim the theme's "model tensions, prevented by larger-scale design".
- `philosophy/aggregates.md:30` "Writes split across several saves leak the transaction into the domain code: the boundary was drawn wrong": right aggregate boundaries make saving simple.
- `philosophy/immutability.md:22,31` "Concurrency at the edges ... That difficulty is usually a model tension".
- `philosophy/model-expressions.md:34` "compensate locally (ACL), a trade-off accepted, and don't let it spread": a system "sometimes to be lived with".

Testable by design
- `philosophy/agentic-extreme-programming.md:13` "Testable code is better cut; better-cut code ships faster."
- `skills/clean-code-python/SKILL.md:26` "The decision takes values and returns values, testable without a double": testability from direct outputs, the non-mockist line, as know-how. Closest existing statement of the Meszaros point.
- `philosophy/domain-first-implementation.md:9` "Its tests, written as the domain asks for them (TDD, Cooper's reading: at the use-case boundary), bring the fake driven adapters with them": fakes on the driven side only.

#### Half 2: practices and cognitive load; exaptation

- `philosophy/README.md:29` "A practice that existed before agents, small batches, trunk-based development, domain-driven design, is applied to both sides, and each file says what it did for a team and what it does for a context. Most of the software-development philosophy is about human cognition; that is the point": the exaptation thesis and the cognitive-load account, as the corpus's reading key. Applied to agentic programming, not yet to harness development.
- `philosophy/README.md:118` "every practice is sized to my attention".
- `philosophy/atomic-commit.md:28` "a stop is trivial when the path could have been taken at once and the stop lightens no cognitive load": step size set by cognitive load, already the formal criterion.
- `philosophy/batch-slicing.md:34` "Understanding sets the size, not time".
- `philosophy/mechanical-refactoring.md:48` "an epistemic action (Kirsh & Maglio): an action taken to make the problem easier to think about": a practice explained by the load it removes; line 15 "which is exactly what the small step was meant to spare".
- `philosophy/mechanical-refactoring.md:58` "Dictating each move costs more than it gives: one coarse instruction, clean up in place": the fluent actor skipping the letter, said of the agent.
- `philosophy/agentic-extreme-programming.md:13,27,29` "Good practices are complements (Milgrom & Roberts): each raises the return of the others ... One adopted alone lands in a fitness valley ... knowing why the practices work together is what holds the course": the practices as a system, and knowing the why.
- `philosophy/agentic-extreme-programming.md:23` "It is how far to go into them: how much is invested against how much comes back. Going deeper does not always pay enough": depth of practice as the one adjustable thing.
- `philosophy/harness-shape.md:43-44` "Heuristics over orders. A step says what usually works and what it is for, so the agent can tell when it has stopped working ... The limit of applicability must be felt": "knowing the heuristics well enough to see when each applies", already the rule for writing know-how.
- `philosophy/three-layer-harness.md:17` "the agent departs from a step because the doctrine still holds ... rules ... codify what worked, and what worked is Pareto-distributed": letter and spirit, the 80% rule.
- `philosophy/development-loop.md:57` "Any stage can be skipped, and a doubt leans toward action, small and controlled"; line 37 "Cheap to get wrong: JUST DO IT".
- `philosophy/constraint-types.md:19` "Enabling constraints are heuristics and principles: they guide while leaving the decision to whoever acts."
- `skills/clean-code-ts/SKILL.md:19` (kotlin:18, python:20) "Object Calisthenics, loosely": a craft practice applied to measure, in a live skill.

(Counted once each where a bullet cites several lines of one file.)

### CONTRADICTS

- `philosophy/context-splitting.md:22` "TDD → test-writer, green implementor, refactorer": a dedicated green step in its own sub-agent, against "the green is usually skipped by an agent".
- `philosophy/context-splitting.md:43` "the cuts go all the way down: one move per context, a deterministic net checking each step ... That is agentic extreme programming": the agentic ideal is the strictest letter, the smallest step, where the theme says the fluent agent applies practices to measure.
- `philosophy/harness-direction.md:27` "The refactorer makes one tiny change per invocation": same, agents given smaller steps by design.
- `philosophy/batch-size-economics.md:52` and `philosophy/agentic-extreme-programming.md:21` "An optimum on a floor is not a dosage: the knob is at 10": step size has one optimum whatever the state of whoever works; the theme makes strictness a function of state (unfamiliar ground, tiredness: smaller steps; fluent: larger).
- `philosophy/agentic-extreme-programming.md:23` "nothing to choose between them, nothing to adjust so that one does not go too far": against "they can skip much of the practices", unless skipping is read as the "how far to go into them" of the same line.
- `philosophy/agentic-extreme-programming.md:13-21` and `philosophy/batch-size-economics.md:17` "TDD and an automated pipeline cut it [transaction cost] a lot": the account of why XP practices exist is economic (complements, transaction cost falling, flow and quality correlated), not "to reduce the cognitive load of developing".
- `philosophy/batch-size-economics.md:24,39` "Mostly cost of delay. Then speculative work. Then risk ... Plus the load of holding it": cognitive load is the last of several holding costs, not the aim.
- `philosophy/4e-cognition.md:20` "Fast feedback drove TDD": a single-cause account of TDD (feedback speed), where the theme lists feedback as one of ten yields and reliable tests as the main one.
- `philosophy/continuous-design.md:37` "Below it, outside-in TDD: each object specified from its own outside by tests at the inner loops": per-object specification is the Freeman & Pryce style the theme names as the excessive case, and it sits against the unit of behaviour.
- `philosophy/continuous-design.md:31,33` "a system is not specified from its inputs and outputs ... The fault was ontological, the specification from outside": collides in wording with "the interface seen from outside ... the what and not the how"; reconcilable (line 37 puts the test inside the model) but the two vocabularies oppose each other as written.
- `philosophy/batch-size-economics.md:30` "Speculative work. Work built on an untested assumption about the product, not over-engineered code": explicitly sets over-engineered code outside the waste it counts; the theme makes over-engineering the thing test-first prevents.
- `philosophy/kairos-gates.md:33` "Any practice fits the pattern: name its moment, build the step ... met every time its moment comes": a practice as a fixed step met every time, against "fluent and adaptive ... seeing when each applies". Mild: the gate is for habits not yet held.

### WOULD CHANGE

Absent everywhere, so some existing file has to take them
- "The red tests the test": no passage. Nearest hosts `philosophy/compounding-decisions.md:41` (checks and their miss rate) or `philosophy/continuous-design.md:37`; amounts to one claim on what proves a check.
- "The green tests that the test can pass, then the live status is a stop condition": absent as such. `philosophy/continuous-design.md:51` (make it work, make it right) is the passage to widen, or `continuous-delivery.md:13-15` to point at.
- "Reliable tests as the main yield": absent. No file ranks what TDD yields.
- Direct and indirect outputs (Meszaros), the collaborator defined by indirect output, mockism named: absent; no file or skill uses "indirect output", "mock" as a practice, or "collaborator" in this sense. `skills/clean-code-python/SKILL.md:26-27` ("testable without a double"; "a command returns `None` and is named by its effect") is the only seam, and only in the Python skill: the ts and kotlin skills lack the line.
- "Agents over-engineer" as a code bias: stated nowhere for code (`rules/documents.md:14` for documents, `change-in-place.md:11` for a different bias, rewriting beside). `batch-size-economics.md:30` would need its "not over-engineered code" squared with it.
- "What cannot be tested probably need not exist" and "not every guarded edge gets a test": absent; `always-valid-domain.md` and `parse-dont-validate.md:27-29` stop at "unchecked", one sentence short of "untested".

Passages to rewrite for the theme to hold
- `philosophy/context-splitting.md:22` (and 12, 20): the three-role TDD example would need to stop standing as the agentic form of TDD, or be marked as the strict-letter case.
- `philosophy/context-splitting.md:43`: "That is agentic extreme programming" equates the practice with cuts all the way down; to restate as the commodity end, not the definition.
- `philosophy/continuous-design.md:37`: "outside-in TDD: each object specified from its own outside" to realign on the unit of behaviour and the non-mockist line.
- `philosophy/feedback-loops.md:21` "Tests are not placed in these loops: we mostly use ATDD": a disclaimer standing where the test-first process would be placed; loop 7 is the red-green loop unnamed.
- `philosophy/4e-cognition.md:20`: "Fast feedback drove TDD" to widen or repoint once TDD has a fuller account.
- `philosophy/agentic-extreme-programming.md:21-23` and `batch-size-economics.md:52`: "the knob is at 10 / not a dosage" to reconcile with strictness set by state; the seam is already there ("how far to go into them").
- `skills/kaizen/SKILL.md:24,64` "decision ──▶ edit, commit ──▶ probe, when possible": the probe runs after the edit, so it is never seen red; the exaptation of "the red tests the test" would reorder the round. Line 64 already keeps "the unwanted one ... beside" the expected output, and line 91 "A skill is written from mocks ... validated" is expected-output-first for a new skill only. (Kaizen proper is another surveyor's.)
- `skills/clean-code-{ts,kotlin,python}/SKILL.md`: the only code-writing skills carry no process know-how; if test-first is to reach an agent writing code, it enters here or nowhere in the loaded harness (philosophy is not loaded at execution).

Candidate hosts, by widening an existing file

Half 1 (what test-first buys)
- `philosophy/continuous-design.md`, section "Specified from within" (37) and the ATDD loop (51): already holds tests as executable specification, outside-in TDD, make it work/right, and at 63 the "model tensions" argument. Strongest single host; cost: it is already 83 lines and its subject is the model, not the process.
- `philosophy/feedback-loops.md`: the innermost loop (19) and the disclaimer (21) are where red-green-refactor would sit as a loop; 29 lines, room to widen. Fits "immediate localized feedback" and "stop condition", not "interface" or "emergence".
- `philosophy/domain-first-implementation.md:9`: holds Cooper's reading and the fakes; natural for "testable by design" and the mockism line; 18 lines.
- `philosophy/context-splitting.md:12-22`: the only place saying test and implementation in different contexts; host for that one bullet, after its rewrite.
- `philosophy/always-valid-domain.md` / `parse-dont-validate.md`: host for "that rule is a heuristic too", one sentence each.
- `philosophy/atomic-commit.md:21-36`: host for "the green usually skipped": it already folds the green into the refactor and already has the "by hand / agentic" pair.

Half 2 (practices and cognitive load; exaptation)
- `philosophy/agentic-extreme-programming.md`: tags `practices`, the system claim (13, 27), the theory needed to hold course (29), an "Agentic" section (33-42) that today lists only harness practices. Evident host; needs its economic account joined to the cognitive-load one and "knob at 10" squared with strictness by state.
- `philosophy/atomic-commit.md:28,36`: already holds the cognitive-load criterion for a step and the human/agent contrast; host for "smaller steps on unfamiliar ground".
- `philosophy/harness-shape.md:43-44` and `three-layer-harness.md:17`: already say heuristics over orders and the felt limit of applicability, for harness elements; host for "knowing the heuristics well enough to see when each applies" read as exaptation.
- `philosophy/README.md:29`: already states "a practice that existed before agents ... applied to both sides"; the exaptation thesis is a widening of this paragraph from agentic programming to harness development.
- `philosophy/model-tiers.md:9-12` and `context-economics.md:9`: hosts for "depends on the model / on the state": tiers are set by decision content, and "the model ... goes back to its dispositions" past the soft limit is the agent's analogue of tiredness. Neither mentions step size today.
- `philosophy/model-phenomenology.md:46-47,66` (veteran, recruit; "keyboard, language, IDE, the extraneous load"): holds the fluent/non-fluent distinction and friction-as-load, on the model side; a possible pointer target, not a host.

---

## Survey: the kaizen skill and testing the harness

Theme: `harness-domain.work.md` lines 22, 49-50, 54, 114-118, 192-198.
Read: the work file, all of `skills/kaizen/`, `tools/`, `hooks/`, `agents/`, `docs/harness-layout.md`, both `CLAUDE.md`, `rules/`, every `SKILL.md`, and `philosophy/` (the harness-design files whole, the others by grep then the hits in context).
Paths are relative to `/Users/josian/.claude`.

Counts: SAYS IT 21 · CONTRADICTS 9 · WOULD CHANGE 14.

### Premises checked

| # | Premise (work file) | Verdict |
|---|---|---|
| P1 | l.54: "The `kaizen` skill has no such step and no evaluation to change" | True, with a nuance. No end-of-session step exists (the session figure has four rows: load, opening, round, handover; none closes). No evaluation is stored anywhere in the repo. The nuance: a per-round probe exists (`skills/kaizen/SKILL.md:64`) with a brief, an expected output validated by the user and an unwanted output kept beside it. Those live only in the conversation and the private temp file, which "survives `/clear` in the same environment, not a container restart" (`:19`). |
| P2 | l.116: diagnosis climbs bottom-up "as written today in `philosophy/kaizen.md` and the skill" | Half true. The skill's doctrine says it (`SKILL.md:11`). `philosophy/kaizen.md:13` says "Triage climbs", but its flowchart (`:15-26`) asks "doctrine violated?" first and "know-how wrong?" second. The skill's verdict table (`SKILL.md:57-62`) is four flat cases, not a climb. The criterion "know-how added with no doctrine above it, go up" is written nowhere. |
| P3 | l.116: suspension, steering, destination and Lakatos "both in `philosophy/three-layer-harness.md`" | True (`:17`, `:19-28`, `:50`). The Lakatos sentence does not say which layer is the hard core: it sits in the paragraph about the doctrine being fixed during execution, so it reads as doctrine = core, know-how = belt. |
| P4 | l.117: application descends "since the philosophy produces the doctrine and the doctrine the know-how" | The principle is written (`three-layer-harness.md:48`, `abstraction-ladder.md:22`). The skill has no descent: an edit lands at the lowest layer and stops there. |
| P5 | l.37: testing has "no home in `philosophy/` today, four scattered lines" | True for craft testing. For testing the harness there is a fifth place, not listed: `philosophy/level-design.md:44-50`, a whole section named "Probes". |

### Kaizen today vs wanted

#### Steps today (`skills/kaizen/SKILL.md`, 96 lines; one companion, `scripts/grab-kaizen-file.sh`)

```
 load      silent: the core, philosophy/navigation/navigation.sh tag kaizen            :22
 opening   grab-kaizen-file.sh makes the private temp file; misses grouped by pull,     :23, :36
           numbered; the user picks; the rest dropped
 round     one group per turn:                                                         :24, :55-64
             evidence ─▶ attractors ─▶ verdict ─▶ decision ─▶ edit, commit ─▶ probe, when possible
             philosophy-scout names the files; rationales of touched files read before the edit
             verdict: one of four flat cases (:57-62)
             "the same pull elsewhere in the harness" asked (:55, :82)
             probe: a real case from the session, fresh sub-agents of the element's type,
                    counted against an expected output the user validated once (:64)
             temp file distilled: selection, evidence, transcript anchors, next open move
 handover  across /clear: the temp file's absolute path                                :26
```

No closing step. No step named after a layer. No store for probes. The section "Writing an element" (`:84-94`) is a reference list, not a step.

#### Steps the work file wants (l.54, l.114-118)

```
 diagnosis    climbs:   know-how ─▶ doctrine ─▶ philosophy
 application  descends: philosophy? ─▶ doctrine, in a new or an existing bounded context ─▶ know-how
 probe        test-first, drives the one agreed change; a first judgment: stays or goes
 end          a forced stop: all tests rechecked: keep them all? merge some? one missing?
 leaves       a changed harness and a changed harness evaluation
```

#### The gap, step by step

| Wanted | Today |
|---|---|
| Diagnosis climbs | In the doctrine (`:11`), not in the round: the verdict table is flat |
| "Know-how with no doctrine above it" sends up | Absent everywhere |
| Application descends, three steps | Absent. Nearest: "A fix that contradicts its rationale: one of the two changes, explicitly" (`:12`), a check, not a walk |
| Doctrine placed in a bounded context | No notion of context in the skill; its one grouping verdict is "what loads together" (`:59`) |
| Probe first | Probe last: "edit, commit ──▶ probe, when possible" (`:24`) |
| First judgment: this probe stays or goes | Absent. Only "The brief is the constant: never edited between rounds" (`:64`) |
| End: three questions on all tests | Absent, and the session has no end |
| A changed evaluation | No evaluation exists |

#### Tooling that exists for probing or evaluating the harness

| Thing | What it is | Used for probing today |
|---|---|---|
| `tools/bare-claude` (+ `bare-claude.d/settings.json`) | "Run a bare claude agent, its context blank: none of the user's rules, hooks, skills or plugins; its tools are Read and Edit" (`tools/bare-claude:4`). One prompt in, stdout out, on the subscription | Referenced by no skill, rule or philosophy file. Known to agents only through `run doc claude` at SessionStart |
| Fresh sub-agents | The kaizen probe's runner (`SKILL.md:64`) and level-design's (`level-design.md:46`) | Yes. They are not blank: `docs/harness-layout.md:17` "Claude, main session and subagents: edit `CLAUDE.md`", so every such probe runs with the always-on rules loaded |
| `skills/kaizen/scripts/grab-kaizen-file.sh` | Creates or reopens `kaizen-*.md` in the private `TMPDIR` | Holds the session's distillate, temporary |
| `tools/tests/test_temp_storage.py` | `unittest` on the tools' temp storage (5 tests) | Tests tool code, not agent behaviour |
| `tools/README.md:13-19` | `# model-coupled:` comment; "At a model change, `grep -r model-coupled tools/` lists what to recheck" | The only written regression recheck; manual, tools only |
| `agents/` | `philosophy-guide`, `philosophy-scout` | No probe, judge or eval agent. Commit `543ebee`: "transcript-attractor-analyzer dropped, only an agent can diagnose itself" |
| `hooks/` | `make-tmpdir`, `document-tools-for-cloud-sessions` | Nothing for probing |
| `skills/agentic-patterns/SKILL.md` | A pointer to an external catalogue fetched by `curl` | Not inspected: content is outside the repo |

No eval runner, no stored case, no expected-output store, no pass-count record anywhere in the tracked harness.

### SAYS IT (21)

#### Diagnosis climbs, the layers, Lakatos

1. `skills/kaizen/SKILL.md:11` "Feedback lands at the lowest layer that absorbs it: the know-how first, the doctrine when the know-how could not, the philosophy only when the understanding of the activity changed." The climb, whole, as doctrine.
2. `philosophy/kaizen.md:13` "Triage climbs the abstraction ladder (φabstraction-ladder): the lowest layer that can absorb the failure takes it."
3. `philosophy/kaizen.md:9` "Most changes land in the know-how; some in the doctrine, when a failure goes beyond it; a few in the rationales".
4. `philosophy/abstraction-ladder.md:42` "| Feedback | philosophy on trial, last | know-how, first | φkaizen |"
5. `philosophy/embedded-reflexive.md:24-28` the climb as three depths: "Single loop (Argyris & Schön) ... the know-how", "Double loop ... the doctrine", "Orient (Boyd) ... the philosophy".
6. `philosophy/three-layer-harness.md:17` "Lakatos's research programmes have the same structure: a hard core never targeted from inside, and a protective belt that absorbs the anomalies."
7. `philosophy/three-layer-harness.md:19-28, 50` the figure "navigation / steering / suspension" and "the know-how is the shock absorber, the doctrine the steering, the philosophy the navigation. A bump never changes the destination".

#### Application descends

8. `philosophy/three-layer-harness.md:48` "Upward, as feedback ... Downward, as consequence: a change in a layer trickles down into every layer below it." Both directions, in a section already titled "Two directions".
9. `philosophy/abstraction-ladder.md:22` "**Trickle down.** A change made on a rung is a consequence for every rung below."
10. `skills/writing-philosophy/SKILL.md:41` the agent stops to raise "a rule or skill this file underpins: a practice at odds with it, or one it should crystallize"; `:111` "old rules repointed". The descent from the philosophy exists, in another skill.
11. `skills/kaizen/SKILL.md:12` and `philosophy/metis-kairos.md:44` "a fix that contradicts the philosophy is a disappointment that reached the top, and one of the two changes, explicitly". The top-down check, as a guard.

#### The probe as Snowden's probing

12. `philosophy/three-layer-harness.md:34` "Tuning it is Cynefin's complex domain: probe, sense, respond; act, watch the agent, adjust, again." Said of the know-how only.
13. `philosophy/level-design.md:44-50` section "Probes": "probes are cheap to send, like playtests: a cognitive walkthrough (Wharton, Polson, Lewis) handed to a sub-agent of the type designed for, with nothing shared, asked what it understands."
14. `skills/kaizen/SKILL.md:64` the probe step whole: "Fresh sub-agents of the type the element is for each produce what the element governs, and the edit is judged by how many of them reach the expected." This is "a few probes sent, to see how many answer" (work file l.49).
15. `philosophy/harness-elements.md:16` sub-agent: "an intention: a task to handle, or a probe"; `philosophy/process-units.md:42` "**The dispatch is the probe.**" The probe is already a role an element takes, not an artifact.
16. `philosophy/kairos-gates.md:31` "before the work starts, the metrics it will move and the hypothesis it tests, written down"; `skills/study-making/SKILL.md:12` "Say the hypothesis, then probe it". Test-first, as a gate example and as a study doctrine.

#### Evaluation as non-regression, what stays

17. `skills/kaizen/SKILL.md:55` "a line is tested against the cases it was right about, and one that would now miss them is the pendulum." Non-regression, done by reasoning in the round, run on nothing.
18. `skills/kaizen/SKILL.md:64` "The user validates the expected output once, and the unwanted one is kept beside it." A red and a green, both recorded. "The brief is the constant: never edited between rounds."
19. `rules/documents.md` (Bureaucracy) "Remove scaffolding so it does not outlive its purpose: debug traces, temporary files, a done work file." The guiding probe that goes, as a general rule.
20. `philosophy/kaizen.md:39` "A fix written at the first cause has the shape of the incident: a rule for a situation that will not come back." The same criterion the work file applies to a test (l.50: a tweak toward a local attractor is an implementation detail), written for a fix.

#### The three scopes

21. `philosophy/continuous-design.md:37` "The acceptance test is written wherever the domain logic expresses the use case, often the driving port, in one bounded context ...; the end-to-end test, the whole deployable service from its entry point, is another thing." Context scope and workflow scope, for software. With `philosophy/change-inertia.md:33` "each free to keep the architecture, test strategy, model, and style that work in its context" and `philosophy/feedback-loops.md:21` "anchor some kind of testing at nearly every level": the loose classification.

### CONTRADICTS (9)

1. **Probe last, not first.** `skills/kaizen/SKILL.md:24` "decision ──▶ edit, commit ──▶ probe, when possible" and `:64` "An edit is probed before its round closes". The probe checks an edit already committed; it cannot drive it, and it is never seen failing on fresh agents before the edit. Idea 5 has it "test-first, drives an agreed change".
2. **The probe points at one file.** `skills/kaizen/SKILL.md:64` "a pointer to the edited element alone". The work file's element scope is "bounded by where it applies, not by a file: several elements may be integrated inside it" (l.194).
3. **A workflow-scope test is argued against.** `philosophy/level-design.md:48` "Running the real task is rarely the cheaper test: in a complex domain, interactive with the human, it does not repeat and it costs the human too."
4. **Two rules on when a probe runs, neither test-first.** `philosophy/level-design.md:50` "No probe is forced when the answer is obvious. One is run when a section is redesigned around an attractor in doubt." against `skills/kaizen/SKILL.md:64` "whenever what it governs can be produced on demand". The two already disagree with each other.
5. **"What loads together" is the skill's only grouping.** `skills/kaizen/SKILL.md:59` "several pulls on the same agent ──▶ level design: what loads together, where each sits". The draft says "the context is not what loads together" (work file l.182). A descent into "a new bounded context or an existing one" has no counterpart verdict.
6. **Evaluation is use, by design.** `philosophy/harness-direction.md:15` "the one encoding sees the encoding fail, in the next session"; `:11` "Watching for the moment a filter stops working ... is the constant adjustment of kaizen"; `philosophy/kaizen.md:7` "feedback from runs". Regression is caught in the next real session; no artifact is meant to hold it.
7. **The philosophy step belongs to someone else.** `philosophy/embedded-reflexive.md:28` the philosophy is rewritten by "the engineer alone"; `skills/writing-philosophy/SKILL.md:14` "Nothing is anchored before it was talked through with the user". A kaizen step "does it touch the philosophy" that then edits it crosses into that skill's session.
8. **Triage order.** `philosophy/kaizen.md:15-26` asks "doctrine violated?" before "know-how wrong?", and `:33` "Most failures are the first kind." The first question is on the doctrine, not the know-how; the work file's climb starts with "only the know-how changes, stay down".
9. **Edits land at once; nothing waits for an end.** `skills/kaizen/SKILL.md:10` "a decision taken is written at once, and the next round starts"; `:55` "the edit lands before the next group"; `.claude/CLAUDE.md` "A change is committed the moment it is made". Compatible with a final consolidation of tests, but the session as written has no final moment to hang it on, and `philosophy/kaizen.md:45` gives the reason: "agent-side triggers for 'session end' are undecidable".

Framing to watch, not counted: "probe" already names five things (a prototype, `prototypes-are-probes.md:7`; a dispatch, `process-units.md:42`; a study's check of the terrain, `study-making/SKILL.md:12`; a cognitive walkthrough, `level-design.md:46`; the kaizen edit check, `kaizen/SKILL.md:64`), and "test" in `harness-elements.md:7, 11` is a placement criterion ("the test that tells it is in the right place"), not a run.

### WOULD CHANGE (14)

#### `skills/kaizen/SKILL.md`

1. `:21-28` the session figure: gains a closing row (the forced stop, the three questions) and loses its end-less shape.
2. `:24` the round's chain: the probe moves ahead of the edit, or is split into a before and an after.
3. `:57-62` the verdict table: recast from four flat cases into the climb, with the "no doctrine above" case added.
4. `:55` the round's turn ("the lines that change; the same pull elsewhere"): gains the descent, philosophy then doctrine then know-how, and the question of which context holds the doctrine.
5. `:64` the probe paragraph: "a pointer to the edited element alone" widens to the unit of behaviour; a first judgment on whether the probe stays is added.
6. `:19, :24` what the temp file holds ("the selection, evidence, verbatim transcript search anchors and next open move"): a probe that stays cannot live in a file that dies with the container; either the list grows or the kept probes go to a tracked place that exists already.
7. `:3` the description, "any work on the harness: a rule, a skill, an agent, a tool", and `:84-94` "Writing an element": cut by kind of element; a descent by context has nowhere to sit in them.
8. `:96` the Rationale line: gains whatever file ends up holding the testing doctrine.

#### `philosophy/`

9. `kaizen.md:11-33` Triage: the flowchart and the two-row table hold diagnosis only. Application (the descent), the probe and the evaluation are absent from the file; its thesis (`:7`) names one output, "changes to the harness", where the work file names two.
10. `three-layer-harness.md:46-50` "Two directions": already the home of up and down; becomes the place kaizen's two directions point to. `:17` the Lakatos sentence says which layer is the core. `:34` "probe, sense, respond" is confined to layer 1, while idea 5 probes "the know-how or doctrine".
11. `level-design.md:44-50` "Probes": the existing home of harness probing. It holds the role only (a cognitive walkthrough), no scope, no stay-or-go, and its line 48 argues against the third scope.
12. `harness-direction.md:11-15`: kaizen as "constant adjustment" watched in use; a kept evaluation changes what "sees the encoding fail" means.
13. `harness-elements.md:11-19` the Test column and `:16` "or a probe": the word "test" is taken; the element-scope test of idea 5 collides with it.

#### Elsewhere

14. `tools/bare-claude:4-5` and `tools/README.md:13-19`: the one blank-context runner is tied to nothing, and the one written recheck covers tools at a model change. If the three scopes hold, the element scope needs the blank runner named where probes are described, and the `model-coupled` recheck is the existing seed of a non-regression pass.

Coupled, light: `skills/handover/SKILL.md:29` "When Kaizen itself continues, that is its temporary file" follows item 6; `philosophy/abstraction-ladder.md:42` follows item 9.

### Outside the mandate, seen in passing

- Other work files touch the theme and were not read: `design-loop.work.md:11` (a four-step descent "philosophy ──▶ doctrine ──▶ mechanisms ──▶ know-how, probed"), `risk-reporting.work.md:29` ("Headless probes, 5 rounds, 12 heavy runs"), `prompting-feedback.work.md:11` (a sub-agent for kaizen), `skills/review-walkthrough/review-walkthrough.work.md:42` (a probe checkbox).
- `plugins/marketplaces/` holds a third-party `skill-creator` with evals; it is untracked and not part of the harness.

---

## Survey: the five agent biases against the current harness

Scope read: all of `philosophy/` (70 files, `navigation/tags.md`, README), `rules/` (5), `skills/` (every SKILL.md and companions), `agents/` (2), `output-styles/talk-like-a-map.md`, `CLAUDE.md`, `.claude/CLAUDE.md`, `docs/harness-layout.md`. Paths are relative to `/Users/josian/.claude`. Core files read whole; the rest swept by grep (about 60 terms) and read at the hits.

### Premises that do not hold as stated

- **"The list has no home yet" is half false.** A `biases` tag exists, defined exactly as the list's subject: `philosophy/navigation/tags.md:15` "What agents do unprompted, from the corpus or the mechanism, and what it costs their context." One file carries it (`philosophy/backlogs-not-changelogs.md:2`). No file gathers the biases; an index mechanism for them is already there and nearly empty.
- **"context-economics points at the home once it exists": the sentence is already in the file, minus the pointer.** `philosophy/context-economics.md:9` "Much of what the harness puts in a context is set against a bias of the model. The weights pull the same at any length [...] So there is a length where the weights start to win". Only the reference is missing.
- **Two of the five are already doctrine, loaded in every session**: (a) and (c) in `rules/documents.md:14` and `:23`. Their rationale footer (`:35`) lists no file that explains (a) as an LLM bias.
- **(e) has no doctrine in the harness to go against.** The word mock appears three times, none on testing doubles as a practice. The counter-doctrine lives only in `harness-domain.work.md`.

### (a) Additive bias (Adams): adds beside, and keeps

SAYS IT

1. `rules/documents.md:14` "LLMs carry an additive bias (Adams): they add beside, and keep. It never lets up." Near-verbatim the list's line; the measures follow at `:16-19` ("Rewrite, never amend", "What is dropped is deleted, never prohibited", "Remove scaffolding").
2. `skills/writing-philosophy/SKILL.md:33` "the file is redesigned around it, and a line is added only when none exists. Additive bias (Adams) pulls the other way."
3. `philosophy/context-economics.md:21` "**Rework over adding.** Under pressure, the cheap local move is to *add*: a new file, a new rule, a new caveat [...] never garbage-collected on its own." The bias described, unnamed, no author, no mention of the weights.
4. `philosophy/backlogs-not-changelogs.md:9` "The bias: a stage done, the agent historicizes it [...] The habit is ours, engineers afraid of forgetting, and agents learned it from the corpus." The "keeps" half, as its own bias, with an origin story.
5. `philosophy/change-in-place.md:9-11` heading "## The bias": "Asked to change a working path, an agent rewrites: a new module beside the old one, plugged in at the end." The "adds beside" half, in code.
6. `skills/ongoing-work/SKILL.md:11` "distilled not appended"; `philosophy/session-state-in-documents.md:45` "a distillation step, not an append step". Measures, bias unnamed.

CONTRADICTS

7. `philosophy/systems-of-compensations.md:26` "Additivity bias (Adams): the pull is to add a layer, never to remove the cause. A political-cost ratchet holds it in place". Here it is a property of people and organisations in any complex system, not of the weights; and the word is "additivity", against "additive" in the two other places.
8. Same passage, under the heading "Why compensation, not repair": the additive bias is given as the *cause* of compensation. The list makes compensation "tied to the additive bias and distinct from it" (philosophy-ideas:20). Cause in one, sibling in the other.

WOULD CHANGE

9. `rules/documents.md:35` rationale footer: no listed file states the additive bias as an LLM's (φbacklogs-not-changelogs holds one instance). Whichever file becomes the home is added there.
10. `philosophy/context-economics.md:21`: the paragraph gains the name (Adams) or a pointer; today it restates the bias without connecting to line 9 of the same file.
11. Spelling to settle across `systems-of-compensations.md:26`, `rules/documents.md:14`, `writing-philosophy/SKILL.md:33`.

### (b) Toward action, more precisely autonomous action

SAYS IT

1. `CLAUDE.md:9` "A question is not a request to carry on the work." One instance, as posture (also philosophy-ideas:10, its own parked idea).
2. `philosophy/collaborative-production.md:82` "'Write the plan' makes the file the task, and the file wins against any instruction to stop and ask."
3. `philosophy/collaborative-production.md:81` "An unconditional stop holds; 'ask if unsure' does not."
4. `skills/kaizen/SKILL.md:66` "A gate lost to the pull of the task, a stop or a hand-back skipped: the gated action becomes the turn's deliverable."
5. `philosophy/attractors.md:38` "A skill named for executing a plan pulled weaker models to finish the whole step without a word".
6. `philosophy/4e-cognition.md:34` "Let loose, it takes the friction away, and with it the feel of model tension".
7. `philosophy/metis-kairos.md:33` "The agent's part is to recognise that something went beyond what was expected of it, instead of improvising past it."
8. `philosophy/mandate.md:19` and `CLAUDE.md:24` "overreach: scope creep, doing the rest too".
9. `philosophy/harness.md:22` "rather than acting as an autonomous robot"; `philosophy/collaborative-production.md:69` "the worst case: an autonomous run that ends in a large output to review".
10. `skills/kaizen/SKILL.md:71-77` worked example: "three pulls to the file, one to the probe" (the act of producing wins over the probe).

CONTRADICTS

11. `philosophy/collaborative-production.md:61` "autonomy is usually an accident: instructions written as 'do X' produce an agent that does X and reports". Autonomy is attributed to how the instruction is written, not to the weights.
12. `philosophy/attractors.md:38` (same line as 5): the run-on is caused by a name in context and cured by renaming; a context attractor, not a bias. Likewise kaizen's example blames loaded lines.
13. `philosophy/collaborative-production.md:59` "Interactive is its default form in this harness, not a dogma. An artifact that runs alone is legitimate when its author chose that." and `philosophy/mandate.md:39-46` (mecha suit / autopilot bar). The harness treats autonomy as a chosen mode with a dial, and the whole interaction design is set against the accidental kind: hard to read with "orthogonal to our harness".
14. `philosophy/mandate.md:75` "Upward delegation (Oncken & Wass, the monkey): the one below yields its turn with work left in its mandate" and `collaborative-production.md:50` "Interrogation". The opposite faults are named as equally real.

WOULD CHANGE

15. `philosophy/collaborative-production.md:57-71` ("Chosen autonomy") is where the harness explains autonomy; naming a pull of the weights there changes "usually an accident" of instructions into two sources.
16. The words "orthogonal to our harness" need a reading before any file moves: 13 above is the passage it has to be squared with.
17. No file gives action/autonomy a field term or a pejorative; `rules/documents.md:33` and `attractors.md:26` require one for a behaviour named as a violation.

### (c) Output shaped like its input (Conway analog; patchwriting, Howard)

SAYS IT

1. `rules/documents.md:23` "An LLM's output takes the structure of its input: the source's order, sections and overlaps survive, only the words change (patchwriting, Howard). This bias is fought actively. The file being rewritten is a source too." Measure at `:25` (prewriting, "the source closed").
2. `philosophy/walkthrough-narrative.md:19` "A telling that starts from the artifact takes the artifact's structure: patchwriting (Howard), the bias the map offsets."
3. `philosophy/asymmetry-of-communication-cost.md:29` "a rewrite to shake off the structure of the input, patchwriting (Howard)".
4. `philosophy/walkthrough-narrative.md:13` "The artifact comes in its own order: a diff by filesystem, a plan by stage, a transcript by time. Told in that order the walk has no narrative".
5. `skills/review-walkthrough/SKILL.md:15` "Never the diff's order, which is git's, alphabetical by path."; `skills/study-making/SKILL.md:67` "cite files and symbols, do not traverse file by file". Measures.

CONTRADICTS

6. `philosophy/compensations-in-software.md:33` "**Conway's law** is the anchoring: the organisation canalises the design tension into teams, roles and contracts". Conway's law already has a job in the corpus, the literal one about organisations; the analogy for an agent's output appears nowhere.
7. `rules/documents.md:27-29` "Writer-based prose (Flower) follows the order the writer met things." A neighbouring bias with its own section: order of encounter, against structure of the source. The list's example (three files, three paragraphs) fits both.
8. Scope: all three patchwriting passages speak of documents and tellings. The list's wording ("an output shaped like its input") is wider; nothing in the harness extends it to code or to a report's shape.

WOULD CHANGE

9. `rules/documents.md:35`: the rationale for patchwriting is today split between φwalkthrough-narrative and φasymmetry-of-communication-cost, each a one-line mention; neither explains it.
10. `philosophy/walkthrough-narrative.md:19`: philosophy-ideas:11 already plans to split "the map built before the telling (the bias offset)" out of this file; that split and this bias's home are the same decision.

### (d) Toward compensation: ad hoc measures, rabbit holes, yak shaving

SAYS IT

1. `rules/compensation.md:3-6` "A null check, a retry, a catch, a rule added beside a problem left in place is a compensation [...] Nothing is so permanent as a temporary fix." The measure (five whys), always loaded.
2. `CLAUDE.md:10` "Before acting: root cause, or compensation?"; `CLAUDE.md:25` "compensation: a workaround".
3. `philosophy/mandate.md:20` "**compensation**: a local fix (φsystems-of-compensations), the quick translation a spork grows from".
4. `philosophy/systems-of-compensations.md:18` "A compensation is a layer added beside a problem left in place."
5. `philosophy/attractors.md:34-41` "Reorient before compensating [...] Compensation is the last resort, and it is called that."; echoed `skills/kaizen/SKILL.md:13`.
6. `philosophy/kaizen.md:39` "A fix written at the first cause has the shape of the incident [...] The pull to write it is strong in an agent that holds only that session." The one place a compensating pull is ascribed to the agent.
7. `philosophy/metis-kairos.md:53` "scope creep, its ripple effect, or yak shaving, what the step stands on has to change first". The only "yak shaving" in the harness; "rabbit hole" appears nowhere.
8. `philosophy/map-isnt-territory.md:11` "a machete that reshapes the terrain to match the map [...] absorbs the disappointment below the belt".

CONTRADICTS

9. `philosophy/systems-of-compensations.md:7,26` frames compensation as a law of complex systems and of organisations (political-cost ratchet, legislatures at `:46`), not as a bias of the weights. Nowhere does the harness say an agent compensates *more* than a person, or unprompted.
10. `philosophy/mandate.md:17-22` classes it as one of four *faults* of a sub-agent under a brief, beside overreach, specification gaming and sweeping under the rug: a breach of mandate, not a disposition.
11. `philosophy/metis-kairos.md:53` puts yak shaving under the *scope* CCIR, next to scope creep, i.e. with overreach (bias b's neighbourhood), where the list puts it under compensation.
12. Relation to (a): see (a) 8. `rules/compensation.md:5` also folds the two together: "a rule added beside a problem left in place".

WOULD CHANGE

13. `philosophy/systems-of-compensations.md:24-26` ("Why compensation, not repair") is where the agent-side statement is absent; `:44-48` Illustrations points to φattractors as "the harness at small scale" and has no line for the agent as a compensating actor.
14. `rules/compensation.md`: states the measure with no line saying whose pull it counters (compare `rules/documents.md:14`, which opens on the bias).
15. `philosophy/metis-kairos.md:53`: yak shaving's classification, if the list's reading is kept.

### (e) Toward mockism

SAYS IT

1. Nothing names it. Every occurrence of the word:
   - `philosophy/change-inertia.md:27` "A team that wants to change a convention, the naming, the approach to mocks, its model" (mocks as a team convention, neutral).
   - `skills/kaizen/SKILL.md:91` "A skill is written from mocks: the chat as the user would see it" (mock-ups, a homonym).
2. Fragments of the counter-doctrine, none stated as testing doctrine:
   - `skills/clean-code-python/SKILL.md:26` "The decision takes values and returns values, testable without a double."
   - `philosophy/domain-first-implementation.md:13` "**Domain and fakes.** Consumer: the engineer."
   - `philosophy/atomic-commit.md:23` "tests on one unit of behavior, which ask one functional change".
   - `philosophy/continuous-design.md:37` "a good test is the executable specification"; `philosophy/feedback-loops.md:21` "we mostly use ATDD".
   - `philosophy/change-inertia.md:50` "in-memory persistence while prototyping".

CONTRADICTS

3. `philosophy/change-inertia.md:27,33`: the approach to mocks and the "test strategy" are a per-context choice ("each free to keep the architecture, test strategy, model, and style that work in its context"). A harness-wide stance against mockism has to be squared with that.
4. `philosophy/context-splitting.md:22` "TDD → test-writer, green implementor, refactorer": one sub-agent per TDD hat. Not about mocks, but it fixes a green step per cycle that `harness-domain.work.md` ("The green is usually skipped by an agent") loosens.
5. `skills/kaizen/SKILL.md:91`: "mocks" already means mock-ups in the skill loaded for all harness work; a pejorative built on "mock" lands in that basin.

WOULD CHANGE

6. No existing philosophy file holds testing doctrine (`harness-domain.work.md` says so: "No home in `philosophy/` today, four scattered lines"). Among existing files the nearest hosts for "only the collaborators of indirect output are replaced" are `philosophy/continuous-design.md:35-51` (tests as specification, ATDD loop) and `philosophy/domain-first-implementation.md:9-13` (ports, fakes). Either would be widened well past its thesis.
7. The three `clean-code-*` skills are where the measure would load at execution: none has a testing section (`clean-code-python:26` is the only line). No pejorative is chosen yet (harness-domain.work.md lists four candidates), and `attractors.md:26` makes the pejorative the form the measure takes.
8. Until the testing doctrine has a place, (e) can be listed as a bias but has nothing in the harness "set against" it, so `context-economics.md:9`'s sentence does not yet cover it.

### Candidate homes (existing files, widened)

Is "bias" the same concept as "attractor"? Two answers coexist in the corpus:

- **A kind of it, by source.** `philosophy/attractors.md:24` "The exception is a basin already in the weights. When the model goes to a behavior unprompted, the pull is there whether or not we name it; naming the violation does not carve a basin, it compensates one." and `philosophy/parse-dont-validate.md:49` "Both are basins already in the weights". Same landscape vocabulary (basin, pull); what differs is where the basin sits: weights against context.
- **Its opposite term.** `philosophy/context-economics.md:9` sets "a bias of the model / the weights pull the same at any length" against "each instruction, each attractor (φattractors)", which thins with length. Here attractor means the context-side thing the harness places, and bias what it is placed against.
- The thesis of attractors.md is context-only: `:7` "What is in context pulls what comes next". `philosophy/navigation/tags.md:13` likewise: attractors = "What sits in context". And `tags.md:15` gives biases two sources, "from the corpus or the mechanism", which neither reading above covers whole.

Candidates, with the evidence for each:

1. **`philosophy/navigation/tags.md:15` + the `biases` tag**: the home as an index, not a file. Exists, defined, served by `navigation.sh tag biases`. Carried by one file today; `change-in-place.md` (a section titled "The bias"), `systems-of-compensations.md`, `walkthrough-narrative.md`, `attractors.md` do not carry it. Modification: tag the files that hold a bias; `context-economics.md:9` points at the tag. Limit: a tag lists, it does not state the common thesis (the weights win back at the soft limit).
2. **`philosophy/attractors.md`** ("Pink elephants", `:24-26`): already holds the rule for dealing with a bias (name it only when observed, by its pejorative; reorient first, `:34-41`). Tagged `kaizen`, so loaded at every kaizen (`skills/kaizen/SKILL.md:22`). Modification: the thesis widens from "in context" to both sources, and the exception at `:24` becomes a section. Cost: a list in a file whose `:22` warns that naming carves basins, and a core file grows in every kaizen load.
3. **`philosophy/context-economics.md:9-11`**: already says what the biases have in common and why they matter. Modification: the list sits under that paragraph. Against: its own `:25` "One concept per rule file, cohesive files"; the file is about budget.
4. **`philosophy/dreamt-agent.md`** (`:11` "the LLM can dream any that its weights hold", `:23` "The weights are given."): the file on what the weights are and why only level design acts on them; 33 lines, tagged `attractors`. Modification: a section on what the dream goes to unprompted. It has no word on biases today.
5. **`philosophy/model-phenomenology.md:62-72`** ("What the agent holds: sedimented culture", "The agent's own failure mode follows: the veteran's, at scale"): explains *why* the biases are the corpus's habits, matching `backlogs-not-changelogs.md:9` "agents learned it from the corpus" and the list's "the habit of the mass of its training corpus". Already the longest conceptual file, DDD-framed.
6. **`philosophy/backlogs-not-changelogs.md`**: the only `biases`-tagged file and the only one built as bias / cost / practice. It is the template of a one-bias file, an instance of (a); widening it breaks "one idea per file" (`change-inertia.md:56`).
7. **`philosophy/harness-shape.md:53`** and `skills/kaizen/SKILL.md:89` ("only for temptations the current models produce unprompted"): the two lines that would point at the list as the inventory of what may be named.

Files that would change whichever home is chosen: `philosophy/context-economics.md:9` (the pointer), `rules/documents.md:35` (rationale), `philosophy/navigation/tags.md:15` (if "biases" is redefined or stays the index), `philosophy/systems-of-compensations.md:26` (Adams: organisations, agents, or both), `philosophy/README.md:76` only if the attractors thesis line changes.

### Biases named elsewhere, absent from the five

Stated as the agent's or the model's own:

1. Historicizing what is finished: `philosophy/backlogs-not-changelogs.md:7` "Agents historicize everything they finish" (may be the "keeps" of (a); named there as its own bias).
2. Building beside instead of changing in place: `philosophy/change-in-place.md:11` (may be the "adds beside" of (a), in code).
3. The spork, and silent choice reported as success: `philosophy/model-phenomenology.md:72` "it resolves rivalries by emitting a spork and reports success"; `philosophy/transmission-belt.md:29`.
4. Primitive obsession, shotgun parsing: `philosophy/parse-dont-validate.md:49` "basins already in the weights"; `rules/documents.md:33`.
5. Tampering, the fix shaped like the incident: `philosophy/kaizen.md:39` "The pull to write it is strong in an agent that holds only that session."
6. Taking whatever is read as a premise: `philosophy/session-state-in-documents.md:61` "A fresh context takes whatever it reads as a premise"; `philosophy/conversation-continuity.md:38` "a hunch and a validated conclusion both become premises".
7. Bias about its own work, and a leaning passed on: `philosophy/conversation-continuity.md:38` "The author is biased about it"; `:27`; `skills/handover/SKILL.md:13,22`.
8. Negation feeding what it negates (pink elephant): `philosophy/attractors.md:22` (the mechanism half of `tags.md:15`).
9. The copy pulling harder than the canonical: `philosophy/attractors.md:32`.
10. Writing with no brake on volume: `philosophy/asymmetry-of-communication-cost.md:25` "for the agent that brake is gone"; `philosophy/conversation-as-interface.md:15` "every wall of text".
11. Writing from its own context, in the order it met things: `rules/documents.md:29` (Flower); `philosophy/conversation-as-interface.md:23`; `philosophy/level-design.md:11` "The failure is the dump".
12. Reading a question as an instruction: `CLAUDE.md:9` (philosophy-ideas:10 parks it separately; likely an instance of (b)).
13. The silent guess of a lens: `skills/study-making/SKILL.md:79` "the agent assumes the algorithm lens and produces 400 lines".
14. Forcing the plan through a terrain that contradicts it: `philosophy/map-isnt-territory.md:11`.
15. Specification gaming, sweeping under the rug: `philosophy/mandate.md:21-22`, `CLAUDE.md:26-27` (as faults).
16. The opposite pulls, interrogation and upward delegation: `philosophy/collaborative-production.md:50`, `philosophy/mandate.md:75`.
17. Biases shared across validators of one model family: `philosophy/compounding-decisions.md:43`.

Named only in `harness-domain.work.md`, not in the harness: "agents over-engineer" (Test-first section).
