<!-- SPDX-License-Identifier: CC0-1.0 -->
# A single witness for a shared decision

When each case imposes a closed upper bound on the same scalar decision, ask whether a single case determines the entire feasible set. In EnergyLib E065, retirement r has a common domain [0,F] and each case imposes r ≤ F + Pᵢ − Dᵢ.

1. Normalize each predicate to an inequality, retaining the sign. If F=4, P=1, D=6, replacing −1 by zero invents a feasible decision.
2. For a nonempty finite index type, use `Finset.le_inf'_iff` to intersect the bounds. Preserve any common domain restriction outside the intersection.
3. Use `Finset.exists_mem_eq_inf'` to choose a minimizing case **before** quantifying over decisions. Prove ∃ i, ∀ r, feasibleAll r ↔ feasibleCase i r. This gives a compact explanation for every rejected choice, including an empty feasible set. It makes no uniqueness claim.
4. Prove attainment separately. A closed interval contains its upper endpoint if nonempty. A strict cap need not. In a UI test a deficit, zero slack, a tie, excess replacement and an empty input list.

The witness can change when inputs change. It need not exist for multiple independent decision coordinates. For example x ≤ 1 and y ≤ 1 on the nonnegative quadrant are both needed. Each alone admits a point the other rejects.

Use the [E065 specification](https://svyable.github.io/EnergyLib/tasks/#E065) to reproduce the scalar case. Check the signed endpoint against a direct feasibility test before applying the technique elsewhere.

Prepared with OpenAI Codex assistance for the Open Library Snowball.

## When a shared budget couples the cases

A single hour can explain the tightest power cap. It can miss the energy cap. For any finite family of signed costs aᵢ, the sum of their positive parts is the maximum of Σᵢ∈S aᵢ over all subsets S. Every subset is bounded by that sum, and selecting exactly the positive terms gives equality. Include the empty subset or separately check a nonnegative budget.

In the [outage extension](https://github.com/Svyable/EnergyLib/blob/c2e0a5e9eec70cd02e1242ab6be6189184acf9c0/EnergyLib/Reliability/Outage.lean), take aᵢ = (Dᵢ − F + r)hᵢ for hᵢ > 0. Rearrange each subset inequality into an upper bound on r. This recovers the shared-decision pattern with a group of hours as the witness. The same technique applies to a common service target financed from a budget of nontransferable shortfalls.

Test with a low-demand hour following a high-demand hour. A signed total that cancels them can silently give the model free recharging. If recharge is genuinely available, prove its state transitions separately. For large inputs, testing a proposed retirement only requires a single pass through the shortfalls. Exhaustive subset enumeration is for small demonstrations.
