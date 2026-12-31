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

## Braid Attack

Use the [Braid Attack](braid-attack.md) when two distinct mechanisms have a shared typed crossing. Retain a bridge only if the joint result changes a specific target, and distinguish a candidate crossing from a verified adapter and real independent adoption.

## Reverse Dependency Hunt

Use [Reverse Dependency Hunt](reverse-dependency-hunt.md) to invert the distillation loop: start from an existing donor contract and seek an actual independent consumer. Distinguish proposed, adapter-checked, independently adopted, and upstream accepted edges. The #1168 → #1218 documented reuse is the motivating case.

## Run this as a research loop

On each authorized discovery pass, select at most a few nonduplicative candidates from actual paper/code or existing work. Distill the strongest one only if it changes a concrete next attack. Use graph-guided retrieval to find candidate bridges, and record failure memory scoped to proof context and revision. Send useful differences rather than routine reports. Do not post to third parties, enable workflows, copy private research, or alter approved branches unless separately authorized.

A reusable tactic earns its place through compression (fewer independent obstacles), transfer (real consumers), sharpness (verified boundary), and reviewability (small stable interface). Measure these separately; proof kernel verification is not a novelty or impact score.

See [verification.md](verification.md) and [graph-search.md](graph-search.md). The shared public tactic shelf can live here, while problem-specific receipts and dependency events remain in the authorized project and Lightcone.

## Distance to consistency

Do not stop at a Boolean satisfiability test. Given a claim and an explicitly specified set of admissible counterfactual inputs, measure the infimum of a meaningful discrepancy among inputs making the claim consistent. Seek an attained exact value, a sound lower bound and an independent extremal certificate. Separate an impossible model from missing context, and distinguish the nearest compatible mathematical input from an actual input record. Never use an audit certificate as a determination of intent.

```yaml
id: distance-to-consistency
version: 1
trigger: individually plausible claims conflict, or a reported optimum fails its certificate
input_shape: observed aggregate constraints, fixed assumptions, admissible comparison space, nonnegative cost
operation: derive a separating inequality or projection, then match its lower bound with an attaining mathematical witness
requirements: [precise common population or fixed design, explicit mutable dimensions, stated norm or cost, exact source provenance]
output_shape: attained discrepancy threshold, incompatible certificate, or precise conditional bound
preserves: [fixed margins or design, original evidence, exact scope, distinction between feasibility and intent]
cost_or_loss: admissible set can be empty; a compatible summary does not authenticate records
falsifier: three individually valid equality/equality/disequality pair tables on two units have no joint histogram; one-dimensional regression can be compatible only after a nonzero hypothetical adjustment
source: {url: "https://github.com/Svyable/FraudLib/pull/2", revision: "1acd2a7138a80ca3d786cfc90517a8b138a0a178", attribution: "Classical marginal feasibility; new formal diagnostic synthesis in FraudLib; no priority claim"}
verification: {stage: independently replayed, evidence: ["https://github.com/Svyable/FraudLib/actions/runs/52405772777", "https://github.com/Svyable/matheconlib/actions/runs/52405622470"]}
transfer: {target: "Constrained regression audit and overlapping-table discrepancy", missing_interface: "Domain-specific exact attainment and explicitly justified independence or common witness", evidence: "https://github.com/Svyable/matheconlib/compare/b5e482b87f5b0159d814865d5e10bef925289f38...cca82f54618731da2f4c330d50ccc71811517d45"}
retire_if: another native mechanism proves the same certificate or the domain assumptions do not transfer
```

**Independently replayed instances and a portable interface:**

