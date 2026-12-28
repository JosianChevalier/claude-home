---
ongoing_work_file: "Parked: the harness packaged by bounded context, not by kind of file, with explicit dependencies between packages. Empty when a way to package is chosen and tried on one context, or the user drops it."
rank: 99
---

# harness-packaging

Not started; how to do it is unknown. The reading it follows from is in `harness-domain.work.md`, then in the philosophy file that work lands.

- Today the harness is laid out by kind of file: `skills/`, `rules/`, `agents/`, as the old frameworks put all models in one folder and all services in another. Wanted: a screaming architecture (Martin), one package per bounded context.
- Packages depend on each other: session design holds handover and its tooling; kaizen builds on session design.
- Plugins are one candidate mechanism, untested.
