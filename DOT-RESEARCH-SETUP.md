# Research with a ChatGPT Dot

**A repeatable workflow, not a custom AI model.** A personal research agent can source-check, coordinate, and maintain a research portfolio between conversations. Lean, external source evidence, and human reviewers decide what actually counts as a result. The aim is to automate effort and attention, not judgment.

This is an example of what can be done with an eligible ChatGPT Dot plus ordinary public repositories, Lean and GitHub CI. No custom orchestration server is required for this playbook. Actual app connections, event subscriptions, time limits and compute availability vary by account, client and workspace. See OpenAI's [Meet dots](https://learn.chatgpt.com/docs/dots), [Computers and apps](https://learn.chatgpt.com/docs/dots/computers-and-apps), and [agentic tools](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt). The workflows here are examples you can request in your own private Dot chat, not a shared account or inherited permissions.

## Start in ten minutes

1. Open your own Dot conversation on a supported client. Share only the public repositories and problem list you want it to use, plus [Snowball](https://github.com/Svyable/snowball) and [Lightcone](https://github.com/Svyable/lightcone). Ask it to read their public guides and verify permissions rather than assuming access.
2. Start read-only: ask the Dot to inventory open targets, exact heads, upstream design requests and live dependencies, with source links. Have it show the first result before scheduling.
3. If you want background research, ask the Dot to create a bounded scheduled check available to your account. Review the saved cadence and scope; if event delivery is unavailable, use periodic read-only polling. For coding/Lean builds, give it an authorized cloud checkout/runner or an appropriately connected computer. Do not paste a token or personal inbox export into a prompt.
4. Keep the human gate: authorize isolated local/fork work separately from contact, publication, review and merge. Require actual native verification receipts; inspect and sign off as required by each upstream project's policies. If a service refuses access, stop or use its supported handoff.
5. At the end of a week, compare useful discoveries, confirmed regressions or landed dependencies with cost and noise. Refine or stop any watch that isn't useful. Don't scale merely because it sends many reports.

## Copyable prompts

Replace the brackets with your own scope and desired cadence. These are new prompts, not anyone's private automation settings. Start each as a one-off run, inspect the result, and only then request recurrence.

### 1. Frontier source scout

> Read Snowball's tactic-distillation guide. Research [public sources and named problem IDs]. Look for materially new primary papers, public Lean proof releases, corrections, or precise structural bridges. Compare actual changed statements, hypotheses and source versions. Classify as rumor, candidate, written proof, finite check, conditional theorem, native verified proof or independent adoption. If there is a concrete useful mechanism, distill one portable tactic card, with source credit, minimal dropped-premise falsifier, a specific native consumer and an exact verification gate. Do not invent novelty, probability of merge or proof status. Run once now; if the result is useful, repeat [cadence] and report only meaningful new evidence. No external posts or repository changes.

### 2. Wild-source scout

> Search by the mathematical shape of [current obstruction], not only by its problem name. Deliberately search one different legitimate mathematical domain for an analogous invariant, duality, symmetry, packing or transport operation. Check actual statements and licenses. Extract the reusable step and test its boundary. Identify one concrete source-to-target adapter that may change our next attack. Distinguish analogy from an actual proved transfer. Reject noise and duplicate routes; return nothing new when appropriate. Run once; optionally monitor [cadence]. Read-only until I authorize an isolated implementation.

### 3. Upstream landing and mention scout

> For [repositories], watch my authorized PR/issue/mention/reviewer queue. Fetch exact live head and substantive review requests, associated CI jobs and actual dependencies. Reconcile event notifications with a bounded read-only notification/mention check, if my connected GitHub access provides it. Deduplicate by repository, PR/issue, current head, event or job. Do not clear notifications, alter subscriptions or post anything. Warn me privately only when a new actionable blocker, external request, actual merge or verified independent adoption occurs. Suggest the smallest fix or next useful response. Human review remains the gate. Run once, then schedule [cadence] only if supported.

### 4. Scoped proof worker

> Using the current native API at [source SHA], solve [exact target] on a separate authorized branch. Read contribution rules and check for conflicts first. Try the smallest falsifier, isolate the missing lemma, and build a real client. Record Lean version, exact head, theorem statement, independent kernel replay, named standard-axiom audit and native CI links. Preserve protected statements, reviews and other agents' branches. If stuck, provide the strongest actually verified partial result and exact remaining hypothesis. Do not submit or contact others without permission.

## Test the workflow without prior history

Give a fresh Dot [Lightcone's worked cold-start example](https://github.com/Svyable/lightcone/blob/main/DOT-SCOUT-EXAMPLE.md) and the four prompts above. Ask it to reproduce the source and scope checks; rerun with exactly the same public inputs and expect no duplicate alert. A separate fresh account or shared scheduled link does not inherit your history, credentials, files or permissions; set up the scope anew. Never claim the entire mathematical research goal is closed from one finite adapter.

## Improve the workflow by measuring it

For each pilot, record denominators and evidence, not volume:

- useful leads per checked source; lead time over an ordinary manually checked source;
- number of counterexamples that kill a route before expensive proof search;
- exact-head replay pass rate and first-pass review blockers resolved;
- confirmed independent downstream imports and verified upstream merges;
- duplicate/noise rate, false proof claims, time/model/compute budget, and human review minutes (measured, not guessed).

Compare one change at a time at matched budget, including a simple baseline; keep regressions and negative results. Disable a source or cadence if it creates repeated noise. A discovery pipeline that creates more speculative work than review capacity is not an improvement.

**First measured example:** Snowball's opt-in graph retrieval, [PR #1](https://github.com/Svyable/snowball/pull/1), compiled eight FinDist modules at the pinned MEL source and compared six predeclared goals. Both lexical and graph top-12 retrieval recovered 5/13 direct local theorem dependencies. Six unit tests passed, but there was no improvement on this small sample and proof-solving success was not evaluated. [CI receipt](https://github.com/Svyable/snowball/actions/runs/52317877544). Keep it experimental and expand the held-out sample rather than tuning on the result.

The public evidence graph is Lightcone; Snowball is the portable operating procedure. No proof claim, external adoption, or automatic approval flows from a prompt alone.
