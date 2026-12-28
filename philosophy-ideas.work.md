---
ongoing_work_file: "Philosophy files wanted someday, none in progress. Empty when each has its file or is dropped."
rank: 102
---

# philosophy-ideas

Not a priority. One line per idea; picked up with `writing-philosophy`.

- A question is a question. A model reads a user's question as rhetorical, an instruction in disguise, and acts on it; the user is probing what led to a move, mapping the attractors for kaizen. Why the question changes no file: the asking is the Observe of the loop, and acting on it starves it.
- `walkthrough-narrative` to split someday: the telling order (centre of impact outward, the pyramid), the map and camera (navigation), the map built before the telling (the bias offset). Target for the skills that walk, review, session, retrospective, next item: stable directional navigation, a fixed map the reader moves through by direction, not a walk through links.
- Explorable by construction, the other face of `exploring`: how a corpus exposes where its decisions are hidden, the module guide (Parnas), each module's secret said from outside. For code: a list of the domains at the root, each with its core statement, a lean Domain Vision Statement (Evans) per tiny bounded context, a README at each fractal level; the context map for how they interact; stereotypes (use case, port, adapter, SPI) telling a domain question from a technical one and where each kind of decision lives. The philosophy corpus already does it: thesis, tags, index.
- The fight against complexity. The model's fit to the problem is the root of most issues: with the right model, even useful accidental complexity becomes easy (sharding keys, saga strategies, a banking ledger for consistency). Where the engineer doesn't look, the harness fights useless accidental complexity by default; where they look, they fight for the essential, the model as suited to the problem as possible. State read through requisite variety (Ashby, Beer): variety not absorbed at its stage combines and climbs (φabstraction-ladder, φimmutability). Sources to read: Out of the Tar Pit (Moseley & Marks), Brooks; "obligatory complexity" is a colleague's term.
- Upgrading the harness at a model change. The know-how is the layer that absorbs the shock (φthree-layer-harness): at a new model it is reduced, or cut whole and reintegrated bit by bit; the doctrine stays. The process to write.
- The missing layer, a meta philosophy. The philosophy is increasingly about the harness, and sometimes about itself: two levels are collapsed in `philosophy/`, the documentation of the lower level of the system (how software is built, how an agent is worked with) and the documentation of the whole system written from within it (the harness, the philosophy layer itself). To clarify: which levels are hidden or collapsed, and whether the upper one gets a home of its own. Met while writing the harness read through domain-driven design (`harness-domain.work.md`).
- The biases of agents, the ones noticed and worth talking about: a list to document, more to come. Once they have a home, `context-economics` points at it: its soft limit is where the weights win back what the harness sets against these biases.
  - Additive bias (Adams): it adds beside, and keeps.
  - Toward action, and more precisely toward autonomous action, orthogonal to our harness, in wording still to find.
  - Toward an output shaped like its input, the analog of Conway's law in an organisation: three files given and a summary asked, three paragraphs come back. Patchwriting (Howard) is that bias.
  - Toward compensation, tied to the additive bias and distinct from it: beyond adding, ad hoc measures taken constantly, which lead into rabbit holes and yak shaving.
  - Surveyed against the harness, 2026-12-29: `harness-domain-survey.work.md`, seventh report, mapped in `harness-domain.work.md` under "Survey". A `biases` tag already exists in the index; "bias" against "attractor" is to settle first.
  - Toward mockism, strongly held. Left alone, an agent replaces every dependency, one test class per class, the habit of the mass of its training corpus; the result is overspecified tests that block the system from evolving. The doctrine it goes against is in `harness-domain.work.md`, "Testing": only the collaborators of indirect output are replaced.
