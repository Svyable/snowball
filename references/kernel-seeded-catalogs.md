# Kernel-seeded contributor catalogs

**Tactic: define → challenge → validate → publish.** Build a library as a set of useful mathematical interfaces that other contributors can actually extend, rather than a pile of solved-looking declarations.

## The split that matters

A definition may elaborate correctly while a proposed theorem about it is false. Maintain three separate records:

1. **Definition inventory:** declaration, module, source revision and source bytes; inventory parsing itself is not a kernel proof.
2. **Definition/proof evidence:** exact source and dependency pins, warning-fatal build, named axiom audit and independent replay. A definition audit certifies the definition, not an open conjecture.
3. **Contributor task:** stable ID, family, declaration, module, description, proposed statement, acceptance tests, prerequisites, difficulty, open/claimed/completed status. A task is never a proved theorem until its own exact endpoint has passed verification.

## Scalable method

- Make one coherent seed PR per repository; group interlocking definitions into thematic modules. Prefer native types, unit conventions, real downstream consumers, and compatible package pins. No quota may justify filler declarations or duplicate work.
- Generate an independently browsable catalog from a shared machine-readable task schema. Source links should be pinned to actual inventoried declarations; dependency IDs must exist, be acyclic and preserve prerequisites. Keep open tasks separate from proof receipts; use repository discussion only when genuinely useful.
- Review mathematics **before** review of style. For every definition and proposed theorem, inspect signs, physical units, nonempty domains, denominators, quantifier scope, boundary conditions and totalized operations. Try the smallest dropped-premise falsifier. Example: fixed nonnegative supply of 2, demand 1 and zero controllable curtailment cannot be balanced by shedding demand. Nonnegative inputs alone do not guarantee feasibility. A directed exact condition is better than a superficially general false task.
- Combine the correctness and presentation fixes into a single reviewable update. Preserve accepted APIs and provenance; do not count regenerated docs or repeated proof checks as new math. Reuse pinned caches; run focused source gates and cheap catalog/link validation, not full cold builds for visual changes. Exact-head changes need actual check evidence; historical receipts remain valid only for matching source and dependency closure.
- Publish from an allowlisted generated artifact on accepted source updates, including PRs that did not touch docs. No bot-generated commits back to main (avoids recursive CI). A Pages success is not proof verification.
- After the seed is verified, choose one genuine multi-library client with exact typed imports. A proposed dependency edge is not independent adoption. Use Lightcone for the actual evidence links and Snowball for the workflow.

## Closing a task without manual badge management

**Tactic: bind → audit → resolve.** A contributor should be able to claim an existing seam by connecting its stable task ID to a concrete public proof declaration and module. Record this as a candidate solution, not an assertion that the task is solved.

- First search actual native APIs and prove interface equality or a transport lemma. A definition that looks different may already be one side of a bundled equivalence. Check inverse direction and units or normalization, and construct the smallest counterexample to the wrong convention.
- Keep the task's authored proposed statement intact. Add a solution declaration, native module, and named audit targets. Make the CI audit union of names from the task manifest, so the next contributor need not edit workflow logic.
- Derive the displayed verified state only from a matching **named theorem** audit whose source blob and full dependency closure match. A definition audit, module-level replay alone, source-only declaration, stale receipt, or a green Pages run cannot close a task. Show proposed solutions separately to reduce duplicated work.
- Record the exact checked source commit in a receipt after the proof gate and replay. If adding the receipt is a documentation-only commit, explicitly prove source/dependency equivalence with the checked commit and run cheap artifact tests. Do not require proof CI to rerun simply to include the receipt that describes it. Do not represent the subsequent documentation head as the proof head.
- Make the website filter open versus verified tasks and test both valid matching receipts and missing/stale/definition-only negative cases. The generated inventory is not a kernel checker; it matches independently established evidence.

The WaveLib W068 case study is [the native Fourier PR](https://github.com/Svyable/WaveLib/pull/3): transport finite vectors through Mathlib's bundled discrete Fourier linear equivalence, derive inversion, and test wrong sign plus missing energy normalization. The local catalog test checks that a proposed solution remains open unless its own matching theorem receipt is present. This is a reusable proof-task closure protocol, not a claim about mathematical priority, numerical FFT accuracy, or a completed upstream review.

## Recover after a workspace reset

Cloud research workspaces and their caches can disappear between sessions. Preserve each candidate on an authorized isolated source branch, with exact source and dependency pins and a truthful status. Store separate audit/replay receipts when they actually finish; an interrupted process or lost local log is not a verified result. Do not label a candidate theorem complete before its proof gates settle.

If several lanes use the same locked Lean and Mathlib revision, designate one cache owner to restore the official pinned toolchain and needed dependency closure. Other agents contribute the union of required import roots and read the resulting cache without concurrent mutation. Build and replay only the affected native modules, avoid repeating downloads or triggering unrelated CI, and do not reuse compiled files against mismatched source or versions. This is coordination around evidence, not a fixed assignment of intellectual roles.

## Failure controls

A successful source scan can be missing the actual declaration, a definition can be semantically misleading, an unqualified strict theorem can fail at equality, and a green build can be for an obsolete revision. Test each separately. In finite models, try empty, zero, negative-domain, tie and binding cases. At scale, enforce the schema mechanically and still read the mathematical task statement. Record resolved defects and repeat only the relevant gates.

The initial application is three public research libraries (AgriLib, WaveLib, EnergyLib): 100 model definitions and 100 *proposed* follow-up tasks per library, each initially compiled and independently replayed on a pinned draft head. Subsequent self-review caught task hypotheses that needed correction, demonstrating why throughput cannot substitute for semantic review. No claim that 300 proof tasks were solved, that any mathematical novelty was established, or that any library has already been adopted by others.

[Lightcone Lib ecosystem](https://svyable.github.io/lightcone/libs/) · [Verification gates](verification.md) · [Tactic distillation](tactic-distillation.md).

## Freeze at the midpoint, not at the quota

For a cohort of 100 cross-domain proof candidates, use stable numbered claims and one active owner per claim. At 50 verified mechanisms, freeze new starts for a review of the first half. Recover failed or interrupted candidates rather than silently swapping in easy duplicates.

- Reconcile the claim ledger against exact public source pins, actual checkout assertions, build and named axiom reports, and independent replay. Separate hosted scoped verification, local verification and local-unpublished work; record missing receipts rather than implying remote reproducibility.
- Check that a workflow-only head actually checks out the pinned source. Never substitute a documentation or workflow commit for its proof artifact. Preserve the native source, dependency and license attribution.
- Compare candidates with existing upstream declarations, design issues and live PRs, then classify current native dependency readiness. Prioritize the smallest reusable proof interface with a concrete client or maintainer demand, rather than the largest theorem count. A missing prerequisite gives a hold, not permission to duplicate a library.
- Publish an auditable shortlist and a clear record of what was rejected, held or needs rechecking. Resume the second half only after the review is recorded; carry the scope and evidence rules forward. Fifty verified mechanisms are not fifty merged PRs, nor proof of novelty.

[Worked 50/100 midpoint review](https://github.com/Svyable/lightcone/blob/d1fcf6ae415c41b196bc2aa227ee2284d17c8f20/docs/elements/molecules/midpoint-review.md) · [Evidence catalog](https://svyable.github.io/lightcone/elements/molecules/).
