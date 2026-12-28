# Shared reserve under alternative shocks

A mechanism for one divisible, fully deliverable decision shared across mutually exclusive cases. EnergyLib [E066](https://github.com/Svyable/EnergyLib/blob/8aecb326d860a86f8eebe4ee33f3b389fcda314b/EnergyLib/Reliability/Contingency.lean) is the worked Lean instance. This card was prepared with OpenAI Codex assistance.

## When to use it

Each row has a required amount d, an available amount a and a loss c. Buying r ≥ 0 raises usable supply one-for-one. Keep d, a and c paired. Taking extremes separately can create a fictitious scenario.

## Proof recipe

1. Preserve the existing domain definitions. Show that the native requirement is at most r exactly when r is nonnegative and the row clears. In E066, use `max_le_iff` followed by linear arithmetic.
2. On a nonempty finite set use `Finset.sup'_le_iff` to move the common bound inside the quantifier. Recover the global sign constraint from one row. For an empty set this step fails.
3. Apply that equivalence at reflexivity to obtain feasibility of the endpoint. Apply the reverse direction to any competitor for `IsLeast`.
4. For sensitivity, transport the old feasible block to the new rows by adding ε. This proves a one-sided bound even when the binding row changes. No differentiation or choice of maximizer is needed.
5. For explanation, split at d ≤ a. Only nonnegative shocks allow the additive decomposition into old shortage and loss beyond spare capacity. With d = 110, a = 100, c = −5 the true requirement is 5 while that sum is 10.

## Transfer test

A water utility with one standby pump could use the same argument for instantaneous flow in L/s if every affected zone can access the full pump rate in its scenario. This is a proposed transfer. Simultaneous zone deficits may require a sum, and shared pipes require network constraints. Before claiming a bridge, import the downstream flow definitions and prove the row equivalence there.

## Evidence

[Build, named audits and fresh replay](https://github.com/Svyable/EnergyLib/actions/runs/52365736324/job/161968803767). The Lean declarations are `reserve_covers_iff`, `peakReserve_le_iff`, `peakReserve_least` and `peakReserve_stability` in `EnergyLib.Foundations.Reliability`. The split identity is `reserve_split`. The test for a negative loss is `negative_loss_breaks_split`.
