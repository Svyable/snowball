# Paper-to-Lean: a page-indexed formalization ledger

A reusable workflow for long mathematical and scientific manuscripts. A page is a location, not a theorem. An atomic claim is a precise proposition or a documented non-proof statement. A Lean theorem about a stipulated model is not evidence that nature obeys that model.

## Workflow

1. **Freeze the edition.** Record author, title, license, stable original source, immutable revision, PDF SHA-256 and page count. Index physical PDF pages from 1; retain printed labels separately because front matter, appendices and numbering may differ. Never copy a whole manuscript into a ledger; summarize atomic facts in original words and link the licensed edition. A changed edition gets a new ledger.
2. **Register every page, then review.** Allocate one slot per physical page. Start all slots UNREVIEWED. Review a bounded contiguous range against the actual PDF visually; record classification, exact page/section and claim IDs (possibly none), reviewer and date. Classify title/front matter, definitions, mathematical proof, model/evidence premise, exposition, numerical/empirical result, references, blank, or mixed. OCR or extraction alone is not review. A repeated formula links to the existing claim; don't inflate results by repetition. Do not say the paper is reviewed until every page slot has a recorded review. For the 666-page example the page count and PDF digest were independently inspected and reported by the edition scout; this ledger preserves that source receipt, not its extracted text.
3. **Make atomic claims.** Isolate each theorem, lemma, definition, model premise, observation, conjecture, or summarized exposition. For the proof-bearing candidates write an exact mathematical statement, types/units, explicit premises, source location and intended variant; normalize notation against native libraries, compare prior art, and freeze the Lean signature before attempting proof. A premise/observation is not a theorem target. Log ambiguities rather than treating the most favorable reading as the author's statement. When a claim spans pages, list every source page and create one ID.
4. **Build a dependency graph.** Edges point from required claim to consumer. Keep it acyclic, list external theorem dependencies with exact repo/revision/declaration/source path, and keep assumptions in the proposition rather than creating Lean axioms. Definitions and physical premises can be prerequisites but are never counted as mathematical proof results. A proof depending on a disputed premise remains conditional. Record graph changes explicitly.
5. **Try to break each candidate.** Before expensive proof work, test a smallest dropped-premise case or boundary. Store a precise falsifier plan and its measured outcome, not an unexplained "passed". An invalid candidate is falsified or reformulated under a new ID; don't delete the history or weaken a theorem without distinguishing the variant.
6. **Write native Lean.** Search statement-level overlap and repository policies first; reuse native definitions and exact dependency pins. Use a small source module and a separate downstream client, not a parallel framework. A written file, no matter how polished, is still unverified until native warning-fatal compilation, named transitive standard-only axiom audit, and independent fresh kernel replay succeed at the exact pinned source and dependency revision. Record the full signature and immutable source, lock and job links. A failed gate remains failed; a timeout is not a mathematical falsification.
7. **Use it.** A separate compiled real client may raise evidence to CONSUMER_VERIFIED with exact source blob, actual theorem use and own gate. Self-authored use is not independent adoption. Apply [verification](verification.md), [claim-first coordination](claim-guard.md), [native cross-library bridges](native-cross-library-bridges.md), and [proof-backed releases](proof-backed-release.md). Physics derivations, numerical experiments and real-world evidence retain their own validation tracks; proving algebra cannot verify their premises.

## Two denominators, never merged

- **Page coverage:** registered / expected physical pages; reviewed / expected physical pages; pages with no theorem targets remain legitimate reviewed pages.
- **Claim evidence:** number of normalized claims by kind and proof status. Definitions, empirical observations, model premises, commentary, and conjectures not proved do not count as Lean results. A normalized paper-derived claim is not necessarily a novel theorem. A 666-page complete index can have zero reviews and zero verified theorems.

Use a ledger per exact edition. Stable page numbers and claim IDs are local to that edition. Schema fields and status rules are implemented in [paper-lean.mjs](../tools/paper-lean.mjs); the offline validator checks consistency, not whether the sources, signatures or remote receipts are actually truthful. Before promotion, a human or authorized reviewer must fetch the source and inspect every linked CI gate.

| Item | Allowed states |
|---|---|
| Page | UNREVIEWED, REVIEWED (reviewer/date/classification/summary/linked claims) |
| Mathematical claim | PROPOSED, NORMALIZED, FALSIFIED, LEAN_WRITTEN, VERIFIED, CONSUMER_VERIFIED, RETIRED |
| Nonproof claim | NOT_A_PROOF_TARGET (definition, model premise, observation, exposition, numerical assertion, conjecture without designated proof) |

## Worked candidate: Singlet Universe, §5.8

Carlos Stein Brito's CC BY 4.0 manuscript ([original PDF](https://raw.githubusercontent.com/NightCity-Labs/singlet-universe/cbfb01d241040196d820852a996f9c45018cc6cf/manuscript.pdf), [DOI](https://doi.org/10.5281/zenodo.25859615)) is pinned in [the initial 666-page ledger](../examples/singlet-universe.paper-ledger.json). It is a complete physical-page **index**, not a complete review. The §5.8 locator (physical 149–153, printed 132–136; null-contraction discussion physical 151–152, printed 134–135) is an independently identified research pointer. This starter ledger does not claim a page review.

The useful conditional mathematical seam is a null contraction: given a bilinear form g and a vector k with g(k,k)=0, adding a scalar multiple of g to a bilinear form does not change that contraction. Under the explicit hypothesis, (T+λg)(k,k)=T(k,k). A one-dimensional counterexample when g(k,k)=1 and λ=1 shows why the null hypothesis matters. This is an algebraic candidate inspired by the discussion, **not** a claim that the manuscript proves its physical field equations, or that the model correctly describes gravity. Use the paper's units, tensor conventions and native APIs only once each is separately pinned and reviewed. Keep the model premise and proposed algebraic theorem distinct.

```sh
node --test tools/paper-lean.test.mjs
node --input-type=module -e 'import fs from "node:fs"; import {validatePaperLedger} from "./tools/paper-lean.mjs"; console.log(validatePaperLedger(JSON.parse(fs.readFileSync("examples/singlet-universe.paper-ledger.json","utf8"))))'
```

No manuscript bytes or extracted text are redistributed here. The ledger links the original edition.
