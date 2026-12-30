# Braid Attack

**A Svyable math hack.** Weave independently understood mechanisms around one exact mathematical obligation. A braid earns its name when the combined route exposes a theorem, certificate, obstruction or actual client that neither strand supplies alone. Mere thematic similarity, co-imports, and a sequence of unrelated PRs are not a braid.

## The method

1. **Name the target.** Start with a live mathematical question, a specific reviewer obstacle, a source theorem that could serve an independent client, or a precise experiment. Write the unchanged target statement and the acceptance test. Check current owners, prior literature, branch leases and scope.
2. **Choose strands.** Select two or more genuinely different mechanisms. Pin each source, assumptions, license, attribution and verification stage. Describe the separate contribution of each in one sentence. A candidate is not a verified donor.
3. **Find the crossing.** Give the shared carrier, normalization, maps and side conditions explicitly. State the missing bridge: a commuting identity, iff, exact loss, common witness, comparison inequality, dual certificate or minimal sufficient invariant. Distinguish proof of the bridge from an analogy. Try transport both directions where meaningful.
4. **Pull the braid tight.** Look for cancellation, hidden symmetry, exact extremizers, quantified stability, or elimination of an unnecessary variable. Test a genuinely smaller case after dropping each cross-strand compatibility condition. In particular, separate individual feasibility from common feasibility and pairwise compatibility from global compatibility.
5. **Prove one native seam.** Implement the smallest theorem that composes the mechanisms in the receiving library's existing vocabulary. Keep candidate and verified branches separate. Use exact-head warning-fatal compilation, named axiom audit, independent fresh replay, and actual statement comparison when crossing a problem or library boundary. Do not touch reviewed heads or import whole incompatible toolchains merely to obtain an analogy.
6. **Stress the combined result.** Supply an attaining witness or counterexample when relevant. Compare a single-strand baseline with the braid at the same effort budget: does it close the target, reduce required information, sharpen a bound or unlock an additional real consumer? An unsuccessful proof attempt does not falsify a theorem.
7. **Return and re-braid.** Show a typed downstream client or a documented independent use; attribute each strand and the new bridge separately. Offer one scoped collaboration only when authorized. Feed the exact new mechanism and boundary cases back into the tactic shelf and repeat the reverse-dependency hunt. Do not manufacture adoption or double-count a contribution.

## Three different attacks

| Attack | What changes |
|---|---|
| Mechanism fusion (molecule) | Two operations on compatible objects compose into one useful operation. |
| Reverse dependency hunt | One verified donor is matched to a real missing prerequisite in another proof. |
| Braid attack | Distinct routes meet at a shared interface; proving their joint relation unlocks a result that requires their interaction. |

These overlap and can be sequenced. Do not assign different credit merely because two labels apply.

## Worked example — a quotient of solvability probes

Inspired by Samuel Korsky's [tournament-domination preprint, Lemma 2.1](https://hexagonmath.org/pdf/2612.10986v2), combine finite linear algebra with the information-compression idea that observations determine an equivalence relation. For linear maps A: V → W, Uᵢ: Lᵢ → L and T: L → W, and subspaces Hᵢ of V, consider the probe

    Sᵢ(ℓ,c) = ∃ u ∈ Hᵢ, A u = c + T(Uᵢ ℓ).

Let qᵢ be the quotient by A(Hᵢ). Solvability becomes qᵢ(c + T(Uᵢ ℓ)) = 0. Equality of all probes is equivalent to equality of every qᵢ ∘ T ∘ Uᵢ: the backward direction is immediate, and the forward direction uses c = −T(Uᵢ ℓ). The quotient is thus a candidate exact observational record, not merely a sufficient encoding. This argument holds without requiring injectivity of A; the finite binary case is a separate specialization.

This is a **written, finite-tested research candidate**, not a verified Lean theorem or the full #902 upper bound. The [held source](https://github.com/Svyable/500/tree/7681d9754cbab8032c966d997a6087005d67045b/research/erdos-902) contains the proposed Mathlib adapter and reproducible checks; the exact native proof and fresh replay are still required before promotion. Attribute the motivating preprint, the classical quotient mechanism, and the new observational-equivalence argument distinctly. The baseline is the sufficient record, not a claim that the paper's bound is wrong.

## Portable braid card

```yaml
id: <mechanism-first-id>
target: {statement: <unchanged exact goal>, source: <pinned source>, gate: <test>}
strands:
  - {mechanism: <donor A>, revision: <pin>, assumptions: [], evidence: <level>, credit: <author>}
  - {mechanism: <donor B>, revision: <pin>, assumptions: [], evidence: <level>, credit: <author>}
crossing: {carrier: <shared objects>, adapter: <typed obligation>, invariant: <preserved quantity>}
joint_result: <exact statement and scope>
falsifier: <smallest relevant wrong-direction or dropped-assumption example>
baseline: <single-strand route and matched budget>
verification: {stage: candidate, receipts: []}
consumer: {source: <real client or null>, relation: proposed, evidence: null}
next: {owner: <authorized owner>, gate: <one falsifiable step>}
```

Record whether the actual relation is equivalence, implication, bound, counterexample, source-observed reuse, or a proposed analogy. A claimed theorem and its independent verification are different records. See [tactic distillation](tactic-distillation.md), [reverse dependency hunt](reverse-dependency-hunt.md), [claim guard](claim-guard.md), and [verification](verification.md).
