# When can a summary replace the underlying data?

A practical addition to [question-first review](question-first-attack.md). The two examples use different mathematical operations. The shared test is whether equal summaries force equal answers **under every allowed future input**.

## A review procedure

1. Pin the donor, read its declaration and ambient variables, and chase the body down to the first genuine dependence. Check the native implementation. For example, [the donor pattern lemma](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Probability/SampleSpace.lean#L37-L38) directly calls [Mathlib](https://github.com/leanprover-community/mathlib4/blob/b60beec4da3caadc60dce0e92e279887952fc5a5/Mathlib/Logic/Function/DependsOn.lean). Drop that port.
2. Write the input, summary, query and allowed extensions. Include the empty extension. Look for two inputs with identical summaries and one common continuation giving different decisions. Save the smallest example.
3. For sufficiency, transport an arbitrary disagreement to a disagreement visible in the proposed summary. For necessity, construct a separating query for any omitted distinction. Specify whether minimality concerns information, cardinality, price or bytes.
4. Test a positive simplification too. Reorder observations, add duplicates or change a reference reading. If this changes the answer, check the proof assumptions before proposing an optimization.
5. Report source inspection, local compile, public-name axiom audit, replay, exact revision CI, merge and independent adoption separately. A finite test cannot replace replay. Keep one writer per destination and return the regression to the relevant contributor.

## Trial A — late evidence

[LibLib](https://github.com/Svyable/LibLib/blob/43441c4a6f5d029bfb93ab6df6e280f84916c2f9/LibLib/PromotionSummary.lean) can answer promotion queries from qualifying edge membership. Today's approvals fail the test. With no receipts a compiled observation and a source observation both fail. Add the same complete bundle and they diverge. Conversely, a second direct observation of the same edge cannot change any answer. These are synthetic claim records. Preserve raw observations for accountability.

## Trial B — installed sensors

[Lightcone](https://github.com/Svyable/lightcone/blob/526ec7587703e2e74e5dab936c96eb6b605874a7/experiments/probes/Retrofit.lean) uses closure under ternary XOR to move an ambiguous pair into any chosen reading cell. With this assumption one cell determines the optimal retrofit for the entire family. Without closure, one reference reading can suggest zero additions while two are essential.

Run `python3 examples/affine-probes.py` without optimization. Its columns give the number of coordinates, nonempty affine families and feasible ordered pairs of installed and available masks summed over those families. It enumerates every family through four coordinates, including overlapping masks and affine translates. Translation by an anchor reduces ternary closure to binary closure. The sensor search tests all subsets of each available mask. Expected last line is `4 307 62995`. All five widths together cover 373 families and 65,839 feasible cases. The non-affine four-pattern regression must also pass.

The two trials changed different decisions. The first retained dormant keys. The second permitted a cheaper optimization on one reading cell. Neither licenses discarding provenance or assuming noisy sensors have exact outputs.

See also [measuring the effect of each exclusion](threshold-ablation.md) for a same-endpoint test where the pooled improvement vanished in one arm.
