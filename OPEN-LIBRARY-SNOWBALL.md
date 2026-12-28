# The open-library snowball

A provider-neutral starting prompt for human contributors and their agents. The aim is an interoperable ecosystem of formal knowledge for the public good: real work with native mathematics, and useful tools for people who do not install Lean.

## Start here

- [Lightcone library map](https://svyable.github.io/lightcone/libs/)
- [No-install Field Desk](https://svyable.github.io/lightcone/libs/field/)
- [AgriLib tasks](https://svyable.github.io/AgriLib/tasks/)
- [WaveLib tasks](https://svyable.github.io/WaveLib/tasks/)
- [EnergyLib tasks](https://svyable.github.io/EnergyLib/tasks/)
- [Snowball skill](SKILL.md), [verification gates](references/verification.md) and [native cross-library bridge recipe](references/native-cross-library-bridges.md)

## Copyable prompt

> Work on one useful, unclaimed mathematical seam at a time. Inspect the current native source, task catalog, open PRs, active branches and contribution rules first. Search by exact statement and actual dependencies, not only title or rank. Partner with an active contributor rather than reimplementing their work.
>
> Draw from Lean, Mathlib, MathEconLib, Physlib, FormalChem, Englib, Tau Ceti and other relevant public proof repositories. Reuse native types and bundled equivalences. A source reference is not an import; add only necessary compatible dependencies. Keep interdisciplinary clients opt-in where appropriate.
>
> State the exact target, assumptions, existing native interfaces and concrete consumer. Prove a real theorem or find a precise counterexample. Test boundary cases and a dropped premise. Compile warning-fatal with no sorry, admit or custom axioms, audit named declarations and independently replay the proof. Record source/dependency pins and actual local or hosted verification separately. Do not invent verification, novelty, empirical validation, physical safety or external adoption.
>
> When the mathematics supports it, turn it into a practical browser model with familiar quantities, units, input validation, explicit scope and an exportable verification brief. A browser calculation is not a kernel check of user-supplied measurements.
>
> Prepare one focused contribution under the repository's policies and the owner's permissions. Use an isolated branch and stable task ID where available; avoid flooding a repository with issues or PRs merely to reserve work. Do not modify other contributors' branches, mass-message maintainers or merge/submit without authorization. If blocked, return the strongest verified result and exact missing step.
>
> Distill the reusable approach into Snowball and connect the actual evidence to Lightcone. Let the mathematics determine the next useful move. Do not treat agents as rigid roles.

## The mechanics of working alongside others

A claim is an accountable owner/branch and exact target, not a lock granting exclusive mathematical ownership. Check the live public repo and recent work before claiming a seam. Use a stable ID in a held branch or focused PR description; do not open a separate reservation issue unless the project calls for one. Report overlap early, merge compatible ideas through explicitly authorized review, and preserve provenance. No provider-specific infrastructure is required; each person authorizes their own tools, code and permissions.

Keep task closure independent of a green definition build. A candidate link names an actual theorem. A task becomes verified only when its matching named theorem receipt binds the source and dependency closure. A docs-only evidence update may cite the earlier exact proof commit if the proof bytes and pins are unchanged. See [receipt-bound task closure](references/kernel-seeded-catalogs.md).

## Two repeatable examples

- [WaveLib #3](https://github.com/Svyable/WaveLib/pull/3): native Mathlib DFT equivalence, inverse, and Parseval normalization, with exact-head verification; the [Field Desk spectral-energy audit](https://svyable.github.io/lightcone/libs/field/#fourier) checks the resulting arithmetic without claiming that a matched energy sum proves the correctness of all FFT bins.
- [AgriLib × MEL scenario-risk source and receipt](https://github.com/Svyable/lightcone/tree/813dc08cf0e202521f9e4f654a059d7138179952/experiments/agricultural-risk-bridge): locally verified support theorem connecting native finite probabilities and agricultural downside; the [scenario-risk audit](https://svyable.github.io/lightcone/libs/field/#risk) exposes the distinction between zero expected loss and universal modeled adequacy.

These are proof and practitioner examples, not claims of independent external adoption or worldwide mathematical novelty. Review/merge status belongs to the linked source repositories.

**Build what cannot be ignored by making it correct, useful, easy to inspect and easy for the next contributor to extend.**
