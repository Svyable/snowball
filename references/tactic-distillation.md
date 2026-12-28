# From research discovery to reusable tactics

A tactic is a repeatable transformation of a mathematical obstruction, not a famous theorem name or a transcript of how one proof happened. A research scout or "math dream" finds candidates; Snowball turns them into a testable method; Lightcone records the evidence. Keep the roles separate.

## The distillation loop

1. **Capture.** Save a precise source and immutable revision (paper/section, declaration/commit), the obstacle it solved, and what actually changed. Separate mechanism from domain-specific notation. Credit the original author; respect code/text licenses.
2. **Abstract.** Express the input shape, operation, required side conditions, and output shape in one or two sentences. State what the transformation preserves or loses. Choose a mechanism-first name; an eponym is only a search alias.
3. **Stress.** Construct the smallest dropped-condition or wrong-direction falsifier. If the input can be empty, singular, zero-mass, tied, discontinuous or degenerate, test that boundary. An unsuccessful search is not a proof of impossibility.
4. **Transfer.** Find a distinct target with an actual missing obligation of the same shape. Check existing infrastructure and owners. Compare the donor hypothesis to the target hypothesis; identify the precise adapter. Record why it is useful, not just why it looks related.
5. **Shrink.** Implement the narrowest reusable lemma or procedure that spans the donor and target. Keep concrete examples separate from general results. Do not broaden the theorem by stealth or alter the original reviewed contribution.
6. **Verify.** Use the native proof/test entry point, exact head, independent replay and applicable axiom policy. The donor's proof does not verify the recipient. A mathematical argument, finite test, successful elaboration, independent replay and actual upstream use are different gates.
7. **Retain.** Promote the card in the shared tactics shelf only after its actual verification level is recorded. Retire redundant cards or relabel failed routes. Track the next useful falsifiable experiment; do not create work just to fill a catalog.

## A portable tactic card

```yaml
id: <stable-mechanism-name>
version: 1
trigger: <obstruction shape that suggests trying it>
input_shape: <exact objects>
operation: <reusable transformation, not a problem-specific step>
requirements: [<necessary conditions>]
output_shape: <new obligation or certificate>
preserves: [<invariants>]
cost_or_loss: <what remains or may be lost>
falsifier: <small failed-boundary example>
source: {url: <public source>, revision: <immutable pin>, attribution: <author>}
verification: {stage: candidate, evidence: []}
transfer: {target: <open target>, missing_interface: <exact obligation>, evidence: null}
retire_if: <overlap, counterexample, disproved hypothesis, or better mechanism>
```

Allowed evidence levels: candidate → written argument → native checked → independently replayed → actual checked client → independent adoption. These describe specific claims and do not automatically imply review/merge. In particular, a scout suggestion starts as a candidate, a failed tactic is not false mathematics, and a source's published claim is not our independent proof.

## Run this as a research loop

On each authorized discovery pass, select at most a few nonduplicative candidates from actual paper/code or existing work. Distill the strongest one only if it changes a concrete next attack. Use graph-guided retrieval to find candidate bridges, and record failure memory scoped to proof context and revision. Send useful differences rather than routine reports. Do not post to third parties, enable workflows, copy private research, or alter approved branches unless separately authorized.

A reusable tactic earns its place through compression (fewer independent obstacles), transfer (real consumers), sharpness (verified boundary), and reviewability (small stable interface). Measure these separately; proof kernel verification is not a novelty or impact score.

See [verification.md](verification.md) and [graph-search.md](graph-search.md). The shared public tactic shelf can live here, while problem-specific receipts and dependency events remain in the authorized project and Lightcone.
