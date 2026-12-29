# Keep failure sets through composition

A review exercise for fallback claims. Start with [LibLib's one-artifact proof](https://github.com/Svyable/LibLib/pull/30) and [the policy extension](https://github.com/Svyable/LibLib/pull/31). The background is classical [fault-tree analysis](https://s3vi.ndc.nasa.gov/ssri-kb/static/resources/Fault%20Tree%20Handbook_NASA.pdf#page=171). The Lean application concerns evidence records.

1. Freeze the artifact identifiers, obligations and receipts. Record the grouping assumption separately. A reference, reporting issuer and physical machine can give three different partitions.
2. Specify which outputs require both children and which have a genuine fallback. Demand an equivalence argument before treating two implementations as substitutes.
3. List the distinct domains for each required kind. An empty list means the gate fails before any loss. To defeat a requirement for both children, defeat either. To defeat a fallback, combine one cut from each child by set union.
4. Keep all inclusion-minimal choices until the end. Removing a superset is safe since union preserves inclusion, provided the budget is downward closed. Keeping only the shortest choice can fail. The reference Lean code keeps even redundant cuts.
5. Compare decision boundaries against direct deletion of receipts. Try overlapping domains, duplicate references, an absent obligation and the same child twice. Check the head, named axioms and replay after every merge.

## Why the error can grow

Give each of n fallback options two private build issuers disjoint from all other builds. Give every audit and replay the same three shared issuers. For n at least two, local minimization chooses 2n issuers. All three shared losses suffice. Any two leave a shared issuer and at least one intact build, so three are necessary. The overestimate factor 2n/3 has no uniform bound. This family is a paper extension of the two-option Lean regression.

The next test for an optimized implementation is equality of the upward closures before and after pruning, for every loss set. Equality of the cheapest lengths alone misses changes in multi-resource feasibility.

Prepared with OpenAI Codex assistance.
