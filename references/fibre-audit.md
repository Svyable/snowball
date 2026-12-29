# Auditing a report that averages away loss

Start with one decision a statistic can change. Suppose a cooperative uses a pooled yield report to estimate how much grain falls short of a fixed target. A mean preserves signed totals. It can discard the entire expected shortfall.

## Reproduce the discrepancy

Use two harvests of 0 and 4 with weight one half each and target 2. True downside is 1. The common report has mean 2 and reports zero downside. Split the report by whether each harvest is strictly below target. The two reports now recover 1.

For each public label b, accumulate gross weighted deficit D and gross weighted surplus U separately. The pooled charge is max(0,D−U). Its shortfall against D is exactly min(D,U). This computation avoids division, so empty labels and zero-probability labels are harmless. It measures the loss in a statistic. It does not establish that transferable physical grain is lost.

## Check the mechanism before importing code

1. Pin the source and inspect the declaration, its section variables and imports. In [gln, ker_pair](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Probability/SitePartition.lean#L19), pairing reports intersects the two equivalence relations. The [resampling construction](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Probability/FibreResampling.lean) operates within fibres. These are design ideas for this application.
2. Search for the operation in the target library. Mathlib generates the additive theorem Finset.sum_fiberwise from [prod_fiberwise](https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/BigOperators/Group/Finset/Basic.lean#L282). Searching only for literal theorem names misses this dependency.
3. Reuse the destination statistic. [AgriLib A053](https://github.com/Svyable/AgriLib/blob/c06aae5b3f1458f086483887fc88c982abc79173/AgriLib/DownsideReport.lean) uses AgriLib.Risk.downsideExposure and arbitrary finite labels. This is an independent proof. The donor is Apache-2.0 and the new code is 0BSD.
4. Separate hypotheses by conclusion. The algebraic gap works for signed weights. A single below-target outcome with weight −1 breaks the nonnegative ordering. Zero exposure tests only positive-weight scenarios.
5. Vary the quantifier. For three distinct yields 0, 2, 4 with positive weights and a constant original report, any fixed binary partition merges two distinct values. Choose a target strictly between those values. The merged cell hides a positive amount. One target-dependent bit is enough for each target.
6. Record the changed source blobs, a warning-fatal build, replay, named axiom output and CI at the same commit. Keep proof acceptance separate from the inspiration link and from any later merge.

The next useful experiment is to charge for refining only k labels. With equal costs and a fixed target, each label's recoverable value is min(D,U). The proposed top-k rule needs its own exchange proof. If costs vary, a plain ranking of gains can fail.

## Choose the report before choosing the target

Write down the order of decisions before optimizing a report. If tomorrow's target can be any value in [a,b] with a < b, encode each yield x by max(a,min(b,x)). Count the distinct codes among positive-weight scenarios. This count is necessary and sufficient for exact pooled downside at every allowed target. See [AgriLib #15 at bd7d153](https://github.com/Svyable/AgriLib/blob/bd7d153609b9fdf970557def7aa4934caa6c34b2/AgriLib/DownsideReport.lean), from `pooled_eq_iff_no_straddle` through `band_label_attained`.

To audit another encoding, group positive-weight scenarios by label and look for two different clipped values. Their midpoint is an allowed target with strictly positive cancellation. Testing only a and b misses the failure for yields 0 and 4 on [0,4]. At a = b use the strict straddle test instead. Count labels on support separately from total alphabet capacity and keep the weighted totals needed by the pooled estimator.

For a finite menu, do not replace the menu by its convex hull. With yields 0,2,4 and targets 1,2, the label classes {0} and {2,4} suffice. The next test is whether a greedy grouping of sorted yields is optimal for every finite menu.

## Audit the order of choices

Freeze the report before varying either the distribution or the decision threshold. [AgriLib.Risk.report_spread_iff](https://github.com/Svyable/AgriLib/blob/513ea93e4a279fbca2b6036d8bca17eb53d57dc7/AgriLib/ReportSpread.lean) converts a universal error budget into a pair test. For every label check that its largest and smallest yields differ by at most four times the allowed error per unit mass. Empty labels impose no condition. For a violating pair, assign equal mass to just those scenarios and use their midpoint. This produces a concrete failed query.

For a proof of the upper bound, take the distances a and b from an interior target to the bottom and top of one label. Deficit D and surplus U obey bD + aU ≤ ab times cell mass. Combine this with 4ab ≤ (a+b)² and sum. Outside the range the cell loses zero. Keep both quantifiers in the regression. A fixed distribution may give zero weight to the extremes, and a fixed target may miss every loss.
