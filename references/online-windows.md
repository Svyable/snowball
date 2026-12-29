# Online pruning for sharp attainable peaks

[Fixed-horizon minimization](minimal-windows.md) preserves signed responses.
A peak-only client can use a smaller search without constructing that graph.

1. Replay a valid word. Retain it separately with its absolute output B.
2. For each current state bound all remaining absolute outputs. If the bound
   is at most B, discard the state. To bound clipped two-tap stages, propagate
   intervals forward, choosing endpoints by coefficient sign. Clipping and
   nearest rounding with upward ties are monotone for a positive step.
   Shared samples can make these bounds loose, which only costs work.
3. When input remains, the current final readout is never read again.
   Deduplicate equal remaining coordinates, retaining one real history.
   At the terminal layer keep the actual output.
4. Expand only the live layer. Compare terminal witnesses with the saved word.

The proof invariant permits a different retained history for each continuation,
provided it dominates in magnitude or the saved word already suffices.
The full state space occurs only in the correctness specification.
An arbitrary upper estimate cannot serve as the incumbent. For outputs
{0,1}, pruning against an unattained 2 could leave no witness. Dropping the
readout at the terminal layer also fails for a one-sample identity converter.

Run `python3 tests/online_windows.py` for 1,364 finite cascades including
nonmonotone maps. The control propagates sets instead of endpoint intervals.
The [WaveLib development](https://github.com/Svyable/WaveLib/pull/20)
requires valid bound certificates. Budget the bound computations separately
from search transitions. Worst-case growth may remain exponential.

Prepared with OpenAI Codex assistance.
