# Carry an attainable endpoint through a nonlinear stage

[WaveLib W099 and W100](https://github.com/Svyable/WaveLib/pull/13) extend
[the single-rail test](quantized-endpoints.md). First determine what the
source can reach. For a bounded independent sample at each time, sum all
path coefficients sharing a total delay. Multiply the sum of absolute net
coefficients by the input bound B. This peak D is attained by selecting
the sign of each corresponding sample at the last path arrival.

Clip to ±L. Nearest rounding Q with halfway ties upward gives peak
Q(min(L,D)). Choose output noise with the sign of the master gain g to
attain |g| Q(min(L,D)) + M for noise magnitude bounded by M.

Try [1,1] followed by [1,−1] at B = 1. The shared middle term cancels.
The true peak is 2 while separate stage budgets predict 4. With rail 5,
step 1, gain 2 and noise bound 1, the exact budget is 5 instead of 9.

A peak bound alone cannot transport error. A gate that keeps values ≥ 1
and zeros the rest has gain one, yet moves inputs 1 and 0.5 a full unit
apart. Require a Lipschitz bound for that step. Intermediate clipping or
constraints on successive samples invalidate the general witness argument.

Run `python3 tests/reachable_rail.py` to compare 3,645 small examples
against direct sample enumeration. These checks supplement the Lean proof.

Prepared with OpenAI Codex assistance.
