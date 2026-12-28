# Verification and landing gates

Use this checklist per exact contribution, not per repository. Record repository, branch, source SHA, pinned dependency/base SHA, Lean version, declaration(s), scope, and current owner.

| Gate | Evidence | Does not prove |
|---|---|---|
| Statement | Compare full native signature with intended mathematics, assumptions and variants | New mathematical priority |
| Local compile | Exact source and imports, warning policy, exit code | Full repository CI or independent replay |
| Kernel replay | Fresh replay of named library and example modules using trusted pinned dependencies; log command and exit | That the intended model is faithful |
| Axioms | `#print axioms` for named public declarations; check repository allowlist (often `propext`, `Classical.choice`, `Quot.sound`) | That all unrelated imports or code are verified |
| Negative controls | Small dropped-premise falsifier, mutated wrong statement rejected; boundary and tie cases | General empirical applicability |
| Native tests | Repo-required build, lint, docs, API pins, import/index checks on exact head; inspect jobs, not a badge | Human review or branch merge |
| Real consumer | Compile a separate source that imports and uses the new declaration | Independent adoption if author is the same |
| Review/merge | Actual current-head human review and merge event, obey policy | That a dependent PR is already merged |

## Receipt template

```yaml
repo: owner/project
source_sha: <full_sha>
base_sha: <full_sha>
toolchain: <pinned version>
target_declaration: Namespace.theorem
statement_scope: <exact assumptions and target>
focused_build: {status: pending, evidence: null}
independent_replay: {status: pending, evidence: null}
axiom_audit: {status: pending, evidence: null}
negative_controls: []
native_ci: {status: pending, evidence: null}
client: {status: absent, independent_author: false, evidence: null}
upstream: {status: held, pr: null, reviewed_head: null}
```

Use unknown/pending explicitly. Never fabricate missing receipts or carry a check forward across a changed source. Store only authorized public evidence in public ledgers. Do not publish private inbox contents, account configuration, tokens, personal data or internal notes.

## Example of actual scope

[MEL #1620](https://github.com/matheconlib/matheconlib/pull/1620) is a reviewer-facing declaration/dependency report, not a proof verifier. It compares compiled environments and uses the axiom collector; existing kernel checks and independent replay remain separate. The [FormalChem coordination contract](https://github.com/FormalChem/FormalChem/blob/main/COORDINATION.md) imposes further project-specific checks, target markers and final maintainer authority. Read current policies anew before touching upstream.

Independent adoption has a higher bar than a successful self-authored client. In [MEL #1748](https://github.com/matheconlib/matheconlib/pull/1748), a contributor's generalization includes the earlier balanced-panel proof with author credit. Check actual commit ancestry and source rather than inferring adoption from an appreciative comment.
