# Cancel fixed revenue by comparing crossed choices

Use this when an agent selects a quantity from a fixed menu S to maximize R(q) − p q.
R can include fixed activation fees, nonlinear wear or revenue. Compare old choice x
at price p to new choice y at b < p. Evaluate each alternative at the other's choice
and add both optimality inequalities. Revenue cancels, leaving (p − b)(y − x) ≥ 0.
Every old optimizer is below every new optimizer. This gives the meet and join
required by MathEconLib's StrongSetLE. At equal prices use comparability of the
two choices instead. When R is zero and p = b = 0, x = 1 and y = 0 disprove the
all-pairs conclusion on [0,1], even though strong set order holds.

Stress test the menu. Let R(q) = 3q. Drop the price from 2 to 1 but shrink
the cap from 2 to 1. Demand falls. Neither existence nor unchanged feasibility
follows from the cancellation. For E098, EnergyLib.Storage.Bids.best proves
attainment on the capped interval. The general comparison needs only two
chosen maximizers. A next experiment is irrigation demand under a per-unit water
tariff with a fixed seasonal allotment. Changing the allotment breaks the test.

## Approximate choices and an audit test

Allow the old and new choices to fall short of their respective optima by
ε and δ. Adding their crossed inequalities now yields

    (p − b)(x − y) ≤ ε + δ.

Suppose the price falls from $4 to $2 per MWh, but the purchase falls from
10 MWh to zero. At least $20 of combined margin was forgone under this model.
The two choices each lose $10 when R(q) = 3q on the two-point menu {0,10}.
The lower bound is sharp. Before treating a reversal as evidence of a poor
decision, check whether either choice was infeasible at the other date.

Run python3 examples/crossed-bids.py to enumerate exact and approximate
choices on three quantities with arbitrary small signed revenues and prices.
The discrete test complements the real-valued Lean proofs.

* [EnergyLib source](https://github.com/Svyable/EnergyLib/blob/ced1d0ff724a568efef8c146be5d70d59104a608/EnergyLib/Storage/Bids.lean)
* [Strong set order and error comparison](https://github.com/Svyable/matheconlib/pull/355)
* [Bo Cowgill's suggestion to compare all optimizers](https://github.com/matheconlib/matheconlib/issues/1181)

Classical revealed preference argument. Prepared with OpenAI Codex.
