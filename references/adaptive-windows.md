# Tighten a pruning bound with complete feasible witnesses

Extend [online window pruning](online-windows.md). At each live layer a
proposal may depend on the entire frontier and the current best word.
Replay the complete proposal before promoting it. Retain the better of
the two words, keeping the incumbent on ties.

Every discarded continuation was either bounded by the old score or
dominated by a retained continuation. Increasing the score preserves
both reasons. Apply a fresh sound cut, then expand. If the entire live
frontier disappears, the stored word still attains the optimum. A poor
proposal costs work but cannot invalidate the answer.

A partial score is unsafe. Take two branches with partial values 10 and 5,
then final values 0 and 5. Pruning the second branch against 10 loses
the optimum. Feasibility must also include any cross-time restrictions.

In Window Desk the nine-difference preset starts at zero. A completion
of the first one-symbol suffix reaches 1 mV. Three search transitions
and ten proposal steps suffice instead of 1,782 fixed-seed transitions.
Both runs also spend ten seed steps. Bound checks, final replay and
the separate corner calculation are excluded from transition counts.

Run `python3 tests/adaptive_windows.py` for 1,364 comparisons with
exhaustive maxima. [Lean development](https://github.com/Svyable/WaveLib/pull/21).
Prepared with OpenAI Codex assistance.