- Fixed-design rank-free least squares: the unrestricted minimum squared outcome discrepancy for a reported coefficient is the excess squared residual norm above an optimum. For a constrained linear edit space, compatibility is a range-membership condition; when feasible, projecting out its kernel produces the unique minimum-norm witness. The checked synthetic two-value case has minimum squared discrepancy 2 with both coordinates available, 4 with one fixed, and no feasible comparison when both are fixed. This is a held downstream MEL leaf, not a merged or empirical misconduct result.
- Three exact binary pair tables on the same population with fixed one-way counts: each local pair may be valid while no joint histogram exists. The feasible triple count is an interval; at most one global triangle constraint can be positively violated. The positive gap equals the minimum total absolute discrepancy of any compatible pair-summary triple, and is attained in Lean. See [FraudLib F004](https://github.com/Svyable/FraudLib/pull/2). The site is a separate tested implementation, not extracted Lean code. The capped, minimax and weighted extensions now have [native CI and independent replay](https://github.com/Svyable/FraudLib/actions/runs/52408046019) and are [merged](https://github.com/Svyable/FraudLib/pull/3).

- General attained-minimum certificate: a nonnegative value, a universal lower bound, and an admissible witness that attains it imply an exact budget threshold. Restricting the admissible set cannot lower a certified minimum; independent choices with separable additive costs sum, whereas constraints acting on a **shared** choice only guarantee a maximum lower bound. Tightness of that bound requires a common attaining witness. In the verified regressions two copies of the same requirement cost 1 jointly, not 2; another feasible intersection costs 3 despite individual minima 1 and 2. The exact general interface and native client are in [PR 4](https://github.com/Svyable/FraudLib/pull/4), with [124 standard-only named audits and fresh transitive replay](https://github.com/Svyable/FraudLib/actions/runs/52409095816). It does not assert attainment in every new domain.

The portable workflow is to discover a certificate on the boundary, make the distance explicit, prove a lower bound and attain it, and test the case where the permitted comparison space changes. No-world-first claims, no modification of original evidence, and no accusations from an arithmetic inconsistency.

## Chebyshev method family: convert diffuse difficulty into a sharp certificate

Chebyshev is an architect/retrieval alias, not a single tactic. Keep the three mechanisms distinct and do not count a shared surname as a mathematical connection.

| Attack | Input and operation | Exact boundary / falsifier | Native route and concrete client |
|---|---|---|---|
| **Logarithmic prime mass** | Replace a multiplicative divisibility obstruction by an additive sum of log primes. If every prime below q divides a nonzero integer N, the primorial of q−1 divides N, so its logarithm is bounded by log N. Use θ(x) = Σ_{p≤x} log p or ψ(x) = Σ_{p^k≤x} log p; apply asymptotics only with the correct quantifiers. | Global θ(x)~x does not control every short interval or residue progression with growing modulus. A gap may contain no prime even when global asymptotics hold. | [Mathlib WeakPNT](https://github.com/leanprover-community/mathlib4/blob/fc4f59e5/Mathlib/NumberTheory/LSeries/WeakPNT.lean), `Chebyshev.tendsto_theta_div_atTop` and `exists_prime_of_theta_lt`. [FC #8901](https://github.com/google-deepmind/formal-conjectures/pull/8901) is a real client: coefficient-1 upper bound for Erdős #457 (proof target). Improving the coefficient below 1 is open in #1181. #460 and #539 require actual uniform transfer, not just global PNT. |
| **Moment-to-tail certificate** | Replace an unknown probability law by its second-moment budget. For t>0 and finite variance, P(|X−EX|≥t)≤min(1,Var(X)/t²). | The bound is attainable when 0≤σ²≤t² by mass σ²/(2t²) at each of ±t and remaining mass at 0; for σ²>t² a symmetric two-point law at ±σ attains 1. No Gaussian tail, independence or simultaneous-event bound follows from variance alone. | [Mathlib variance](https://github.com/leanprover-community/mathlib4/blob/fc4f59e5/Mathlib/Probability/Moments/Variance.lean), `ProbabilityTheory.meas_ge_le_variance_div_sq` (or extended variance formulation). Reuse for MEL Markov reserve and risk certificates, WaveLib noisy signal bounds, EnergyLib adequacy. Check native results before adding a sharper scoped client. |
| **Equioscillation / minimax approximation** | Replace many approximation inequalities by alternating extreme values. For n≥1, 2^(1−n) Tₙ is the classical monic degree-n minimizer of sup norm on [−1,1]; the alternating n+1 extrema give the lower bound by forcing too many roots of the difference of any strictly better monic polynomial. | Fixed degree, leading coefficient and interval are load-bearing: without monicity, the zero polynomial wins; Tₙ grows outside [−1,1]. L² fit and L∞ optimality are different tasks. | [Mathlib polynomial Chebyshev](https://github.com/leanprover-community/mathlib4/blob/fc4f59e5/Mathlib/RingTheory/Polynomial/Chebyshev.lean) supplies recurrence, degree and leading coefficient. Verify whether the full real minimax endpoint already exists before porting; potential concrete clients are WaveLib uniform passband/ripple approximation and robust MEL response approximation. No full filter-design or new minimax verification claim. |

**Reaction rule:** select the mechanism by the obstruction, not the name. Use a log-mass budget to attack divisibility, a moment budget to certify risk, or alternating extrema to certify a uniform approximation. In each case isolate the first missing native lemma and record an exact boundary witness. A closed finite bound does not automatically imply an asymptotic conclusion; an asymptotic result does not automatically provide finite constants. Source-level reuse and any new Lean proof are separate gates.
