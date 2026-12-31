# Basin Escape Attack

**Change the representation before spending the next budget in the same neighborhood.**

A stalled proof search can be locally coherent and globally unproductive. A failed edit in one representation may become useful after the state changes. This is a search hypothesis, not a new theorem or an excuse to ignore a valid mathematical obstruction.

Process inspiration: Justin Wetch's [Anthropic kernel challenge account](https://www.justinwetch.com/blog/anthropic-kernel-challenge) and [Skill RSI](https://www.justinwetch.com/blog/skillrsi/). The following protocol is our original adaptation for Lean and repository review. It does not reproduce the challenge implementation, imply that any technique caused a leaderboard result, or establish a Lean productivity gain.

## 1. Fixed contract, independent first passes

Use the [claim-first guard](claim-guard.md) before starting. Fix one question with its exact original proposition, assumptions, native types/imports, repository and dependency revisions, current obstruction, required proof gates, authorized paths and publication boundary. Keep all essential assumptions fixed; a new variant is a separate task, never a substitute for the target.

Before hearing the coordinator's favored approach or one another's suggestions, request small independent initial plans from authorized workers. Give each the same public source material, exact target and available tools. They should return a representation, a decisive missing lemma, and the smallest falsifier. Preserve those plans before sharing the incumbent opinion. Independence here means separate initial framing, not independent human authorship or a statistical guarantee.

Allocate one bounded comparison, with equal per-arm effort ceilings and a fixed total budget recorded in advance. Use a serial version when parallel workers or independent compute are unavailable; label actual independence and budget limitations.

| Arm | Concrete job | Required negative control |
| --- | --- | --- |
| Incumbent improvement | Strengthen the smallest load-bearing lemma within the existing representation. | Show what still fails if the claimed improvement is omitted. |
| Representation change | Reformulate through a typed alternative: quotient, dual, invariant, orbit, incidence, decomposition, or other native carrier. Prove the transport direction needed for the original target. | A false converse, information loss, singular case, or wrong endpoint that would break the transport. |
| Falsifier / fresh approach | Try to invalidate an alleged necessary step or find a genuinely different certified route. Prefer a decisive small witness over another large speculative build. | Test the actual original quantifiers and boundary assumptions; a counterexample to a stronger claim does not refute the target. |

Same source cutoff and gates for all arms. Assign a distinct writer and isolated branch/path before coding. Never bypass credential, sandbox, platform-resource or human-review restrictions. Compare actual consumed time/compute, including setup, failed attempts and proof checks; if an arm cannot run, record that outcome, not an invented score. No repeated cache fleets or automatic upstream publication.

## 2. Conditional failures stay conditional

The existing [failure memory](graph-search.md) records exact failed attempts. Use the following extension for *representation-dependent* decisions: preserve a receipt attached to the goal, exact head and dependency lock, context/assumptions, representation, attempted operation, prerequisites, failure category, evidence, and budget. No globally banned tactics or names.

- **Mathematical falsifier:** a genuine counterexample to a particular statement remains decisive for that statement with those premises. A changed representation must preserve that constraint or explicitly prove why its new obligation is different.
- **Search failure:** timeout, elaboration failure, rejected local edit, or a bounded unsuccessful search is evidence about that attempt and context only. It never proves impossibility.
- **Relevant change:** a different invariant, additional already-verified premise, corrected abstraction or exact dependency change may warrant reconsideration. Identify the concrete changed input and why it addresses the old failure. Write a new predeclared falsifier or acceptance check that can discriminate the revived route from repeating the old one.
- **Irrelevant change:** renaming, refactoring with unchanged semantics, or extra budget alone is not evidence that a rejected representation now works. Keep the old receipt and do not automatically restart it.

Reactivation is an explicitly bounded experiment, not erasure of failure history. A live head change invalidates an exact-head verification receipt; it does not invalidate a logically sound counterexample automatically. Retain both receipts and record the new attempt separately.

### Exact toy obstruction: an initially bad edit may later be good

Minimize cost using two binary modifications A and B. Suppose the complete cost table is:

| | B absent | B present |
| --- | ---: | ---: |
| A absent | 10 | 8 |
| A present | 11 | 3 |

