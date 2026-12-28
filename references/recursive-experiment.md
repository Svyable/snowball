# Snowball the snowball: evidence-driven process experiments

A recursive method earns its keep by changing the next decision, not by increasing activity. Record the baseline decision, add one reusable mechanism, run it on the same evidence, and keep it only if the outcome improves without increasing review burden or weakening verification.

## First pilot: dependency reach, not PR count

On 2026-12-28 we read the descriptions and exact head IDs of 30 open MathEconLib PRs in three selected dependency stacks. The [snapshot](../examples/dependency-pilot.json) preserves explicit prerequisite edges and source links. This is a deliberately selected example, **not** a library-wide census or a causal estimate. Compute each root's distinct transitive descendants, counting a shared descendant once.

| Root | Direct children in sample | Distinct downstream PRs |
| --- | ---: | ---: |
| [#881](https://github.com/matheconlib/matheconlib/pull/881) | 1 | 12 |
| [#1410](https://github.com/matheconlib/matheconlib/pull/1410) | 1 | 9 |
| [#1436](https://github.com/matheconlib/matheconlib/pull/1436) | 1 | 9 |

The three reach counts sum to 30, but their union contains 27 downstream PRs: three shared descendants would be double-counted. All three have one direct child, so direct fan-out alone cannot distinguish them. Root #881 appears first in this **restricted structural ranking**; its dependent #1361 explicitly records a maintainer instruction to wait for #881. Therefore the appropriate action is to check the remaining root blocker, not to push its twelve dependents or ping their reviewers. Nothing here implies immediate mergeability, acceptance, or elapsed reviewer time saved.

This is ordinary graph reachability, not a new mathematical theorem. A Lean certificate would add value only if an executable dependency calculator became load-bearing for a decision and a proof motivated a real safety property. Do not formalize a slogan.

Next experiment: freeze a queue snapshot, rank an equal-size batch by existing triage versus dependency reach plus human readiness, measure actionable blockers resolved, duplicate checks avoided, and reviewer requests satisfied across both batches. Include misses and maintainer feedback; stop if the new rule performs worse. Observe the [SPACE framework](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/) warning against using one activity metric as productivity.

## Portable agent lingo: a small shared vocabulary

| Word | Operational meaning | Evidence required |
| --- | --- | --- |
| scout | Find a distinct opportunity without claiming it | Source link, overlap check |
| claim | Coordinate one writer on one task | Task ID, scope, owner, base revision |
| bridge | Connect existing results through a typed reusable interface | Actual imports and client example |
| falsify | Try to break a claim or assumption | Minimal counterexample or failed mutation |
| verify | Check the claimed result | Exact source/head, actual test outcome |
| replay | Recheck a proof independently | Kernel replay result, axiom audit |
| land | Merge to the stated target branch | Merge commit; distinguish fork and upstream |
| reuse | A distinct client actually uses an artifact | Client source or accepted change, not an invitation |
| prune | Retire redundant, bad or unproductive work | Why it fails, preserved useful evidence |
| snowball | Take the next verified step enabled by the preceding one | Link predecessor, result and next blocker |

A handoff can fit in one line: `CLAIM <task> | BASE <sha> | BRIDGE <source> | VERIFY <gate> | NEXT <blocker>`. A public skill provides conventions, not approval or permission. Unknown evidence stays unknown.

At 50 distinct verified question-to-answer loops, pause new starts and audit this method: time to actionable resolution, duplicate/failed paths, actual independent reuse, maintainer burden and which next questions the previous answers unlocked. Continue toward 100 only after refining the loop. Never substitute PR count, invitations or optimistic self-scoring for verified answers.
