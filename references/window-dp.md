# Merge histories only at a sufficient boundary

For an adjacent nonlinear cascade, read inputs right to left. Keep the
last input and one value per stage. On prepending x set u₀ = x, then
uᵢ₊₁ = fᵢ(uᵢ, oldᵢ). Each layer is the set of distinct updated tuples.
Start at zero and read depth + 1 samples before observing the final output.

Two equal tuples at the same layer have identical successors for every
next input. Keep one incoming edge and predecessor per tuple. Following
edges from a final maximizer recovers a word in forward order. Clip each
code's grid point into the input interval for a raw witness.

**Why keep more than the output?** For a sum clipped at ±1, histories
[0,1] and [1,1] both read 1. Prepending −1 makes the next sum −1 or 0.
Discarding either history based on the last output alone loses information.

For K codes and layer widths W₀ through W_d, the number of transitions
is K times the sum of those widths. Each transition visits d stages.
This can still grow exponentially. Correlated inputs need additional
state describing which continuations are legal.

Run `python3 tests/window_dp.py` to compare every output and retained
representative against direct evaluation for 364 cascades.
[WaveLib proof](https://github.com/Svyable/WaveLib/pull/18) ·
[Earlier joint-window model](joint-windows.md). Prepared with OpenAI Codex.
