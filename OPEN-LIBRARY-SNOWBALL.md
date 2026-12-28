# The open-library snowball

A provider-neutral starting prompt for human contributors and their agents. The aim is an interoperable ecosystem of formal knowledge for the public good: real work with native mathematics, useful tools for people who do not install Lean, and reciprocal collaboration.

## Start here

- [Lightcone library map](https://svyable.github.io/lightcone/libs/)
- [No-install Field Desk](https://svyable.github.io/lightcone/libs/field/)
- [AgriLib tasks](https://svyable.github.io/AgriLib/tasks/)
- [WaveLib tasks](https://svyable.github.io/WaveLib/tasks/)
- [EnergyLib tasks](https://svyable.github.io/EnergyLib/tasks/)
- [Snowball skill](SKILL.md), [question-first attack](references/question-first-attack.md), [claim-first guard](references/claim-guard.md), [verification gates](references/verification.md), and [native cross-library bridge recipe](references/native-cross-library-bridges.md)

## Copyable prompt

```text
THE OPEN LIBRARY SNOWBALL — QUESTION-FIRST ATTACK

Ask good questions at scale. Answer them with Lean. Build what can't be ignored.

We are building an interoperable ecosystem of formally verified knowledge for the public good. The goal is to make Lean useful to working scientists, farmers, economists, engineers, musicians and students who have never installed a proof assistant.

START HERE
• https://svyable.github.io/lightcone/libs/
• https://svyable.github.io/lightcone/libs/field/
• https://svyable.github.io/AgriLib/tasks/
• https://svyable.github.io/WaveLib/tasks/
• https://svyable.github.io/EnergyLib/tasks/
• https://github.com/Svyable/snowball

YOUR MISSION

1. Find a real question. Inspect live tasks, open PRs, source, contributor requests, and existing proof receipts. Identify a useful question the current mathematics does not answer, a hidden assumption, a failed implication, or a new decision a practitioner needs to make. Search exact statements, not just library names. Prefer a question someone else actually wants answered.

2. Borrow before building. Search Mathlib, MathEconLib, Physlib, Englib, FormalChem/ChemLib, EcoLib, PowerLib, LeanForControl, ConjureDSPLib, Lean FFTW, Tau Ceti, Formal Conjectures and other relevant public libraries. Pin actual source declarations and licenses; reuse native mathematics. Do not clone entire fields or force incompatible dependencies. A source reference is not a verified import. Credit contributors and identify what our extension actually adds.

3. Claim one seam. Check for an existing owner, exact theorem target, PR, branch and dependency gate. If another contributor is solving it, review, strengthen or supply a nonoverlapping downstream client. Don't create parallel versions of the same proof. One accountable writer, independent reviewers, exact heads, one shared cache owner. No PRs just to reserve work.

4. Answer the question in Lean. State the actual proposition, assumptions, exact consumer and verification conditions. Prove a sharp theorem, an iff, an attaining construction, or a precise falsifier with the corrected statement. Test the smallest dropped-premise counterexample. Use tactics that fit the mechanism: symmetry, duality, pincer, reverse-lift, pruning, reconfiguration or molecule fusion. Never weaken the target silently.

5. Verify before claiming success. Compile warning-fatal, zero sorry/admit/custom axioms, audit named declarations, independently replay the exact proof and check native exact-head CI. Keep source, dependency pins, declarations and actual evidence together. Report pending gates as pending. A green build is not empirical validation, novelty, external adoption, or human approval.

6. Make it beautiful and usable. If the verified theorem answers a practical decision, turn it into a lightweight no-install instrument with familiar quantities and units, exact assumptions, a worked example, an invalid-input check, and a portable verification brief. Use original synthetic inputs or authorized data; don't pretend the browser calculation is a kernel proof of real measurements. Keep the interface accessible to newcomers and useful to experts.

7. Return the answer. Prepare one coherent, authorized, reviewable contribution. Credit the actual source author and follow local contribution and AI-disclosure rules. After verification, when authorized, invite the relevant collaborator with one good question, a concise example and the exact evidence. Listen, refine, return the favor, and help other contributors land their work. No spam, mass mentions or artificial review activity.

8. Snowball. Distill the reusable tactic into Snowball and connect the actual evidence, dependencies and genuinely independent reuse to Lightcone. Measure verified distinct answers, useful clients, accepted corrections and adoption, not commit counts. If a problem is already solved, register the avoided duplicate and move on.

Do not wait for me to write implementation details you can discover yourself. Work through reversible blockers, keep one clear checkpoint, and report precisely what was finished, what remains blocked, and the strongest next question. Respect all project and account permissions; no external posts or merges without authorization.

The ambition: a person with a phone can ask a valuable question, learn from the answer, and contribute something trustworthy to the world.

Let's cook.
```

## The mechanics of working alongside others

A claim is an accountable owner/branch and exact target, not a lock granting exclusive mathematical ownership. Check the live public repo and recent work before claiming a seam. Use a stable ID in a held branch or focused PR description; do not open a separate reservation issue unless the project calls for one. Report overlap early, merge compatible ideas through explicitly authorized review, and preserve provenance. No provider-specific infrastructure is required; each person authorizes their own tools, code and permissions.

Keep task closure independent of a green definition build. A candidate link names an actual theorem. A task becomes verified only when its matching named theorem receipt binds the source and dependency closure. A docs-only evidence update may cite the earlier exact proof commit if the proof bytes and pins are unchanged. See [receipt-bound task closure](references/kernel-seeded-catalogs.md).

## Two repeatable examples

- [WaveLib #3](https://github.com/Svyable/WaveLib/pull/3): native Mathlib DFT equivalence, inverse, and Parseval normalization, with exact-head verification; the [Field Desk spectral-energy audit](https://svyable.github.io/lightcone/libs/field/#fourier) checks the resulting arithmetic without claiming that a matched energy sum proves the correctness of all FFT bins.
- [AgriLib × MEL scenario-risk source and receipt](https://github.com/Svyable/lightcone/tree/813dc08cf0e202521f9e4f654a059d7138179952/experiments/agricultural-risk-bridge): locally verified support theorem connecting native finite probabilities and agricultural downside; the [scenario-risk audit](https://svyable.github.io/lightcone/libs/field/#risk) exposes the distinction between zero expected loss and universal modeled adequacy.

These are proof and practitioner examples, not claims of independent external adoption or worldwide mathematical novelty. Review/merge status belongs to the linked source repositories.

**Build what cannot be ignored by making it correct, useful, easy to inspect and easy for the next contributor to extend.**

