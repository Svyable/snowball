# Contribution Density and merge evidence

This is the operational companion to the [Question-First Attack](question-first-attack.md). An agent can keep collecting and verifying actual outcomes without turning public review into a high-volume posting system.

## Lightweight receipt on each main merge

Run the small dependency-free [impact receipt collector](../tools/impact-receipts.mjs) in the existing public Pages job, after the authored site is built, against the exact checkout of main. Give it only read access to the public repository and pull requests. Use fetch-depth 0 so each merged PR's merge commit can be checked as an ancestor of the snapshot. Write `impact/merges.json` **inside the temporary site artifact**, never into a generated source commit. No additional workflow is required. Scope the live API step to main pushes or an explicit main deployment; use mock data for tests on PRs. On unavailable/rate-limited acquisition, publish an explicit unavailable/partial status, not an invented zero.

The output lists distinct actual PR merges on this checkout with public author login, merge date, exact PR head, merge commit and URL. It omits comments, bodies, email, credentials and private data. A merged PR is an event, not an independent mathematical discovery or a verified theorem. Attach proof/review/reuse receipts separately. Do not auto-award novelty, significance, correctness, reviewer authority or a star rating from a merge event.

## The density question

A useful contribution is one that opens further useful contributions. Record distinct downstream clients and substantive independent reviews/repairs per canonical contribution. For a finite portfolio with positive number of distinct verified original artifacts, a transparent descriptive statistic is number of independent client uses / number of distinct verified original artifacts. Keep the numerator, denominator, window and evidence visible; report undefined for an empty denominator, not infinity. External use, self-use, accepted merge, attempted invitation, and review count are different evidence. Do not claim a mathematical law, causal effect or estimated societal value.

Scale toward one hundred distinct question-to-verified-answer loops when the owner wants it. At fifty, stop new assignments, finish/checkpoint gates, audit exact statement/evidence, duplicate or overlapping work, review burden, real independent reuse and corrections. Improve the loop before expanding; an invitation without a verified answer is zero new loop completions. Preserve projects' rules and human author-check obligations. No quota-based messages, automatic labels implying verification, or authorization to contact people.

## Reproduce

```sh
node --test tools/impact-receipts.test.mjs
# on the main checkout and in an authorized CI job
node tools/impact-receipts.mjs "$RUNNER_TEMP/site/impact/merges.json"
```

This is a gameboard data feed, not a Lean proof or a ranking system. The project's actual weighted contribution rubric and role confirmations remain separate.
