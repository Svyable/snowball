# When does one endpoint settle a peak bound?

A symmetric input interval need not produce symmetric outputs. Let a clipper
send every real sample into [−L,L], fixing both endpoints, with L ≥ 0.
For a nondecreasing map Q, the exact output magnitude peak is
max(|Q(−L)|, |Q(L)|). Both candidates are attainable. Reducing this to
Q(L) alone requires an extra proof that −Q(L) ≤ Q(−L).

## A reusable test

1. Prove enclosure and endpoint attainability separately. If the endpoint
   is excluded, distinguish a supremum from a maximum.
2. Compare endpoint indices before multiplying by positive spacing s.
   For nearest rounding with ties toward +∞, write k = floor(L/s + 1/2).
   Since L/s + 1/2 < k + 1, we have −k < −L/s + 1/2.
   Thus floor(−L/s + 1/2) ≥ −k. Monotonicity gives the other bound.
3. To propagate the peak P through a signed gain g and bounded additive
   noise |e| ≤ M, use |g|P + M. For equality, keep the attainable
   positive endpoint and choose e = M if g ≥ 0, otherwise e = −M.
   This requires freedom to choose the disturbance. Correlation or a
   restricted input range can preclude the witness.

## Try to break the shortcut

With L = 5 and s = 2, ±12 clip to ±5 and round to +6 and −4.
At gain −2 with M = 1, the +6 output and −1 noise yield −13.
Using the nominal limit would predict a peak of 11. Reverse the tie rule
to round halfway downward and the endpoints become +4 and −6.
Now the positive endpoint alone understates the magnitude peak.

[WaveLib W075 source](https://github.com/Svyable/WaveLib/blob/bb18c3ca24c6fcebccbeff357c726016a88a0cb8/WaveLib/ClipRound.lean) ·
[W081 signed channel](https://github.com/Svyable/WaveLib/blob/bb18c3ca24c6fcebccbeff357c726016a88a0cb8/WaveLib/Headroom.lean)

Prepared with OpenAI Codex assistance. The reversed tie rule is a hand
calculation outside the W075 model.
