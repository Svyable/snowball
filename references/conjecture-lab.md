# Conjecture Lab

Start with a decision, propose the smallest summary that might determine
it, and actively look for two instances where the summary agrees and the
decision changes. Record a failed conjecture alongside its replacement.
Keep separate records for computational evidence, a mathematical proof,
a formal check and historical priority.

## Pilot 1 — response plans under outages

A dispatcher learns which options are down and chooses one pre-approved
plan. The [pinned Lean project](https://github.com/Svyable/500/tree/648d80c8cffa87c5d986a6cbf05fdf524045aa0a/novel/warning-menu)
contains the statements, independent diagnostic checker and proofs.

| ID | Question | Outcome |
|---|---|---|
| W1 | Do option counts at each site and all labelled pair distances determine worst loss? | Refuted. Four sites, five plans, three options. Exact loss 2 versus 1. |
| W2 | Can one check preservation of all downward-closed guarantees one site at a time? | Yes for independent site budgets, allowing plans to be disabled. See Warning.replacement. |
| W3 | What if the outages are correlated? | Warning.comparison gives an exact global containment test. Warning.liveComparison handles rules accepting every undamaged plan. |

Run `python3 scripts/hunt_warning.py` from the repository root.
Each row in the output is a site. Each column is a plan. The first number
in each score is the worst attainable loss after optimizing the plan.
The array alongside it is an outage forcing that loss. The script may
rename options and reorder sites relative to the Lean example.

The search groups three-site blocks by their summary. It tries a shared
fourth site to expose a difference. Renaming option IDs aligns frequencies.
The script checks the aligned summaries and enumerates every single-option
outage vector. Keeping only the first representative of a group can miss
other witnesses. An unsuccessful run settles nothing.

## W4 and W5 results

These are project questions. A literature search and a priority assessment
remain separate tasks.

**W4. Can the gap exceed one quarter of the site count?** Hold the number
of plans, every labelled pair distance and each site's option frequencies
fixed between menus. Allow any finite alphabet with at least two options
and exactly one unavailable option per site. Maximize the absolute difference
between the two worst losses divided by the positive site count. **Yes.** A [seven-site construction](https://github.com/Svyable/500/tree/79890b595f65f4afe38e80e72be958bef2dabe7c/novel/warning-menu) with 25 distinct
plans per menu preserves all 28 labelled counts and 300 distances.
The exact worst losses are 4 and 2. This gives 2/7, or 28.57%.
See Warning.Seven.breakQuarter and Warning.Seven.distinct.

The new ingredient is one flag shared across two blocks. It offsets
the loss of an exceptional block for one menu. In the other menu
the dispatcher can avoid the flag or absorb it with a saving elsewhere.

[Family.lean](https://github.com/Svyable/500/blob/79890b595f65f4afe38e80e72be958bef2dabe7c/novel/warning-menu/Family.lean)
proves that for every positive k, two menus on 3k+1 sites have exact
losses 2k and k. Both use four symbols and contain distinct plans.
Each site has its own pairing of the labels preserving its values.
The pairing may differ across sites, which is why the joint loss can
change. The normalized gap crosses every rational threshold below 1/3.
A separate agreement argument bounds every such gap by 1/2.

### A test for proposed W6 proofs

[Moments.lean](https://github.com/Svyable/500/blob/79890b595f65f4afe38e80e72be958bef2dabe7c/novel/warning-menu/Moments.lean)
shows why a fixed rational mixture cannot certify a gap above 3/16.
If the worse menu forces at least *a* failed sites, some attack taken from the other
menu's own rows forces at least a−3n/16 expected losses against the
mixture. Only the labelled distance matrix is needed for this argument.

For example, the seven-site dispatcher observing the outage can always
limit losses to 2 in menu B. Committing to the uniform distribution
before observation lets an adversary force 82/25 expected losses by
using a row of B. This is an example for one mixture. The Lean proof
covers every rational mixture. For a larger W6 gap, exploit the ability
to switch plans after the outage is known.

**W5. How small can a witness be when every undamaged plan must pass?**
The sharp bound is proved in Warning.Witness.upper and Warning.Witness.sharp.
For p ≥ 2 plans, allow up to d options down at each site, with 1 ≤ d < p.
Any failure of live comparison already occurs on at most ⌈(p−1)/d⌉ sites.

A failing attack hits every new plan. At some site the plans it hits use
at least d+1 distinct old options, or else an old attack could match it
site by site. Keep that site. Keep the whole instance if already small.
Otherwise assign the remaining at most p−d−1 plans in groups of at most d
to other sites, disabling their new options. The resulting attack hits
everyone and remains impossible to simulate at the retained site.

For sharpness take exactly ⌈(p−1)/d⌉ sites. At each site the old menu
uses p distinct options and the new menu merges only the same two plans.
At one site hit that pair and d−1 more plans. Allocate the remaining
plans to the other sites. Every smaller restriction can hit at most
d times its site count plus one distinct plans, so at least one plan
is always undamaged. The statement requires independent site budgets.

## Reproduce and extend

In the [pinned Atlas directory](https://github.com/Svyable/500/tree/79890b595f65f4afe38e80e72be958bef2dabe7c/novel/warning-menu), run `sh frontier.sh`
for the Lean checks and both independent Python experiments. The
Snowball workflow checks the pilot and the pinned examples. It also
enumerates the smallest all-plan attacks for the W5 sharpness family.

**W6.** Can the normalized gap exceed one third with four symbols
and distinct plans? Preserve labelled counts and all pair distances.
The existing family approaches one third from below.

**W7.** If all sites share a single outage budget in addition to their
local caps, what is the sharp witness size? First identify the smallest
case where the old responses can match each site separately but cannot
match them together.

## Submit the next experiment

1. Choose a named downstream decision and state its quantifiers, including
   what information is available before the decision.
2. Pin the exact summary and the objective before searching. Keep a
   reproducible example and a falsifier for any repaired assumption.
3. Search adjacent terminology. For this pilot that includes
   [skirting sets](https://arxiv.org/abs/2602.01080) and
   [K-adaptability](https://arxiv.org/abs/1706.07097).
4. Put the theorem in its owning project. Link a source revision, build
   inputs, axiom audit and kernel replay. Document what repository CI checks.
5. Add a new question only when a proof or counterexample changes which
   experiment should run next.
