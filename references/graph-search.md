# Graph-guided proof-search experiment

Inspired by LeanGraphSearch ([arXiv:2610.22339](https://arxiv.org/abs/2610.22339)). Reproduce and inspect the primary source and its license before borrowing code. Do not assume its published benchmark gains transfer to a different corpus, model, budget or toolchain.

## Input adapter

[MEL #1620](https://github.com/matheconlib/matheconlib/pull/1620) exposes a compiled-environment exporter, [ReviewEvidence.lean at 03ee8697](https://github.com/Svyable/matheconlib/blob/03ee86972e7da7a11bf901997323c84ff461fce0/scripts/ReviewEvidence.lean). Each NDJSON module record contains `module`, `lean`, `decls`; declaration records contain `name`, `typeUses`, `bodyUses`, `axioms`, and structural type/body metadata. A null body is not an empty proof. References outside the exported selection are unresolved, not nonexistent. Run exports only from trusted pinned builds (imports may execute initializers). Normalize paths/redact private metadata before public redistribution.

## Attack loop
1. Freeze goal statement, public imports, hypotheses, target head, baseline corpus, model, candidate count and budget. Hold out target proof/body and its exact solution; exclude future snapshots, descendants and answer leakage.
2. Retrieve semantic or lexical seeds using the same matcher, settings and seed budget in both arms.
3. Baseline: rank seeds only. Graph arm: bounded deduplicated prerequisite walk (consumer → type/body use), retain edge provenance and distance, handle cycles and missing references, cap each expansion. Compare matched candidate count and context token allowance. If evidence is insufficient to rank, keep it as unknown.
4. Attempt the same tactic/proof harness with matched time/model budgets. Failure memory keys exact head, goal, imports and local assumptions; distinguish type mismatch, missing premise, timeout, rejected candidate and verified counterexample. Test memory separately from graph traversal.
5. Check every candidate result in the native Lean environment. Apply the gates in [verification.md](verification.md), never change the target statement to make an attempt pass.
6. Report per-target seed/candidate count, retrieval recall (where independent known relevant declarations exist), compiled proof success, axiom/replay status, model tokens/cost, wall time and failures. Report matched aggregate, ties, no improvement, and resource ceilings. Retrieval recall is not solved-goal count. Do not select only winning examples.

## Attack integration

- Pruning: graph reachability identifies candidate prerequisite spines; graph absence does not refute a mathematical route.
- Pincer: search separately for upper certificate and attaining/lower witness, then compile the bridge.
- Mirror: locate source and target sides of an actual equivalence/adaptor, never assume names are semantically equivalent.
- Middle-out: rank shared prerequisites across independent open goals, then test an actual native consumer.
- Reviewer preview: show direct caller impact and changed premises at the pinned head, distinguishing type uses and elaborated proof references. Human judgment remains needed.

This is an experimental protocol, not an established proof-search speedup. Start with small held Svyable targets and a frozen baseline. Publish retrospective evidence only after exact tests.
