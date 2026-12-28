# Keep overlapping samples together

A [reachable rail](reachable-rail.md) settles a single final converter. With
repeated conversion and mixing, two adjacent outputs can require contradictory
values of their shared input. Preserve a whole input window until the last stage.

For independent real samples bounded by L ≥ 0, a converter clips at ±L
and rounds to the nearest multiple of s > 0 with ties toward positive infinity.
Enumerate integer codes from floor(−L/s + 1/2) through floor(L/s + 1/2).
Code k is attained by clipping k s back into the input interval. This handles
overhanging codes such as 6 at limit 5 and step 2. Form the Cartesian product
once at the input. Apply deterministic downstream functions to each word.
Keep the word of greatest absolute output and decode its raw witness.

For a depth d cascade of adjacent two-tap stages the input has d+1 samples.
With K codes this costs K^(d+1) words. A smaller test set needs a separate
proof. If the source samples are correlated the product can include invalid
words. Feedback needs an explicit state and horizon.

## Two checks with opposite errors

At input bound 1 and unit steps, sum adjacent samples and clip, then
subtract adjacent results with rail 4. All stages round after clipping.

* Sum rail 1. Every ±1 corner gives magnitude at most 1. The window
  [1,0,−1] produces [1,−1] and reaches 2.
* Sum rail 2. Treating the two sums independently predicts 4. The middle
  sample would have to be both +1 and −1. Joint enumeration gives 2.

Run `python3 tests/joint_windows.py` for 135 exact rational comparisons.
[WaveLib proof and browser tests](https://github.com/Svyable/WaveLib/pull/14).
Prepared with OpenAI Codex assistance.
