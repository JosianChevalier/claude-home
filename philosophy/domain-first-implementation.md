---
tags: [ddd, feedback-loops, hexagonal-architecture, constraints]
---

# Domain-first implementation

**Thesis.** What is built first sets the dispositions of what comes after, so the model comes first, constrained by nothing else; each exposure follows from it, taken for the feedback it gives.

The model is the enabling constraint of the software (Snowden, φcontinuous-design): what the software tends to become, as much as how it behaves, follows from it. Anything decided before the model constrains the model the same way, by accident. So it is built first, and dependency inversion (hexagonal architecture) keeps the rest out: the domain does not know which adapter drives it. Without that inversion the domain is the result of its exposure; with it the exposure follows the model. Its tests, written as the domain asks for them (TDD, Cooper's reading: at the use-case boundary), bring the fake driven adapters with them: domain and fakes grow entangled. A whole project can run as a CLI with no database until its algorithms are validated.

Driving from the domain (DDD), the engineer is its first consumer, at once: the first feedback is the domain expressed, whether the model holds with conceptual integrity or shows tensions (φmodel-phenomenology). From there each step exposes the domain to the next consumer that can answer a question, and no further:

1. **Domain and fakes.** Consumer: the engineer. Answers whether the model holds.
2. **Dark path.** An undocumented endpoint, a path open to chosen users. Consumer: us, chosen users. Answers whether it runs where it lives.
3. **End-user consumable**, when useful: a front for stakeholders, an API for another team to test their flow, a CLI. Consumer: stakeholders, another team. Answers whether the behavior is right.
4. **The rest plugged.** Consumer: everyone.

The outer loops, from deployment to the domain: φfeedback-loops. Releasability, the live path and the keystone: φcontinuous-delivery.
