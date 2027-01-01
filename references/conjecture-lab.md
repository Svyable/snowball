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
between the two worst losses divided by the positive site count. **Yes.** A [seven-site construction](https://github.com/Svyable/500/tree/a695f79e36e5133116c04ea135286cd7c8bfd18c/novel/warning-menu) with 25 distinct
plans per menu preserves all 28 labelled counts and 300 distances.
The exact worst losses are 4 and 2. This gives 2/7, or 28.57%.
See Warning.Seven.breakQuarter and Warning.Seven.distinct.

The new ingredient is one flag shared across two blocks. It offsets
the loss of an exceptional block for one menu. In the other menu
the dispatcher can avoid the flag or absorb it with a saving elsewhere.

[Family.lean](https://github.com/Svyable/500/blob/a695f79e36e5133116c04ea135286cd7c8bfd18c/novel/warning-menu/Family.lean)
proves that for every positive k, two menus on 3k+1 sites have exact
losses 2k and k. Both use four symbols and contain distinct plans.
Each site has its own pairing of the labels preserving its values.
The pairing may differ across sites, which is why the joint loss can
change. The normalized gap crosses every rational threshold below 1/3.
A separate agreement argument bounds every such gap by 1/2.

### Why dispatch after the outage matters

[Moments.lean](https://github.com/Svyable/500/blob/a695f79e36e5133116c04ea135286cd7c8bfd18c/novel/warning-menu/Moments.lean)
shows why a fixed rational mixture cannot certify a gap above 3/16.
If the worse menu forces at least *a* failed sites, some attack taken from the other
menu's own rows forces at least a−3n/16 expected losses against the
mixture. Only the labelled distance matrix is needed for this argument.

For example, the seven-site dispatcher observing the outage can always
limit losses to 2 in menu B. Committing to the uniform distribution
before observation lets an adversary force 82/25 expected losses by
using a row of B. This is an example for one mixture. The Lean proof
covers every rational mixture. The W6 construction below uses the
ability to switch plans after the outage is known.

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

## Reproduce the examples

In the [pinned Atlas directory](https://github.com/Svyable/500/tree/a695f79e36e5133116c04ea135286cd7c8bfd18c/novel/warning-menu), run `sh frontier.sh`
for the Lean checks and the independent Python experiments. The
Snowball workflow checks the pilot and the pinned examples. It also
enumerates the smallest all-plan attacks for the W5 sharpness family.

## W6. The sharp gap is one half in the limit

**Can the normalized gap exceed one third? Yes.** On 11 sites, two menus of
384 distinct plans preserve every site count and labelled distance,
but their worst losses are 4 and 0. For k blocks they lose 2k and 0 on
4k+3 sites. The ratio exceeds 1/3 for k ≥ 2 and approaches the upper
bound. See [the proof and construction](https://github.com/Svyable/500/blob/a695f79e36e5133116c04ea135286cd7c8bfd18c/novel/warning-menu/frontier.md)
and the [pinned Lean result](https://github.com/Svyable/500/blob/a695f79e36e5133116c04ea135286cd7c8bfd18c/novel/warning-menu/Half.lean).
[Atlas CI](https://github.com/Svyable/500/actions/runs/53092724918) checked
the named axioms, replayed the proof and tested all 4,194,304 outages
per menu for the 11-site example. Finite attainment of 1/2 remains open.

### How accurately can we forecast the worst loss?

A dispatcher inherits a report containing the roster, all labelled pair
distances and symbol counts. No plan contents are available. Choose the
first plan and read just its row of the distance matrix. Let m be n
minus the largest distance in that row. Report **(n + 3m)/4**.

Attacking the first plan forces at least m matches. Against the first
plan and a farthest plan, an attack can get at most n+m matches in
total. The exact worst loss therefore lies in [m, (n+m)/2]. Its midpoint
has absolute error at most (n−m)/4, hence at most n/4.

[WarningPrice.lean](../lean/WarningPrice.lean) proves the uniform n/4
guarantee. Even allowing a deterministic nonnegative rational forecast
that depends on the entire report cannot improve this rate. Both W6
menus induce the same report and the forecast must miss by at least k
on one of them. This rules out every rational rate below 1/4 on
arbitrarily large four-symbol instances. The result concerns uniform
error across menus. Individual reports can admit a tighter forecast.

As a small independent test, `python3 scripts/check_warning_price.py`
checks all 65,551 nonempty four-symbol menus of lengths zero through two
with each possible choice of first plan. It computes the actual loss from
all outages for each menu and checks 524,321 forecasts.

Run `sh scripts/replay_warning_price.sh /path/to/atlas` from Snowball
with Lean 4.36.0 and the Atlas checkout at `a695f79e36e5133116c04ea135286cd7c8bfd18c`.
The script checks the new proofs in a temporary copy. It then removes
only `Warning.Half.half_is_supremum`, rebuilds the donor, and requires
the unchanged forecast proof to fail at that name.

## Open question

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
