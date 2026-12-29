# Test a transferred injection before using it

When replacing an invertible operation with a many-to-one map, identify the smallest domain on which injectivity would suffice. Track which assumptions survive restriction. Keep the failure witness as a separate theorem.

## Worked test

In a union-closed family of m rows suppose every point occurs at most m/2 times. For a point i occurring m/2 times, keep the rows missing i. This halves the size exactly. If some j now occurs in more than half the remaining rows, take only those remaining rows containing j. Union with any fixed member containing i maps all of them into the rows containing both points. The target is strictly smaller by the frequency cap on j. Two source rows must collide.

Try equality before claiming a strict improvement. In the full two-point power set the source and target each have one row. Union with the singleton i is injective there. For another negative control take the six pairs of four points. Every frequency is half, but the union of two overlapping pairs is missing.

Record the proof dependency that remains. A terminal family can have no balanced point, making every test over balanced points vacuous. Any proposed universal reduction must cover this case.

[Lean proof](https://github.com/Svyable/500/blob/bfb7b4b88f2c7adf43c78122f8ddd9c219ebebc1/research/frankl-residual/Frontier.lean) · [Kernel job](https://github.com/Svyable/500/actions/runs/52546096213) · [Open target](https://github.com/google-deepmind/formal-conjectures/blob/5428d8b6dacbc7b18abb878fea80989a572c3e66/FormalConjectures/Wikipedia/UnionClosed.lean)

Compare the [toggle injection](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Combinatorics/SymmDiffClosed.lean) in anonymous constantterm/gln and the zero slices in [Christopher D. Long, Theorem 1](https://hexagonmath.org/pdf/2612.06645v1). The code is an independent refinement. The donor uses symmetric difference. Union can collapse distinct rows.
