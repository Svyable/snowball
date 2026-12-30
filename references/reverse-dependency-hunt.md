# Reverse Dependency Hunt

**A Svyable math hack.** Start with a proved mechanism and search for the problems it unlocks. The output is a real dependency edge, not another isolated lemma.

## Procedure

1. **Select a donor.** Pin the exact declaration or proof, source revision, attribution and verification. Extract its weakest reusable input/output contract and the assumptions that make it work.
2. **Hunt backwards.** Search open problems, proof gaps, reviewer requests and library source for the *missing obligation*, not just the donor's name. Also inspect independent citations and imports; they can reveal an entire family of consumers. A similarity score only retrieves candidates.
3. **Match the contracts.** Write the target statement, exact local goal, required hypotheses, and the proposed adapter. Check the smallest dropped-premise falsifier. If the donor is too strong or its hypotheses do not transport, record the failed edge.
4. **Make the edge executable.** On a scoped, authorized branch, use the smallest native import and show an actual typed client. Preserve the upstream statement, prove any bridge, run warning-fatal native compilation, named axiom audits, fresh independent replay and exact-head CI. Do not copy code without compatible licensing or disrupt the receiving author's work.
5. **Close the loop.** Offer the verified adapter through a specific authorized collaboration or contribute it to the appropriate library. Credit the donor and the receiver; track whether another researcher actually cites or uses it. Re-scan the receiver's own dependencies for the next transfer.

## Case study: Erdős 1168 → 1218

The independently authored [Erdos1218 credits](https://github.com/tokengr1nder/Erdos1218/blob/75031a0c31ad96045de1eed8d2a62eadde6c14ff/CREDITS.md) explicitly identify both [Ian Qvist's argument for #1168](https://github.com/lefttosolve2/open-math-agents/pull/3357) and [Sven Hardy Benson's free-transversal construction](https://github.com/Svyable/erdos-1168/blob/19215ff4855a5f19d3471f49394da6b198b1f026/Erdos1218/EHR1168.lean). This is documented independent reuse. The receiving proof has its own authorship and additional ingredients; the donor alone does not prove the receiver. The exact receiving statement is a [GCH-conditional result](https://github.com/tokengr1nder/Erdos1218/blob/75031a0c31ad96045de1eed8d2a62eadde6c14ff/Erdos1218Proof.lean#L2915-L2921), not an unconditional closure claim.

## Edge ledger

| Field | Required evidence |
|---|---|
| Donor | Declaration, immutable pin, cited original author |
| Consumer | Exact repository/problem and current source/goal |
| Missing interface | Typed obligation, compatibility assumptions and smallest falsifier |
| Adapter | Actual source and exact verification receipt, if available |
| Attribution | Both contributions; preserve original source and license |
| State | Candidate, checked adapter, independently adopted/cited, or upstream accepted |
| Next action | One scoped action, current owner, dependency/review gate |

Do not promote a candidate based on keyword overlap, compile success alone, a self-authored demonstration, or an invitation. Track independent adoption separately from registry and merge acceptance. One real transfer can be worth more than fifty isolated proof files.

## Practical search priorities

Start with a load-bearing construction (transversal, matching, finite separation, extremal witness, conservation law, identifiability, exact coupling), then retrieve targets in decreasing order of evidence: explicit open obligation, actual author request, live typed use, analogous mathematical statement. Return at most one distinct high-value target on each bounded pass; avoid duplicate owners and repetitive public messages.

Connect to [tactic distillation](tactic-distillation.md), [graph-guided retrieval](graph-search.md), [claim-first concurrency](claim-guard.md), and [verification](verification.md). Reverse dependency hunting complements, rather than replaces, question-first proof search.
