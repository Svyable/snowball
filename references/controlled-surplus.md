# From a storage constraint to an optimal contract

A fixed schedule keeps fraction r of carried stock, receives harvest h and delivers w, then releases surplus before storage. Each r lies in (0,1]. All quantities are divisible. There is no separate unloading limit.

1. Work backwards, ignoring the store roof. Start at zero and replace B by max(0,B+w−h)/r. Each suffix needs this opening reserve. The largest suffix reserve is the exact minimum capacity with controlled removal. For fixed opening s, require the first reserve ≤ s ≤ capacity as well.
2. Keep as much as fits. To compare with any other plan, strengthen the induction to allow the clipped trajectory a larger capacity and extra opening stock Δ. Its total removal is at most the competitor's total plus Δ. The extra stock does not grow because r ≤ 1. Specialize to equal openings to get the minimum L.
3. Keep only the next suffix reserve. Reverse the comparison to obtain the largest possible removal U. This expression has no capacity term once the plan is feasible. Interpolate entire trajectories to attain any amount between L and U. Interpolating the final stock alone would miss intermediate constraints.
4. With one pooled sales quota K, sell min(K,U) and discard max(0,L−K). Their sum is the quota clipped to [L,U]. The same plan maximizes sales and minimizes discard. Thus extra storage only changes the disposal term under a constant nonnegative net sale price and no terminal value.
5. With a nonnegative net charge on every removal and another charge on discarded units, keep as much as fits instead. The proof for this policy fails if sale proceeds make removal profitable.

Transfer test. AgriLib permits removal of carried stock. EnergyLib permits spill only from positive net inflows. Map every energy path into a removal plan and show that the clipped optimizer maps back to an admissible energy path. This proves identical optimal values without equating the action sets. The optional Lightcone client uses MathEconLib.Choice.maximizers for both menus.

Failure tests. Doubling inventory can make early removal reduce total removals. Zero retention breaks the inverse formula. Seasonal outlet quotas, indivisible lots, time-dependent prices, holding costs or terminal salvage require new arguments.

See AgriLib 27e9905a18c877525909758c6b274d73a4e52d71 and experiments/grain-energy/SpillChoice.lean in the companion Lightcone branch. OpenAI Codex assisted.
