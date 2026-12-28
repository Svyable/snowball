# Check groups before buying capacity

[Grid Desk](https://svyable.github.io/EnergyLib/grid/) · [Lean bridge](https://github.com/Svyable/EnergyLib/blob/af49bbc103765e2bc2d9a78eecbe3775ecc3a633/Bridges/GridReserve.lean) · [Kernel replay](https://github.com/Svyable/EnergyLib/actions/runs/52384497187)

## Why the corridor shortcut stops working

Net demands at A, B, C, D are −12, 0, 6, 6. Lines A→B, B→C, C→D and D→C carry at most 12, 4, 12 and 12 kW respectively. The system balances and each singleton has enough incoming capacity. C and D together can import only 4 kW, leaving 8 kW uncovered.

## Method

1. Keep the installation fixed across outages. Allow a fresh directed flow after each outage.
2. For every group sum net demands and subtract only entering capacity. Transpose a native outgoing-cut API. Internal links cancel.
3. Require installed capacity inside each group to cover this gap. Sufficiency needs the directed transshipment theorem. The EnergyLib client uses MathEconLib AidEntry via GridCuts.
4. For uniform installation divide each positive gap by group size and maximize. The empty group imposes no constraint.
5. For unrestricted locations, give nonnegative prices to outage cuts. The sum of prices on groups containing a site must not exceed its unit cost. If weighted gaps equal a feasible installation bill, no cheaper feasible plan exists.

Run `python3 examples/grid-cuts.py` for the hidden bottleneck and the matching cost witness. Reuse only for divisible lossless transport with surplus disposal. No voltage, chronology or outage probabilities enter this model.

Prepared with OpenAI Codex assistance.
