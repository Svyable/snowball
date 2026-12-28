# Economic elements and the molecule attack

A research map, not a claim that these authors invented every mechanism. Give each element a mechanism-first name and its familiar attribution as a retrieval handle. An element is a reusable mathematical interface. A molecule is an actual proof that combines distinct interfaces on one carrier to establish an additional conclusion.

## Elements (initial portable index)

Each row is a candidate retrieval seed. The linked artifact is an example from the public research program, not automatically an independent proof of every theory associated with the name.

| Element | Operation/interface | Load-bearing assumptions | Example evidence or gate |
|---|---|---|---|
| Bellman | Continuation value, optimal policy, fixed point | State sufficiency, feasible actions, discount/termination | [Stopping and job search #927](https://github.com/matheconlib/matheconlib/pull/927) |
| Markov / Poisson | Stationary law, centered reward, potential equation | Invariant mass, solvability, support | [Stationary potential-invariant variance #1130](https://github.com/matheconlib/matheconlib/pull/1130) |
| Blackwell | Order information structures by garbling | Same decision problem, permissible information and actions | [Guaranteed grant budget #1365](https://github.com/matheconlib/matheconlib/pull/1365) |
| Farkas / LP duality | Separate infeasibility from attainable plans; certify with prices | Correct sign, feasibility/boundedness, finite rows | [Shared finite LP #1361](https://github.com/matheconlib/matheconlib/pull/1361) |
| Leontief | Input-output inverse and embodied resource propagation | Productive nonnegative technology, fixed demand/resources | [Exact resource savings #1418](https://github.com/matheconlib/matheconlib/pull/1418) |
| Coase | Physical surplus, rights, feasible voluntary transfers | Defined disagreement, transaction cost, participation | [Lossy bilateral bargaining #1717](https://github.com/matheconlib/matheconlib/pull/1717) |
| Nash | Bargaining product, disagreement utility, strategic incentives | Individual rationality and a suitable feasible utility set | Native bridge under development; do not mark verified before independent replay |
| Markowitz / covariance pricing | Mean return, covariance, portfolio risk | Finite mean/variance, admissible holdings and risk model | [Mean–variance and covariance pricing #1297](https://github.com/matheconlib/matheconlib/pull/1297) |
| Edmonds / submodularity | Diminishing returns, greedy certificates, polyhedral capacity | Actual submodular objective, legal budget/ordering | [Overlapping Leontief retrofits #1743](https://github.com/matheconlib/matheconlib/pull/1743) |

At this writing #1130 and #1297 are upstream merged; the other linked example PRs are open submissions, not merged. Recheck the live head and declaration-specific source, not this dated table, before importing or describing status.

## Mechanism fusion — molecule attack

1. Select **two genuinely different operations**, not two famous names whose results reduce to the same lemma. Write each operation as an input-output contract, with domain, hypotheses, output and verification receipt. Search native APIs before creating new ones.
2. Locate the shared variable or interface: e.g. feasible gain set, resource vector, posterior law, occupation measure, price, covariance, or dynamic state. State the conservation/compatibility identity that makes composition legal.
3. Specify the new conclusion and exact proof direction. The new theorem should not be obtainable from either atom's contract alone without the bridge assumptions. A name or a parallel example is not a bridge.
4. Try a broken reaction: remove one load-bearing condition, change disagreement rights, allow correlation, violate feasibility, add friction, or test a degenerate case. Record the smallest falsifier. If the pairing is redundant or incompatible, retire it.
5. Extract the minimal reusable native lemma. Build a real consumer from each side where possible. Compile, audit the exact declaration, independently replay, and verify the target repository's policies. Compare the stronger combined result against the separate results.
6. Record the molecule and its exact source→consumer edges in Lightcone; maintain candidate, written, checked, replayed, opened, merged, and independent adoption as separate states. Prefer one useful verified molecule to many superficial pairings.

## Example reactions (research queue, not established novelty)

| Molecule | Shared interface | Target; falsifier/gate |
|---|---|---|
| Coase × Nash | Voluntary gain region and disagreement utilities | Exact bargaining transfer under friction, welfare choice and equality/boundary; test bargaining product vs welfare. Active native bridge. |
| Bellman × Blackwell | Information state and continuation decision | Dynamic value of information after fees/delay; test free but late information and disjoint uncertainty. |
| Markov × Markowitz | Stationary reward stream and covariance | Long-run risk/portfolio pricing; distinguish potential invariance from independent increments. |
| Farkas × Leontief | Feasible productive investment and scarce resource price | Attaining resource prices plus exact technological savings; test redundant constraints and zero resource slack. |
| Leontief × submodular optimization | Set of installed projects and exact incremental network savings | Actual checked overlapping-retrofit example [#1743](https://github.com/matheconlib/matheconlib/pull/1743); unequal cost extension [#1766](https://github.com/matheconlib/matheconlib/pull/1766). |
| Bellman × Nash | State-dependent disagreement and continuation surplus | Bargain today vs defer/cooperate later; test histories with irreversible disagreement. Candidate only. |

No eponym is proof, novelty, priority or adoption evidence. Reuse classical mathematics with accurate attribution. Add a molecule only when a concrete verified implication or counterexample merits it. Avoid multiplying the number of active workstreams; check current owner and review gates first.
