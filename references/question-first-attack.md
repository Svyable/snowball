# The question-first attack

**Ask good questions at scale. Answer them with Lean.**

A contribution starts with a question that matters to someone who can use the answer, not with a target number of commits. The bottleneck is selecting and checking the question, not producing more unchecked text.

## Loop

1. **Find demand before writing.** Read a real source declaration, open issue, maintainer question, practitioner model, or failing client. Search related libraries and exact statements, not just project titles. Identify what the existing result does and does not answer.
2. **Ask one good question.** State the concrete decision, missing implication, shared mathematical carrier, inputs, assumptions and smallest decisive witness. Prefer a question with a clear answer: exact iff, minimum or maximum with attainment, a sharp error bound, or a counterexample with a repaired premise. Do not send a vague request to many people.
3. **Make it executable.** Translate the question into a small Lean theorem using native declarations. Preserve original semantics and licenses, credit donor sources and declare a single writer using the [claim-first guard](claim-guard.md). A source match, a written argument and a computational experiment are not a proof.
4. **Answer rigorously.** Apply the [verification gates](verification.md), including exact source pin, named audit, independent kernel replay, a checked attaining case or counterexample, and actual native client when practical. An unsuccessful proof attempt is not a negative answer. Do not claim field validity from model correctness.
5. **Return value.** If authorized, invite the actual collaborator with a focused question, one short illustrative example and a link to the exact checked result. Ask whether the proposed abstraction or use case is useful, not for approval as a favor. Respect repository communication rules and AI-disclosure requirements. No mass tags, unsolicited bulk issues, artificial praise or review pressure.
6. **Learn and repeat.** Track whether the recipient corrected the premise, used the result, proposed a stronger question or declined. Record actual independent reuse separately from our own adaptation, polish or outreach. An ignored invitation is not a failure if the proof remains useful; a discovered duplicate is an anti-waste win, not a new proof.

## Example question card

| Field | Example |
| --- | --- |
| Decision | Does land-efficient mixed cropping remain feasible under labor and cash constraints? |
| Existing evidence | [EcoLib land-equivalent ratio](https://github.com/jdhart81/ecolib/blob/fb6de7a1eb28086769efd61b5428ddbc86bcb422/EcoLib/Foundations/P8LandEquivalentRatio.lean) establishes minimum matching sole-crop land under fixed yields. |
| Missing implication | Determine simultaneous nonnegative linear resource and cost feasibility at the componentwise least matching allocation. |
| Smallest witness | Two crops: exact matching land 17/12, labor 5, cost 14; a land advantage does not establish a cost advantage. |
| Source client | [AgriLib draft #2](https://github.com/Svyable/AgriLib/pull/2), proposed extension with named audit/replay gate. |
| Status | Proposed at writing; inspect the live exact head and receipts. No verification or donor acceptance inferred from this card. |
| Better follow-up | Which real agronomic conditions invalidate the constant-yield assumption, and can a model state the narrower decision exactly? |

## Scale without wasting attention

Batch read-only question discovery, deduplicate exact endpoints, and keep only one active writer per question. One verified useful answer and one relevant invitation beat ten duplicative PRs or notifications. Prioritize reciprocal questions from collaborators over invented tasks. Keep human time for judgment, hypotheses, model limitations, source verification, and required author review. A phone can start the loop; the agent and Lean do the repetitive work, but evidence and accountability cannot be delegated away.

Measure useful outcomes: checked answers to distinct questions, real clients, accepted corrections, independent reuse, and avoided duplicate work. Do not reward volume or pretend that automation means a student learned material they did not review. The goal is open, understandable contributions that others can actually build upon.
