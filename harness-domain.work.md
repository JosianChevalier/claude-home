---
ongoing_work_file: "The philosophy file reading the harness through domain-driven design, and the rewrites it forces in its neighbours. Empty when the file is validated and landed, each open question below is settled, and the neighbours are repointed."
rank: 9
---

# harness-domain

Current step: **nothing is drafted; the survey of the existing harness is in, mapped under "Survey". Next: its themes walked one at a time, the user picking; in each, every premise found off and every contradiction is settled explicitly, in this file or in the harness file it concerns. This work modifies the current harness before it adds files.**

## Survey: what the current harness says, to settle theme by theme

Seven sub-agents read `philosophy/`, the rules and the skills against this file. Their raw reports, with every quote and line number: `harness-domain-survey.work.md`. Unverified, run on Fable where Opus was wanted, part of `philosophy/` swept by grep: a theme may be surveyed again on Opus before it is settled. The user expects most of what follows to resolve easily; found by a cold reader, it is to be made explicit all the same.

| # | theme | says it | contradicts | would change | premises off |
|---|---|---|---|---|---|
| 1 | problem space / solution space, the philosophy as exploration | 19 | 9 | 15 | 2 |
| 2 | a context is a level; designed whole, read in parts | 21 | 14 | 15 | 3 |
| 3 | contexts depend on each other; always-on rules, elements | 14 | 10 | 9 | 3 |
| 4 | testing, the craft doctrine | 22 | 4 | 9 | 1 |
| 5 | test-first for agents; practices and cognitive load | 47 | 12 | 26 | 1 |
| 6 | the kaizen skill and the tests of the harness | 21 | 9 | 14 | 2 |
| 7 | the five agent biases (`philosophy-ideas.work.md`) | 34 | 16 | 14 | 3 |

Counts are each surveyor's own; a passage may be counted by two.

Two words collide, met by themes 2, 3 and 6, and wait on a decision before the rest is written:

- "Context" is the agent's window across the corpus (`context-splitting`, the `kaizen` skill); the draft uses it bare for the bounded context.
- "Level" is what one reader has loaded (`level-design`, `dreamt-agent`, the `kaizen` skill: "what loads together"); the draft says a context is a level and is not what loads together.

The premises found off, each to confirm or to reword:

1. Theme 1. The philosophy is framed as the rationale of the solution (`three-layer-harness`, Rittel and Kunz; `harness-elements`; `docs/harness-layout.md`; `CLAUDE.md`), and as the anchor and hard core, not as the problem or the exploration. "Problem space" and "solution space" appear nowhere; the only problem and solution split is Vernon's, for software (`fractal-bounded-contexts`, the `strategic-design` skill).
2. Theme 1. "Sedimented" is a pejorative: `systems-of-compensations`, `compensations-in-software` and the compensation rule call "the accepted way of doing taken as the problem" anchoring.
3. Theme 1, open question 5. `three-layer-harness` defines only the philosophy's seam by pace; the seam between doctrine and know-how is commodification.
4. Theme 2. "A context is a level": the collision above.
5. Theme 2. "Inside a context the design goes from strategy to tactics": `fractal-bounded-contexts` and the `strategic-design` skill say the inside has no strategic existence. Doctrine is owned per file today (`harness-shape`: "Every rule and skill carries a doctrine").
6. Theme 2. "A mandate is cut the same way": both sides sit in one text, loaded by the session and the sub-agent. And "an agent holds nothing of the contexts its own does not talk to" is false of the harness as it loads: rules, `CLAUDE.md` and every skill description reach every agent.
7. Theme 3. "Kaizen builds on session design": not in the files. The `kaizen` skill carries its own state file and handover line; the one written edge runs from the `handover` skill to kaizen.
8. Theme 3. "Handover is the model" of session design: `session-state-in-documents` gives that place to the work file.
9. Theme 3, open question 3. "Always-on rules sit in every agent's context": four tiers of reach (`rules/`, `CLAUDE.md`, the output style, a scoped rule). Both answers to the question are live and unstated.
10. Theme 3. "Neighbours to repoint" lists the rule `session-design` as citing the six neighbours: it cites none.
11. Themes 4 and 5. "No home, four scattered lines": no file has testing as its thesis, but the four hold about ten passages, some fourteen philosophy files speak of tests as process, and `continuous-design` already carries the acceptance-test half. Cooper is already cited, in `domain-first-implementation`.
12. Theme 5. "The testing skills, the code-writing skills build on it": no testing skill exists and the three clean-code skills carry only the word "testable". Test-first reaches no agent writing code.
13. Theme 6. "Diagnosis climbs, as written today": the skill's doctrine says it, `philosophy/kaizen.md` asks "doctrine violated?" before "know-how wrong?", and "know-how with no doctrine above it, go up" is written nowhere.
14. Theme 6. Testing the harness has a home this file does not list: `level-design`, section "Probes".
15. Theme 7. The biases have a `biases` tag in the philosophy index and one file under it; "bias" against "attractor" has two readings (`attractors`: a basin in the weights, a kind of attractor; `context-economics`: the weights against each attractor); compensation and autonomous action are not framed as dispositions of the agent.