At the initial state A increases cost by one (11−10), so a strict greedy rule rejects it; B decreases cost by two (8−10). After B is present, A reduces cost by five (3−8). The discrete mixed difference is 3−11−8+10 = −6. Thus “A failed alone” cannot justify permanently banning A. A one-pass A-then-B search stops at 8 while the global minimum is 3.

The representation change may expose an interaction, but the table alone is **not** evidence of Lean proof productivity. Retrying A spends an extra evaluation; it is not a matched-budget win. Negative controls: an additive table has zero mixed difference, so A's marginal change is identical before and after B; and even a negative mixed difference need not turn A's marginal change favorable (10, 14, 8, 10 gives +4 before B and +2 after). A useful interaction requires the actual sign reversal or a separately verified gain, not merely nonadditivity.

## 3. Challenge the procedure itself

Use the [recursive experiment](recursive-experiment.md) and [verification gates](verification.md). Set up a champion (current procedure) and a challenger (current procedure plus one precise Basin Escape change). Freeze a disjoint held-out set of exact goals before tuning. Exclude target proof bodies, equivalent disclosed answers and future/descendant source leakage. Use comparable task/worker conditions, identical available donor evidence, equal total resource ceilings and identical acceptance gates; include unsuccessful tasks, ties, null results and missing observations. Blind reviewers to the method where practical. Record all deviations and do not silently swap targets or decide the winner on the tuning set.

Report separately:

- Original-target proofs that pass exact native checks, named axiom audits and independent kernel replay, or decisive checked falsifiers of the exact claim. Distinguish full closure from variant and conditional reduction.
- Distinct verified downstream client uses and actual independent adoption when observed; no hypothetical consumers, duplicated claims, or author-count proxy.
- Wall time, consumed compute/model budget, cache/build cost, failed attempts, changed dependency surface and reviewer burden (e.g. review time, substantive review corrections and unresolved blockers when observable).

Before the experiment, state a promotion rule: the challenger must deliver materially better verified original-target outcomes or useful checked client outcomes within the same ceiling, without degrading proof integrity or increasing maintainer burden beyond the agreed bound. A faster proxy, more PRs, retrieval recall, attractive new names or a weakened theorem is not promotion evidence. Unknown reviewer burden or adoption is unknown; hold the method rather than assume improvement. When a negative control fails, a target is weakened, costs exceed the ceiling, or an approved result regresses, revert to the champion and retain the failed experiment. Do not retroactively adjust thresholds to make the challenger win.

Stop when the budget is consumed, the original target has a verified closure, the next step depends on an unresolved external decision, or no distinct falsifiable route survives. A held useful reduction and an honest boundary are valid outcomes; do not invent research to fill the queue.

## 4. Speculative preparation is not inferred authorization

