# Two days settle every day

When a schedule repeats, a limit on every run of consecutive periods looks like infinitely many checks. If one day's net total is at most zero, whole days can be dropped from a run without lowering its sum. Every remaining run is shorter than a day, so it fits inside two consecutive days. Check the runs in two days, plus the day's total. Nothing else can fail.

**Input** a net amount for each period, repeating every m periods, and a limit C on the sum over any run. **Test** the day sums to at most 0 and every run inside periods 0 to 2m is at most C. This is equivalent to the limit on every horizon.

Example with net use (1, −2, 1). The day sums to 0. The worst run inside one day is 1. The last period and the next first period give 2. A store sized from one day is half the size it needs to be.

What breaks it:

* One day only. The run across midnight is missed, as above.
* A positive daily total. Two days can pass and a later day still fails, however large C is.
* Net amounts that do not repeat. Season totals and cloudy spells need the full horizon.

A second step makes this useful for operators. When refilling is a choice between zero and a cap, and draws are not negative, replace the unknown plan by its cap. The refill-whenever-there-is-room plan keeps the most in store, so the capped problem and the choice problem have the same answer. If draws can be negative, this fails.

The size rule itself is classical (Rippl 1883; Thomas and Burden 1963). The reusable part is the finite check. It fits batteries, queues, cash floors and rolling quotas with a repeating cycle.

[Lean](https://github.com/Svyable/EnergyLib/blob/f6042898cf44eb73ad2e7111a52df8485730ad2d/EnergyLib/Storage/DailyRefill.lean), see `drawdown_two_days_le_iff`, `supplies_forever_iff` and `one_day_misses_midnight` · [Replay](https://github.com/Svyable/EnergyLib/actions/runs/52585430454) · [Tank Desk](https://svyable.github.io/EnergyLib/tank/) (live once the EnergyLib branch merges)

Kernel checked and independently replayed in EnergyLib. Transfers to other fields are suggestions, not proved. Prepared with Claude assistance.
