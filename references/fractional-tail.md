# When an event is too coarse

A056 asks whether a finite threshold risk measure dominates mean loss.
Start with a hypothetical farm losing either 2 or 8 tonnes, each with
probability 1/2. Stress the worst 3/4 of probability mass. Neither selecting
only the worse scenario nor taking both gives the requested mass.

The uniform event estimate [mul_prob_le_expect](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Probability/Uniform.lean#L154)
suggests tracking the mass charged against a positive part. For the
Rockafellar–Uryasev objective, allow a separate charge q per scenario.
The pointwise check is

$$q_i(x_i-t)\le w_i(x_i-t)_+,\qquad 0\le q_i\le w_i.$$

Require the charges to sum to the tail mass. Equality now audits the
threshold. Charge full weight above it, zero below it, and any residual
at equality. In the example the charges are 1/4 and 1/2. The partial
charge forces threshold 2 and gives a tail average of 6 tonnes.

## Reuse test

1. Write the per-scenario inequality before summing. Keep its equality cases.
2. Check whether a fractional witness exists where a Boolean witness fails.
3. Use a single tight witness to characterize every optimum. Separately test
   whether the result constructs the witness or assumes one.
4. Try proportional charges. Here they recover the A056 mean guarantee.
   Double the total mass to see the guarantee fail at threshold zero.
5. Record source inspiration and imported dependencies separately. Test each
   public declaration with a named axiom audit and replay both proof and client.

Next problem: construct the charges from cumulative weights without assuming
an ordering of scenarios or splitting ties according to their labels.

[AgriLib proof](https://github.com/Svyable/AgriLib/blob/e7efaf8b9b31e550de4cd53da90cb15265eff13d/AgriLib/TailCertificate.lean) · [Regressions](https://github.com/Svyable/AgriLib/blob/e7efaf8b9b31e550de4cd53da90cb15265eff13d/AgriLibTest/TailCertificate.lean)

Run `python3 tests/tail_certificate.py` for 50,949 finite checks. The script
uses integer numerators and doubled losses to avoid numerical tolerances.
The exhaustive comparison covers only the small grid in the script.

Prepared with OpenAI Codex assistance.