A complementary process idea is preparation before a likely next *already authorized* research task. The [preemptive-prompter model card](https://huggingface.co/ecogpt/preemptive-prompter) describes scoring unsent drafts on-device; we do not adopt that input collection, its weights or code, or interpret its uncalibrated scores as probabilities. For Snowball, use only goals, source revisions and events already within the authorized task. Cheap read-only preparation might locate a declaration, check a dependency pin, or enumerate a tiny falsifier. Do not collect unsent drafts, infer private intent, share remotely, contact anyone or start public writes on speculation. Discard stale prepared material when its exact statement, head or dependency context changes.

If a calibrated probability p describes whether a prepared result will actually be useful, and its net success benefit B and discard cost C are positive in the same units, expected net benefit is pB − (1−p)C. It is positive exactly when p > C/(B+C). This is elementary decision arithmetic, not proof of calibration or permission to act. Without calibration, use a small fixed preparation budget and measure held-out usefulness and discarded work; never convert an arbitrary confidence score into authorization. The same champion/challenger gate applies.

## 5. Freeze the judgment before sharing the answer

Process inspiration: phyous's [Research Swarm for Codex](https://gist.github.com/phyous/07cbd9ef667338b65c0da93bfc66a147).
This is an original addition to the Snowball protocol, not an imported skill.
It changes how evidence is collected, not the existing authorization or proof gates.

### Two different kinds of independence

An independent initial *plan* is already part of Basin Escape. Add a blind
*prediction*: before the candidate answer is disclosed, give a fresh reviewer
only the fixed question card, its immutable premises and a bounded test budget.
They record an expected pass, fail or unknown, the smallest discriminating input,
and a reproducible calculation or proposed test. Freeze that short record before
revealing the candidate. A reviewer who already saw the answer is not blind;
label that review accurately rather than manufacturing independence.

Assign a second reviewer a different question. For instance, one checks the
shared witness obstruction while another searches earlier equivalent statements
or attacks an allegedly necessary hypothesis. Multiple executions of one
counterexample are useful reproducibility, not multiple distinct objections.
When conclusions differ, return to the first input or implication at which they
diverge; resolve that smaller case before expanding the proof.

### Test whether the borrowed mechanism is load-bearing

For an imported donor D, fix the exact target and verified prerequisites.
Attempt one bounded comparison with D removed from the proposed proof route:
use the earlier native API or an elementary derivation instead. Inspect actual
declaration dependencies, not just import statements. Distinguish:

- **Required by this route:** identify the exact proof obligation discharged by D;
  the bounded alternative did not replace it. This is not a theorem that D is
  mathematically indispensable.
- **Conditional:** D is needed only with the stated additional constraints,
  representation or performance contract.
- **Replaceable:** a checked, scope-identical alternative removes D.
- **Inspiration only:** no actual proof use has been established.
- **Unresolved:** the comparison did not settle the dependency.

Retain the donor credit even if an alternative is available. Do not silently
replace a reviewed proof, change its hypotheses, or count the replacement as
another new result. Report actual cost and replay status for both routes.

**Toy discriminator.** Two closed constraints on one rational intercept,
`a ∈ [0,1]` and `a ∈ [2,3]`, each admit a witness; their intersection does not.
The obstruction is already certified by `2 > 1` (maximum lower endpoint
exceeds minimum upper endpoint). A generic separation or optimization theorem
would be optional for this small instance, not evidence of mathematical
necessity. Conversely an intercept `a = 1` attains both `[0,1]` and `[1,2]`.
These are arithmetic controls, not an ablation of an actual Lean dependency.

### One decision record, two proof obligations

The lead maintains one record per claim and exact source, including rejected
routes. For an optimum or exact bound, record an attaining witness and the
exclusion of every strictly better admissible alternative separately. For
example, a feasible candidate at cost 6 neither certifies cost 6 is minimal nor
refutes a candidate at cost 4. A failed search for cost 4 is not exclusion.

```
claim / exact head / frozen assumptions / owner
precommitted prediction / evidence / reviewer exposure
donor obligation / ablation outcome / actual resource cost
attainment: pending | checked | inapplicable
exclusion:  pending | checked | inapplicable
disagreement / smallest distinguishing case / resolution
disposition: retire | hold | authorize next bounded gate
```

Attach the existing [verification receipt](verification.md) separately.
The lead decides from the checked evidence under the fixed budget, not from
votes, agreement, or the number of attempts. Stop under the existing Basin
Escape rules; rejected or unresolved alternatives remain visible without
inflating the result count. No process proposal is evidence of empirical
productivity until the matched holdout gate passes.

## Paste-ready research prompt

> Apply Snowball's Basin Escape Attack to **[exact goal, repo and immutable revision]**. Read the original proposition, native interfaces and active owners first; preserve its quantifiers, assumptions, protected paths and contribution policy. Freeze a bounded total effort and matched per-arm ceilings. Before revealing the coordinator's preferred approach, collect independent initial plans: (1) improve the incumbent's smallest load-bearing step, (2) change representation and prove the transport needed for the exact target, (3) seek a distinct falsifier or fresh certified route. A previous failed search is conditional on its head, context and representation: reactivate only after a specific relevant change, with a new falsifier or acceptance check. Preserve failure receipts. Freeze a fresh reviewer's prediction before disclosure, test alleged donor necessity against one bounded alternative, and keep attainment and exclusion in one lead-owned decision record. Compare exact checked outcomes, real distinct client uses, resource/time cost and reviewer burden, not PR count or conjecture proximity. No weakening goals, hidden axioms, diagnostic suppression, policy bypass, active-branch overwrite or external posting. Run native exact-head verification and independent fresh kernel replay with named audits for any new proof. Hold unfinished work and return a concise checkpoint: evidence, what actually changed, missing obligation, cost, and the next distinct falsifiable route. If none survives, stop.

Distill genuinely verified reusable transformations into [tactic cards](tactic-distillation.md). The Basin Escape Attack itself is **proposed process guidance** until a matched holdout provides evidence; a useful toy counterexample is not an empirical productivity result.