Confirmed as written: the `kaizen` skill has no closing step and no stored evaluation.

The strongest contradictions, beyond the premises:

- `context-splitting` holds the only agentic form of test-driven development: "test-writer, green implementor, refactorer", one move per context, a dedicated green.
- `agentic-extreme-programming`: "the knob is at 10", and the practices explained by economics, cognitive load one holding cost among several, against practices applied to the measure.
- `continuous-design`: "each object specified from its own outside", the per-object style, with no word that such tests go.
- The `kaizen` skill probes after the committed edit ("edit, commit ──▶ probe, when possible"), on "a pointer to the edited element alone": the probe drives nothing, is never seen red, and its unit is the element. Its sub-agents load `CLAUDE.md`; `tools/bare-claude`, the one blank-context runner, is cited nowhere.
- `level-design`: "Running the real task is rarely the cheaper test", against the workflow scope.

Where the changes would land, by number of themes:

- `philosophy/three-layer-harness.md`: themes 1, 2, 3, 5, 6; the centre of theme 1 (thesis and table, "Why the layers", "Two directions", which already states feedback up and consequence down).
- `skills/kaizen/SKILL.md`: themes 2, 5, 6, 7; eight of theme 6's fourteen changes.
- `philosophy/harness-shape.md`: themes 1, 2, 3, 7.
- `philosophy/harness-elements.md`: themes 1, 2, 3; elements are "a loading decision first", open questions 3 and 4 land here.
- `philosophy/level-design.md`: themes 2, 3, 6.
- `philosophy/continuous-design.md`: themes 4, 5; the strongest host for the testing doctrine and for what test-first buys.
- `philosophy/context-splitting.md`: themes 2, 4, 5.
- `philosophy/agentic-extreme-programming.md`: themes 4, 5; the host for practices and cognitive load.
- `philosophy/attractors.md`, `philosophy/context-economics.md`: themes 2, 7; candidate homes for the biases, with the `biases` tag.
- `philosophy/fractal-bounded-contexts.md`: themes 1, 2; the existing home of idea 1 on the software side.

Also in the reports: a dependency map of the harness as it stands (about twenty written edges, five clusters), seventeen biases the harness names beyond the five, seven candidate homes for them. Seen in passing, not read: `design-loop.work.md` sketches a descent from philosophy to know-how.

## The claim

One step meta: not that an agent works better in a codebase designed with domain-driven design, but how domain-driven design applies to the agentic system being built, the harness itself.

## Five files, one per idea

| # | idea | notes |
|---|---|---|
| 1 | The dialectic of problem and solution, sedimented: an accepted solution is the next layer's problem | a DDD file, not a harness one |
| 2 | A context is a level: the bridge from level design to the strategic design of a harness | name open; doctrine strategic, know-how tactical |
| 3 | Designed whole, read in parts: the boundary decides compatibility, not loading | |
| 4 | Contexts depend on each other: kaizen on session design, handover its model | packaging stays in `harness-packaging.work.md` |
| 5 | Tests follow the boundaries: element, context, workflow | two purposes kept apart: the probe, test-first, drives an agreed change of behaviour in the know-how or doctrine of one part and acts as a unit test, the cheapest; evaluation is non-regression testing, and the three levels are its scopes |

The cut into five is a first sketch, questioned by the user:

- The split is simply strategic and tactical. "Contexts depend on each other" sits on both: there are strategic and tactical patterns for it.
- "Designed whole, read in parts" is not liked as a file: it is about level design and the bounded context, and tied to the dependencies between contexts.
- The philosophy defines the domain problem. That is strategic design, so it goes with "a context is a level", since the move is from the philosophy to the contexts; or it is `philosophy/three-layer-harness.md` that is reopened and modified.
- The bridge to level design is easy, handled when needed.

