# What is a warning worth under probability caps?

[Open Tail Risk Desk](https://svyable.github.io/lightcone/libs/field/TailRiskDesk.html) · [Lean proof](https://github.com/Svyable/AgriLib/blob/09cf63d2988aa598a9188e9dc0ab4b4c290b4f7c/AgriLib/RobustTail.lean) · [Tests](https://github.com/Svyable/AgriLib/blob/09cf63d2988aa598a9188e9dc0ab4b4c290b4f7c/AgriLibTest/RobustTail.lean)

Choose **Hidden value of retuning**. Irrigation loses 2 in drought and 8 in waterlogging. Drainage reverses those losses. Each probability is at most 75%. Evaluate the worst half of outcomes. A perfect warning permits the right action in both scenarios.

| Threshold | One action | With a warning |
|---|---:|---:|
| 2 | 11 | 2 |
| 8 | 8 | 8 |
| Minimum | 8 | 2 |

The old threshold shows zero improvement. Optimizing again reveals the full six-unit saving. A uniform fee of six breaks even. Run `python3 tests/robust_tail.py` to check the table and the allocation at each policy.

## Transfer the method

1. Specify what the decision maker knows when each action becomes binding. Choose a rule before nature selects a single law under the caps.
2. At one shared threshold, charge each scenario its cap times positive excess. Pick the cheapest action in each report cell. Minimize over the observed loss entries.
3. Complete a worst-tail allocation to a full probability law in proportion to unused capacity. At full mass, the allocation already sums to one. See [fractional tails](fractional-tail.md).
4. Compare the optimized guarantees before and after information. An observation that takes time can change the losses too. Enter the delayed losses before comparing plans.
5. Reuse a common threshold when evaluating different branches. Averaging independently optimized conditional tail means can change the risk criterion.

The model permits deterministic decisions without a shared resource constraint. The desk uses hypothetical loss units. Its JavaScript is checked separately from Lean.

Prepared with OpenAI Codex assistance.
