# Contributing to Snowball

Snowball collects methods people can reuse across open-source research projects. Send changes to the method here. Send a theorem, calculator bug or test to the project that owns it, following that project's contribution guide.

## A first contribution without Lean

Pick a worked example such as [minimum common reserve](references/common-reserve.md). Try a single row with demand 100 kW and available power 110 kW. A loss of 10 kW requires zero reserve. Raising the loss to 11 kW requires 1 kW. Check this by subtracting the loss from available power, then try a second row. If the instructions leave room for two answers, propose a sentence or a small test that distinguishes them. A documentation fix can include just the old reading and the corrected example.

## Check for overlap

1. Search the destination repository's issues, pull requests (including drafts and closed work) and active branches. Search by the mathematical statement or user decision as well as the task ID. Two calculators with different names can answer the same question.
2. Compare the assumptions, output and example against the closest match. If someone is already working on it, offer a test, reproduction or missing case in the existing discussion. Credit their work and link the original thread. Leave the implementation with its author unless they invite a handoff.
3. For a distinct extension, explain which input the existing result cannot handle. Recheck before opening a PR. For changes to Snowball, start with [issues](https://github.com/Svyable/snowball/issues), [PRs](https://github.com/Svyable/snowball/pulls?q=is%3Apr) and [branches](https://github.com/Svyable/snowball/branches).

## Make review easy

Include the relevant parts of this short note in your PR or reproduction.

- **Existing work** — link the closest contribution and credit its authors.
- **Difference** — give one concrete input, the expected outcome and what changed.
- **How to check** — name the revision, command or manual steps, observed result and anything untested. Disclose AI assistance where used.
- **Review request** — identify the one decision or assumption that most needs another reader.

For Lean changes, use the [verification checklist](references/verification.md). For a review, say which revision and cases you checked. Separate blocking defects from optional extensions. A working downstream example can be useful even when it stays outside the PR.

For example, this [panel-data review](https://github.com/matheconlib/matheconlib/pull/1748#pullrequestreview-6530265461) tested an existing interface on groups of unequal size. The [author's response](https://github.com/matheconlib/matheconlib/pull/1748#issuecomment-8151377831) explains why the additional identity can wait for its first use.

Prepared with OpenAI Codex assistance.