The philosophy carries no boundaries, only a disposition for them. It is the exploration: as an EventStorming maps a business operation, the way the action is wanted, and the bounded contexts are found by analysing the map. It may be cut into layers of what it is about, not into contexts. Home among the five: to place, with the claim.

## Testing, high priority: a lot to write, before file 5 can stand

Why first: the whole flow rests on the ability to test it, so the testing skills, the code-writing skills and the process all build on it; and it is the core of the exaptation of craft practices to harness development.

No home in `philosophy/` today, four scattered lines (`continuous-design`, `domain-first-implementation`, `feedback-loops`, `atomic-commit`). Sources: `old-claude/skills/test/`, `old-claude/rules/test-types.md`, `~/Projects/kickstart-harness/skills/testing/SKILL.md`. Two files: the craft doctrine in a testing file with no harness in it (unit of behaviour, two kinds of tests, consolidation, loose levels); its exaptation in file 5 (the probe, what decides it stays, kaizen's consolidation, the three scopes).

Held so far, from the user:

- The unit is a unit of behaviour: the test hits a use case or a port and replaces only the driven side; several elements may be integrated inside it.
- Test-driven development writes two kinds of tests, acceptance tests apart. One sits at the boundary of the behaviour. The other guides the inside of a flow, an arbitrarily small sub-part cut to manage the internals when they are tricky: it lowers the cognitive load, one thing held in mind, the thing built progressively. A cheaper rerun is no advantage, for a human or an agent: every local unit test is run anyway.
- The tests are consolidated afterwards: only those at the right boundary are kept, and they are enough for non-regression. A guiding test kept would anchor an arbitrary implementation choice and make the inside harder to change.
- "A test written first stays" is false as a rule.
- How much an agent needs the guiding kind depends on the model: what it buys is a lower cognitive load, and when the model is good enough to generate the solution at once, that is cheaper and the work is handled directly at the boundary. Test-first works for agents for other reasons: parked, another level.
- The right boundary is what is accessible from the outside. Being reusable makes a thing accessible from the outside: known to be more than an internal of this function, a smart collection, it is tested extensively.
- All of this is heuristics, as ever: the rule of the 80%. One case of the 20% is shown: a local test, when many aspects combine and strong local rules are wanted, against the combinatorial explosion at the boundary. Its example is to find: a discount is a domain service of a pricing bounded context, accessible from the outside.
- Classification stays loose: what a level means depends on the team and its scope of autonomy.
- In the harness, the probe is a role, the unit test an artifact. Probing is Snowden's: the harness is a complex system, how it will behave is not known, so it is poked, a few probes sent, to see how many answer and what works. The artifact sometimes serves the role: a probe finds something and a unit test may follow, or a unit test is defined first and used as the probe. A probe may be a higher test or a smaller one.
 What decides whether it stays is what it tests, not how it checks: a tweak toward a local attractor, tied to the way the know-how was written and decomposed, is an implementation detail and would get in the way of the next change; a new flow or a consequent change to one is a unit of behaviour, and mostly modifies existing tests, sometimes adds one.
- Consolidation in test-driven development: each step may leave a test; at the end the tests left are looked at as a set. Most low-level, guiding tests go. Correlated tests merge, those regarding the same thing: a discount not applied under 50 euros, applied above, then the boundary at exactly 50, are one test on one behaviour. The criterion is the correlation, not the size of the steps that produced them. The old skill's step holds the merging half (`old-claude/skills/test-driven-development/SKILL.md`, "Test Consolidation — After ALL Cycles": never during the cycles, once after them); removing the tests that anchor an implementation choice is not written there.
- "One assert per test" is a rule that tried to cover a heuristic and replaced it. The heuristic: one test tests one specific piece of behaviour. That a failure should name its line is no reason: red in an area is enough to find it.
- Test-driven development is a discovery process. Held too close to the letter it is a beginner's practice, doctrinal in the bad sense; knowing its limit gives a fluent one: several tests written at once and made to pass at once, a change made with no test asked first.
- Kaizen is the same. Within a round, a first judgment already tells the tests that will stay from those that will not. At the end the iterations force a stop: all the tests rechecked, three questions asked: keep them all? merge some? is one missing? Kaizen leaves two things behind: a changed harness and a changed harness evaluation. The `kaizen` skill has no such step and no evaluation to change: to add once the philosophy stands.
- Prior art: Cooper, "TDD, Where Did It All Go Wrong", for the unit of behaviour and for deleting the tests that drove implementation details; the user's reading of DDD is founded on it.

## Test-first, for agents too: material for later files

The exaptation of craft practices to harness development is a thesis to write, after the files that explain what it stands on. Dictated ahead, to consolidate then; its file or files are open.

The claim: those who call test-driven development useless in the age of agents did not understand what it was about.

What it buys, an agent included:

- **The interface seen from outside.** Test and implementation sit in different contexts, mental or agent. The test is the first consumer: the signature of everything built is thought from its side, less biased by the internal mechanics. The focus is the behaviour, the what and not the how.
- **The red tests the test.** A test never seen red is not proven breakable; trusting it is trusting an agent's code never run.
- **The green tests that the test can pass.** Breakable, then passable: the test is fine, and the real code starts. From there the live status is a stop condition: at any point everything works and the work can stop, or the inside be tinkered with until it satisfies, on shape and cleanliness alone, without asking at each step whether it works.
- **The green is usually skipped by an agent.** The clean solution costs it no more than the fastest green, the one that excuses every sin. A deeper refactoring phase may still follow. The green keeps its place, as it did for the fluent engineer who often skips it.
- **Immediate, localized feedback.** No whole workflow to build, no combinatorics to run on it, to know which piece works: everything needed is there when the code is written.
- **The minimum of code.** Small iterations write what the behaviour requires and nothing else; agents over-engineer. "Only the code a test asks for" is not first about covering every case. In a system designed test-first, what cannot be tested is hard to observe: it takes something very weird to happen, or it cannot happen, so the case is probably not needed. It makes useless code hard to write.
- **That rule is a heuristic too.** Some concurrency and race-condition edges are hard to test and easy to guard against: not all get a test. The same goes for much defensive code. The root is elsewhere: make the invalid state or flow unrepresentable. With the right aggregate boundaries, saving, propagation and sagas get simple and such cases get rare: they are model tensions, prevented by larger-scale design. A system that has them is sometimes to be lived with, which does not mean testing them.
- **Testable by design.** Untestable design is a big issue of its own.
- **Emergence, told from where it comes: testability.** Asking what can be tested forces asking what can be observed: the direct outputs, the returns, and the indirect outputs (Meszaros), what the unit does to a dependency doing input and output. "Side effect" is too wide: it says a function is impure, not what to expect. These define the collaborators and how the calls to them are orchestrated, upstream; with that edge fixed, the classes inside are more prone to emerge naturally. It mattered less than said before agents and matters less now, though it can help.
- **Where Freeman & Pryce go too far.** Same engine, pushed into mockism: collaborators defined as levels of abstraction, with spies, so that what should be a direct output is turned into an indirect one only to have a collaborator. Named, they are named as the excessive case. The line between mockist and not: a collaborator is one of indirect output.
- A pejorative for mockism, to pick, all from the weights and unverified: over-mocking, the plain one; Overspecified Software, cause of the Fragile Test smell (Meszaros); the Mockery (Carr, TDD anti-patterns); change-detector test (Google Testing Blog).
- **The main one: the process itself yields reliable tests everywhere.** Each was seen to break. And with the unit as a unit of behaviour and the test first, everything is made testable and tested at the right boundary, without the mockism that tests at the wrong place and blocks the system from evolving.

Practices and cognitive load:

- Most practices of software craftsmanship and of XP, test-driven development among them, aim to reduce the cognitive load of developing.
- An engineer fluent in the language, the system and the domain carries little load from friction and spends the energy on the work. Rested, in flow, the conditions right, they can skip much of the practices: not dropping them, applying them to the measure of what they can do.
- How strictly the letter is kept is set by the state: unfamiliar ground or language, hard thinking, tiredness: smaller steps.
- The practices are a system, synergizing when each is gone deep into; in use, fluent and adaptive.
- This is what is aimed at with the agent: knowing the heuristics well enough to see when each applies. An agent usually does not benefit from the green; it does not never benefit.

The user's post from before agents coded effectively, a source to check against the above:

> Le TDD est une approche de développement qui vise, entre autre, à faire émerger un design et avoir un feedback rapide.
>
> Déjà, pour être sûr qu'on parle de la même chose: le TDD ce n'est pas d'écrire les tests avant l'implémentation pour flexer qu'on est fort. C'est un processus de développement récursif en 3 étapes:
> - RED: on prend le plus petit comportement que l'on souhaite implémenter, et on écrit un test, qui casse (donc rouge).
> - GREEN: on va trouver le moyen le plus rapide de faire passer le code de production pour ce test.
> - REFACTOR (ou yellow): on prend de la hauteur sur notre code, et on refactor pour que cela reste propre.
> - on retourne au RED pour le comportement suivant.
>
> Entre autre, ça sert à :
> - Avoir un feedback immédiat sans attendre que notre code soit intégré dans un flow complet qu'on galèrera à débugger.
> - Concevoir de meilleures interfaces. Notre test est le premier code client. On design en outside-in en adoptant le point de vue de ceux qui nous appellent.
> - Le processus, et le red en particulier, teste nos tests. On ne considère qu'un test est valide que si on l'a vu casser avant de passer.
> - Le green nous permet de valider la faisabilité de notre test avant de partir dans un tunnel.
> - Le yellow nous permet de se lancer dans du code propre avec un feedback immédiat sur la validité de notre code, pour qu'on sache quand s'arrêter.
> - Les petites itérations nous permettent d'écrire que ce qui est nécessaire pour le comportement souhaité.
> - Le code est testable by design, pas besoin de galérer après coup.
> - Enfin, petit bonus pas dégueulasse, tout notre code est couvert par des tests FIABLES.
>
> Et pour casser les mythes que je vois passer:
> - On ne teste pas chaque méthode de chaque classe en isolation, on teste ce qui a vocation à être utilisé de l'extérieur, ou composable à l'intérieur.
> - On hésite pas à supprimer des tests une fois qu'on a fini où à en combiner certains. Les tests sont un l'échafaudage sur lequel on s'appuie pour aller plus vite et tous n'ont pas vocation à perdurer.
> - On ne part pas à poil sans architecture ni modélisation. On fait seulement émerger les interfaces, les détails de composition, les "internals" en tout genre.
> - Les tests ne verrouillent pas le design, mais le comportement. Ils ont justement vocation à nous permettre de refactor en toute sécurité.
>
> On peut aller plus loin avec la double boucle ATDD, pour vraiment se guider vers l'objectif d'une itération produit, mais j'en parlerais peut être plus tard.

## The kaizen skill, later: cut into steps, two directions

- Diagnosis climbs, bottom-up, as written today in `philosophy/kaizen.md` and the skill: only the know-how changes, stay down; know-how added with no doctrine above it, or the doctrine itself changes, go up; up to the philosophy. The suspension, the steering, the destination; the hard core and its protective belt (Lakatos), both in `philosophy/three-layer-harness.md`.
- Application descends, top-down, since the philosophy produces the doctrine and the doctrine the know-how: does it touch the philosophy; then the doctrine, in a new bounded context or an existing one; then the know-how, updated accordingly.
- The skill is codified into those steps, with the consolidation at the end.

## Open questions, placed once the content is in

Where a thing lives is asked last: the content is gathered first, then mapped and remapped whole.

1. Which file is drafted first. Candidate: testing, since file 5 and kaizen's consolidation rest on it.
2. Where the claim and the philosophy-as-exploration paragraph live: file 2, or a sixth file the five hang from. The sixth file makes sense to the user, not decided.
3. Always-on rules sit in every agent's context: are they a context every other depends on, or outside the contexts?
4. The harness elements (rule, skill, agent, tool) as the tactical building blocks, the place `philosophy/harness-elements.md` takes in this reading.
5. `philosophy/three-layer-harness.md` defines the layers by pace of change: does it take the problem space and solution space reading, or only point here?
6. The five files' names, and the testing file's.

## After the file stands

- Prior art, from a web scout, unverified beyond its report; the user picks the ones to hear more of:
  - Böckeler, "Harness engineering for coding agent users" (martinfowler.com, Apr 2026): guides and sensors, "harness templates" bundled by service topology; asks how a harness stays coherent as it grows, without answering.
  - Heimeshoff, "The Agentic Developer Masterclass" (ddd.academy): the business domain's bounded contexts scope the agents; the harness is not itself modelled.
  - Russ Miles, "Domain Driven Agent Design" (Oct 2025): one agent, one bounded context, which this file rejects.
  - Nonnenmacher, "Your agent skill is not an anti-corruption layer" (Thoughtworks, Jun 2026): context-mapping patterns on skills and MCP, for upstream integration.
  - Mullen & Gunderman, "The Anatomy of Harness Engineering" (Google, Sep 2026): end-to-end benchmarks and micro behavioural evals; no level for a group of elements.
  - Skill evals at element level only: Anthropic skill-creator (Mar 2026), OpenAI "Testing Agent Skills Systematically with Evals", Schmid (Mar 2026).
  - Yan et al., "One Skill Too Many" (arXiv 2610.11647): a co-installed similar skill takes about one run in five while the task still passes; weakens an element tested alone and a workflow scored on completion, supports the context level.
  - SkillJuror (arXiv 2606.11543): how skills are organised changes behaviour at fixed content; why the context level is blind to the split.
  - Cautions: the loss between skills is mostly routing to a near-duplicate, not contradiction; one merged file can beat two skills (arXiv 2610.25064); a pass rate is a product decision (Husain).
  - Found nowhere: the harness as its own solution space with the philosophy as problem space; a context designed whole and read in parts by several agents; the compatibility rule; a test level whose unit is the bounded context; Cooper's unit of behaviour applied to a prompt or skill.
  - From the weights: Evans, Vernon, Brooks, Martin (screaming architecture), Cooper.
- Neighbours to repoint: `three-layer-harness`, `level-design`, `harness-elements`, `harness-shape`, `kaizen`, `fractal-bounded-contexts`; they are cited by the skills `kaizen`, `writing-philosophy`, `strategic-design`, `decision-records` and the rules `documents`, `session-design`.
- Landing chores of `writing-philosophy`: tags, index, φ links resolve.
- Packaging is another work: `harness-packaging.work.md`.

## Material: one draft, to cut into the five files

```markdown
---
tags: [harness-design, ddd, bounded-contexts, conceptual-integrity]
---

# Harness bounded contexts

**Thesis.** A harness is designed as software is in domain-driven design (Evans): the philosophy is the problem space, the harness the solution space, cut into bounded contexts. Each context is one level, one model for one kind of problem; its boundary says what an agent may hold together and what a test covers.

## Problem space, solution space

The philosophy is the problem space: my understanding of the activity, what I want to do and how I need it to operate. The harness is the solution space.

The two sediment, in a harness as in software. A solution once accepted is the problem of the next layer: the business wants revenue, the process is its solution, and the process is the problem the software is written for. The line between the spaces is never sharp; the accepted way of doing is taken as the problem, and the work starts there.

The loop closes as it does in software, where what was crystallized in the code comes back up into the process. The harness's elements and their constraints change the way I work; when they do, I revise the philosophy, because how I conceive the work has changed.

## A context is a level

A bounded context is the limit of applicability of one model (φfractal-bounded-contexts). In a harness it is a level (φlevel-design): it has conceptual integrity (Brooks), it answers one kind of problem, and everything in it pushes the agent toward the same approach.

Inside a context the design goes from strategy to tactics, and the layers follow (φthree-layer-harness):

- The doctrine is the strategic side: how I want to work with an agent on this problem, and how the agent operates to solve it. The agent cannot guess it and does not change it.
- The know-how is the tactical side, the fine implementation.
- Between the two, the doctrine is dispatched over elements: rules, skills, sub-agents, prompts (φharness-elements).

## Designed whole, read in parts

A context is designed at once and divided into units that different agents read. The agent that writes a handover is not the one that reads it; designing the two sides apart would break the model they share. One agent could read both and little would be lost. A mandate is cut the same way, between the session that briefs and the agent that receives.

So the context is not what loads together, as a bounded context is not a deployment unit: a module of a front and a part of a back are expressions of one model (φmodel-expressions), and no run executes a whole context, only one workflow on its entities.

What the boundary decides is compatibility. An agent on a workflow holds elements of that workflow's context and of the contexts it depends on. It holds nothing of the contexts its own does not talk to: they pull in other directions.

## Contexts depend on each other

Session design is a kind of problem; handover is the model and the tooling that answer it. Kaizen builds on session design, which is supporting for it: a direct dependency.

A harness laid out by kind of element, every skill in one folder and every rule in another, hides its contexts, as the old frameworks did with their models and their services.

## Tests follow the boundaries

- **One element**, a skill, a rule, a prompt, on one task: how that element changes the outcome. The unit is a unit of behaviour (Cooper), bounded by where it applies, not by a file: several elements may be integrated inside it.
- **One context**, on a whole kind of problem, blind to how the doctrine is divided among elements. The acceptance test of software, taken at the boundary of a bounded context.
- **A whole workflow**, across contexts, the closest to end-to-end.

The classification is loose on purpose: what a level means depends on the team and on its scope of autonomy.

## Related

- The limit of applicability of one model: φfractal-bounded-contexts.
- The level, designed from where the reader stands: φlevel-design.
- The layers a context is written in: φthree-layer-harness.
- One model across several media: φmodel-expressions.
```
