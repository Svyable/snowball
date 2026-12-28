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

## Reproduce the first implementation

The [offline Python CLI](../tools/graph_search.py) accepts the exporter NDJSON and an externally verified 40-character Git SHA. It cannot authenticate that supplied head by itself. Verify the donor checkout with `git rev-parse HEAD` before compiling/exporting. Only use trusted pinned imports; the exporter may execute initializers.

```sh
PYTHONPATH=tools python3 -B -m unittest discover -s tests -p test_graph_search.py -v
python3 tools/graph_search.py --export evidence.ndjson --repo owner/repo --head FULL_COMMIT_SHA search \
  --goal 'desired theorem statement' --context 'current imports and hypotheses' \
  --k 12 --seed-count 4 --hops 2 --node-budget 100 --edge-budget 500 \
  --exclude Existing.Target
```

Replace the placeholders with actual values. Optional failure memory is keyed by exact repo, SHA, Lean version, export digest, goal and context; it only downranks retrieval, never rejects a mathematical proof. The CLI's output is retrieval-only, even if all reported axioms are standard.

[Predeclared cases](../examples/graph-benchmark-cases.json) and [workflow](../.github/workflows/graph-guided-retrieval.yml) reproduce the initial MEL sample using the pinned exporter. Run the workflow manually if Actions is available. Initial [exact-head benchmark](https://github.com/Svyable/snowball/actions/runs/52317877544): 8 modules, 6 goals, 13 direct local theorem dependencies; lexical top-12 and graph top-12 each found 5/13. No demonstrated benefit on this sample. All six regression tests passed. Proof completion was not tested. This honest null result is a starting baseline, not a reason to tune on the holdout or claim a speedup.

Follow-up [#2](https://github.com/Svyable/snowball/pull/2) excludes every represented transitive caller of all held-out targets, across both type and body edges. [Exact-head CI](https://github.com/Svyable/snowball/actions/runs/52320057534) passed seven tests (including a caller-leakage falsifier); benchmark remained 5/13 in both lanes. Outside-corpus semantic or time leakage is not certified absent. The CLI's exclusion option now uses the conservative in-export reverse closure.
