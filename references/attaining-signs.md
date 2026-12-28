<!-- SPDX-License-Identifier: CC0-1.0 -->
# Turn a peak bound into a decision by attaining it

**Trigger.** A professional needs to know whether a limit covers *all* admissible inputs.
A triangle inequality supplies one direction. For the converse, construct one admissible
input that reaches the budget, then specialize the universal claim to that input.

**Construction.** For a real linear expression with independently selectable coordinates
in closed symmetric intervals, choose each endpoint to agree with its coefficient's sign.
A zero coefficient permits either endpoint. For sequences, constant witnesses suffice
when the coefficients are constant and the coordinates are separate signals. No probability
law is needed. Check nonempty intervals before the converse and split out zero before division.

**Donor.** WaveLib W081, commit 771625c3c9c40338527c48b0c932d09e564c3478,
WaveLib/Headroom.lean, namespace WaveLib.Channels. Read additiveChannel_peak,
additiveChannel_attains, then additiveChannel_safe_iff. The last result uses only sample zero
for necessity. noiseBudget_gain_iff converts the budget to an editable control.

**Failed transfer test.** In WaveLib W086, two paths with the same delay and gains +1 and −1
read the same sample. They always cancel, though summing magnitudes gives 2B.
The sufficient upper bound survives. To seek a sharp bound, group equal delays before
choosing signs and exclude taps that still read zero padding at the selected time.
[W086](https://github.com/Svyable/WaveLib/blob/93d874759e9557863e9a741b50e0476307bc3c07/WaveLib/Multipath.lean)
implements this repair in multipath_grouped and multipath_attains.
[Kernel replay](https://github.com/Svyable/WaveLib/actions/runs/52362609060) covers both.
Try the [Echo Desk](https://svyable.github.io/WaveLib/echo/) with coincident and separated delays.

Original card drafted with OpenAI Codex assistance. WaveLib PR #5 checks the donor module. See the
Lean proof workflow. No claim of a new mathematical inequality.
