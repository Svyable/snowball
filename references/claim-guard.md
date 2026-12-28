# Claim-first concurrency guard

**Claim → check → prove → checkpoint → hand off.** A book-canon contribution is one useful, reviewable theorem or minimal counterexample with a reproducible receipt, not the number of simultaneous branches.

## Run the read-only check

From the Snowball repository:

```sh
node tools/claim-guard.mjs examples/claims.example.json
node --test tools/claim-guard.test.mjs
```

The example deliberately contains a collision: four conflict findings on the two competing writers, none on its independent reviewer or downstream child. Exit 1 means a declared conflict; 2 means invalid input, not “clear.” Exit 0 only means no blocking conflict in the supplied snapshot (inspect any review flags). The checker does not contact GitHub, acquire/release a claim, run gate commands, write files, or grant permission. A fresh snapshot must be assembled from the actual live task catalog, branches, approved scopes, exact heads and active participants before relying on the result. Never publish private claim inventories or credentials.

## Snapshot shape and decisions

Use [the synthetic example](../examples/claims.example.json) as a template. Every row has:

- a unique claim ID, owner alias, role (`writer` or read-only `reviewer`) and status (`active`, `checkpointed`, `released` or `completed`);
- an exact endpoint `{repo,kind,target,scope}`, e.g. a task ID or fully qualified Lean declaration and a narrow stated target variant; GitHub owner/repository names compare case-insensitively; branch refs, paths, kinds, target names and scope stay exact. An alias is an **explicit** evidence-bearing mapping of one full endpoint object to another, not a guessed equivalence of titles. Do not declare aliases until actual statements and scope match;
- actual branch repository, full `refs/heads/...` ref, observed base/head 40-character Git SHA, touched repo-relative paths (literal file or subtree ending `/**`), and gate key, head, status. Reviewers declare no writes. A gate key identifies the check and target, not a worker's nickname: two executions of the same required check on the same pinned head share a key; a genuinely separate required replay/statement review has its own key;
- cache mode (`none`, `read`, `mutate`); for read/mutate specify the exact toolchain pin and Mathlib SHA. Use a single mutator per exact toolchain; other workers consume pinned artifacts read-only in isolated build roots. Confirm the real dependency closure independently;
- optional explicit parent or handoff. A stacked derivative claim has distinct endpoint/scope and a same-repository base exactly equal to the recorded parent head. A cross-repository native client uses `parent: {claimId, head, relation: 'import', dependency: {repo, revision}}`, where the dependency repository and full revision match the recorded parent head; this records a declared import pin, not a successful build or same-repo base. A handoff names the inactive (checkpointed/released/completed) predecessor, same canonical endpoint, and its exact checkpoint head as the new base. Record parent and handoff as separate edges; cycles or a combined edge on one record are malformed. Neither relation transfers authorization.

The guard flags duplicate active writers on a canonical endpoint, multiple writers of the same branch, duplicate running gate at an exact head and multiple cache mutators for a toolchain. It separately requests review of overlapping declared paths on parallel branches in the same repository, including different base pins. The flag reports both exact bases and whether they match; overlap is not proof of semantic duplication. A declared exact parent/child edge is excluded. It cannot discover undeclared work, missing targets, semantic equivalences, or a concurrent update after the snapshot. It also cannot prove your scope declaration is honest or a named check actually ran.

## Operating protocol

1. **Observe.** Check native source, issue claims, existing PRs, exact heads and recent work; search actual statement/consumer, not just names. Use the project's existing task discussion and claim convention rather than opening a reservation PR. Publish only appropriate public scope; keep private coordination in its authorized workspace.
2. **Claim one seam.** Agree a single proof writer, explicit canonical endpoint, narrow paths, stable base and acceptance gates. If two claims overlap, stop the later proof path and compare actual receipts. Let the prior owner retain ownership unless an explicit handoff or split is agreed. An independent reviewer or a dependent theorem on a pinned parent is not another competing writer.
3. **Use exact leases.** Record the observed branch SHA and use an atomic compare-and-swap update (expected SHA), preferably a normal fast-forward. A rejected lease means re-read and reconcile; do not overwrite, force/rebase, or alter approved heads without authorization. A claim marker is cooperative intent, not access control, a lock service, or authority to publish.
4. **Verify once, independently where it matters.** Reuse existing exact-head receipts for the same check; run a separate independent kernel replay when needed. One cache owner per exact toolchain; other workers use pinned read-only packages and separate outputs. Gate failures remain failures; a green definition build, tests or an advisory scoreboard is not theorem correctness.
5. **Stop and checkpoint.** If a workspace resets, a dependency changes, or another writer appears, preserve the exact authorized source and state the last completed gates and missing gate before releasing or handing off. No inferred replay, no stale green badge. Only release after completion, abandonment or explicit accountable handoff. Keep acceptance, proof verification, permission, independent review and merge distinct. Follow the [exact-head verification gate](verification.md).

## What informed this tactic

- [FormalChem's coordination contract, immutable revision 1a355a93, §§1.1–1.3 and 2.1–2.2](https://github.com/FormalChem/FormalChem/blob/1a355a93e469f271d230b3289f8fc8bc3443cdbe/COORDINATION.md): explicit observed-commit leases, kernel/repository gates, machine-readable target markers, issue claims and manual resolution before concurrent work. Snowball borrows these **concepts**, with its own small read-only JSON audit; no FormalChem implementation code or mandatory external policy is copied. Follow each repository's own actual rules.
- In the Economic Molecules program a duplicate ID82 attempt was canceled after the existing verified [nested-panel result](https://github.com/Svyable/matheconlib/tree/ef1c9189eb5821d080612d10c95524677958244e) was confirmed. This is a coordination observation, not a second proof or claim of novelty.
- [WaveLib #4](https://github.com/Svyable/WaveLib/pull/4) already covers the exact FIR peak bound (reuse it rather than start a competing rotation); [#8](https://github.com/Svyable/WaveLib/pull/8) is a separate cascaded FIR/echo/signed-gain/noise mechanism. Shared subject matter does not make them duplicate endpoints.
- Three observed workspace resets made exact source checkpoints and one shared cache owner especially useful. No causal explanation of those resets or general infrastructure guarantee is claimed.

Synthetic tests distinguish four concrete collisions, explicit disjoint downstream work, read-only review, valid checkpoint handoff, path overlap warnings and malformed input. This is an advisory snapshot checker, not a verified scheduler or security mechanism.
