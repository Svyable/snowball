# Separate cuts by exposure

For a receiver b and an added a → b link, first check every outage cut excluding b. A positive deficit there makes both local and link investment insufficient. Of the remaining cuts, those containing a see zero change and the rest gain t. Take their positive peak deficits A and B separately. Local power must cover max(A, B − t), which also suffices by redispatch.

The saving is p min(t, T) with T = max(0, B − A). With nonnegative prices and fixed fee F only for positive builds, compare zero with min(K, T) for build cap K. If the link rate q exceeds storage rate p, choose zero.

Example with A = 3, B = 8, p = 100, q = 40, K = 15 and F = 200. Buying 5 kW and retaining 3 kW costs $700. Buying 8 kW costs $820 including the same storage. Storage alone costs $800. At F = 300 the best build ties.

Reuse the partition for any finite family of inequalities with common intercept adjustment and binary exposure. Multiple overlapping links require joint cut accounting. Adding their separate savings can double count the same deficit.

[Lean](https://github.com/Svyable/EnergyLib/blob/8cfea0373dbc793507287aa2003134332ebc8811/Bridges/LineValue.lean) · [Replay](https://github.com/Svyable/EnergyLib/actions/runs/52395826116) · [Line Value Desk](https://svyable.github.io/EnergyLib/line/)
