# Minimal layers for a fixed-horizon signed response

Start from [joint boundary states](window-dp.md). Keep layers separate.
At the last layer give equal signed outputs the same label. Moving backward,
replace each state by the tuple of successor labels in input-code order.
Intern equal tuples within a layer.

Why this is minimal: two histories with different tuples differ on some
first input. The corresponding successor labels differ, so recursively
choose a distinguishing continuation. Any exact decoder must distinguish
these histories. Equal tuples always have equal final responses. Thus the
number of tuples is both attainable and a lower bound.

For a witness, keep one incoming edge per reachable class. Any representative
may follow the chosen continuation. Reconstruct a maximizing path, map grid
codes back to bounded raw inputs, and check the original evaluator.

**Falsifier.** Responses (+1,−1) and (−1,+1) have the same unordered
outputs and peak, but differ on input zero. Dropping order loses behavior.
A peak-only objective may admit coarser summaries. The result concerns
fixed-length signed responses, not minimum bits or online construction cost.

Run `python3 tests/minimal_windows.py` to compare ordered refinement with
all 6,561 ternary response tables on binary words of length three.
[WaveLib Lean development](https://github.com/Svyable/WaveLib/pull/19).
Prepared with OpenAI Codex assistance.
