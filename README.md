# Snowball

**Methods for turning a proof or a calculation into a contribution that another project can use.**

Snowball helps contributors and their research agents find useful work, check the evidence and
prepare a change for upstream review. You do not need to know Lean to start.

[Start contributing](CONTRIBUTING.md) · [Use it with an agent](#use-with-any-agent) · [Worked methods](#worked-methods) · [See it applied](https://svyable.github.io/lightcone/libs/)

## Start here

| You want to | Read |
| --- | --- |
| Make a first contribution with a hand calculation | [Contributing](CONTRIBUTING.md) |
| Choose what to work on | [Snowball skill](SKILL.md) |
| Check that nobody already owns the work | [Claim-first concurrency guard](references/claim-guard.md) |
| Confirm a proof before asking for review | [Verification and landing gates](references/verification.md) |
| Turn an explicit model or material observation into a checkable witness, certificate and negative control | [Law-to-certificate discipline](references/law-certificate.md) |
| Test a fast runtime against a pinned exact reference and meaningful mutation | [Proof-backed releases](references/proof-backed-release.md) |
| Turn an entire manuscript into a page-indexed proof and claim dependency ledger | [Paper-to-Lean](references/paper-to-lean.md) |

## Use with any agent

Share this repository and ask:

> Read the Snowball skill, apply it to my authorized project, identify one concrete blocker or reusable bridge, and show me exact verification evidence. Do not post or merge without permission.

If your agent supports skills, copy [SKILL.md](SKILL.md) and [references/](references/) into its skill directory. Other ready-made prompts:

- [Open-library prompt](OPEN-LIBRARY-SNOWBALL.md): claim a distinct proof task, verify it, and turn it into a practitioner tool when possible.
- [Dot research setup](DOT-RESEARCH-SETUP.md): copyable scout, monitor and proof-worker prompts. Start read-only and schedule only what proves useful.

A public skill is guidance. It is not a credential or an authorization.

## Worked methods

### Finding and proving

- [Question-first attack](references/question-first-attack.md): ask good questions at scale, answer them in Lean, and return the useful ones.
- [Braid Attack](references/braid-attack.md): combine independent mechanisms at one typed interface.
- [Basin Escape Attack](references/basin-escape-attack.md): change the representation when every attempt fails the same way.
- [Reverse Dependency Hunt](references/reverse-dependency-hunt.md): take one verified mechanism and find the problem that is missing it.
- [Conjecture Lab](references/conjecture-lab.md): test decision rules against matched examples, and keep the counterexamples.
- [Graph-guided proof search](references/graph-search.md): an experiment with a matched baseline and leakage controls.
- [Modular-torus pincer](references/modular-torus-pincer.md): reduce sparse power equations to sound finite covers and a separate analytic tail.

### Reusing and sharing

- [Pages acceptance standard](references/pages-acceptance.md): publish static or generated research sites with exact deployment and crawler evidence.
- [Research UI sandbox](references/research-ui.md): a portable original instrument, evidence drawer, shareable state and license review.
- [Visual evidence](references/visual-evidence.md): make the actual mechanism visible with readable native views, honest evidence labels, timelines and accessible motion.

- [Tactic distillation](references/tactic-distillation.md): turn a discovery into a reusable card.
- [Native cross-library bridges](references/native-cross-library-bridges.md): prove typed adapters between pinned libraries.
- [Kernel-seeded catalogs](references/kernel-seeded-catalogs.md): grow a task list without confusing "compiles" with "true".
- [Contribution density](references/contribution-density.md): collect public evidence on each merge.
- [Snowball the snowball](references/recursive-experiment.md): test whether a change to the method changes the next decision.

### Energy and reserve decisions

- [Shared decisions](references/shared-decision.md): one case that settles a choice for all of them (EnergyLib E065).
- [Minimum common reserve](references/common-reserve.md): a shared optimum and its sensitivity (EnergyLib E066).
- [Two-region reserve](references/corridor.md): when maxima from different outages must be added.
- [Common service under a budget](references/service-budget.md): combine cuts into a spending certificate.
- [Line expiry](references/line-expiry.md): separate cuts by exposure to price a reinforcement.
- [Directed grid cuts](references/grid-cuts.md): a siting test, with optimal cost certified by cut prices.
- [Charging window](references/charging-window.md): separate line rating, converter power and cell energy.
- [Repeating window](references/repeating-window.md): reduce a limit on every run of a schedule to two cycles.
- [Storage contracts](references/controlled-surplus.md): from a storage constraint to an optimal contract.

### Information, prices and risk

- [Odd votes](references/odd-vote.md): certify a worst-case vote with a quadratic and a distribution attaining it.
- [Price a noisy report](references/noisy-price.md): emergency recourse compared with a hard guarantee.
- [Timing option](references/timing-option.md): price a signal by the capacity left after decoding.
- [Tail Risk Desk](references/robust-tail.md): price a warning under probability caps. [Open the desk](https://svyable.github.io/lightcone/libs/field/TailRiskDesk.html).
- [Fractional tails](references/fractional-tail.md): when an event is too coarse.
- [Crossed choices](references/crossed-bids.md): compare all optimal quantities after a unit price cut.
- [Averages that hide loss](references/fibre-audit.md): audit a report that averages losses away.

### Signal peaks and windows

- [Attaining a peak bound](references/attaining-signs.md): choose signed endpoints and handle shared inputs.
- [Quantized endpoints](references/quantized-endpoints.md): when one rail determines the peak after rounding.
- [Reachable rails](references/reachable-rail.md): cancellation, quantization and error contracts.
- [Joint windows](references/joint-windows.md): keep shared samples consistent through clipping and rounding.
- [Window dynamic programming](references/window-dp.md): merge equivalent histories.
- [Minimal response layers](references/minimal-windows.md): distinguish histories by how they can continue.
- [Online pruning](references/online-windows.md): keep a real witness while skipping dominated continuations.
- [Adaptive pruning](references/adaptive-windows.md): tighten bounds with replayed feasible candidates.
- [Anytime certificates](references/anytime-windows.md): a valid headroom bound whenever you stop.

## Ground rules

Follow each project's contribution rules and existing licenses. A green CI badge is neither a
human review nor permission to merge. The proof-search protocol is experimental, and no benchmark
superiority is claimed. This repository contains no private history, tokens or notification settings.

[Lightcone](https://github.com/Svyable/lightcone) is the evidence graph. Snowball is the procedure for acting on it.
