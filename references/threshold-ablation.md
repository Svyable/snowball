# Measure what the threshold argument actually saves

[Proof branch at the tested revision](https://github.com/Svyable/erdos-460/tree/15ceca812e57b3190fe6df79ad8620c9e8ead63a/research/threshold-owners) · [Reproduction](../examples/threshold-ablation.py)

When two distinct target definitions share a lower-bound argument, report the reduction separately on each. A pooled improvement hid a zero gain in the rough-only arm of Erdős 460.

## Design

Run `python3 examples/threshold-ablation.py` without optimization. Independently enumerate the anchored greedy history and coprimality with every earlier offset, including zero. At each n from 2 to 150 take cuts with widths 2, 4, 7, 12 and 19 and keep the final partial interval. Test the switches n, floor(n/2) and zero. Price an offset d at floor(10000/d), even if two primes threaten it. These integer totals are diagnostic sums across many runs. No pooled total is a bound on an individual endpoint.

Freeze the comparison set at each left cut. Test selected offsets through the cut for a greedy target and all offsets through the cut for a rough target. In each arm, retain all passing targets. For each target and prime, charge once if a possible earlier owner exists in the band. For greedy targets that earlier owner must also clear the frozen prefix. Compare six totals.

| Arm, 745 systems each | Separate bands | One clock | Later same prime | Later any factor | Union | Actual loss |
|---|---:|---:|---:|---:|---:|---:|
| Greedy | 2857572 | 2856893 | 2811183 | 2803933 | 2309729 | 2278465 |
| Mixed | 2883443 | 2882764 | 2865761 | 2862261 | 2338100 | 2315988 |
| Rough | 3143479 | 3143479 | 3143479 | 3143479 | 2548367 | 2548367 |

* **Separate bands** adds all local prime prices. **One clock** replaces each prime's sum by the maximum of its local prices.
* **Later same prime** excludes earlier use when any later open target carries that prime. In particular only its last target band can retain that price.
* **Later any factor** excludes an earlier greedy owner if it conflicts with a later open target via any factor. The remaining union counts each threatened target once across labels.
* **Actual loss** checks the final answer directly. Comparing adjacent columns gave respectively 4, 57, 9, 615 and 54 strict changes across all 2235 systems. These are overlapping sets of systems. Comparing separate bands directly with later any factor gives 58 improvements.

## Decision

Keep the cross-factor exclusion for greedy and mixed work. At n=73, a later open target with translate 49 rules out a proposed owner with translate 70, preventing it from charging 65 through 5. The later conflict uses 7.

Stop treating the full-prefix version as an improvement to the rough sieve. Every later rough target has already been tested against all earlier offsets through its cut. A shared prime with an earlier band is impossible. Further, after including the whole earlier comparison set, membership in the union of the remaining conflict sets is precisely failure of roughness. A cheaper upper bound on those sets can still help. Computing the exact union just restates the test.

The replacement in Wheel.lean uses only exclusion of factors 2 and 3 and of primes p with 7p ≤ d. It prices a fixed label across a union of bands by spacing its translated cofactors modulo six. Test the upper endpoint explicitly. With n=40 and p=5, the offsets 5 and 15 attain the price, and admitting 35 would break it. A subsequent analysis should test whether this price is small enough compared to presieved mass before attempting an asymptotic transfer.

## A second review changed the conclusion about order

Do not infer impossibility of all witness assignments from a collision caused by one particular choice. At 43, using 5 for both the rough loss at 8 and the greedy loss at 38 fails to give one band per label. However 43−8 = 35 also shares 7 with 43−1 = 42. The actual owner of 7 is at 1. Charging 7 first and 5 later repairs the example.

[The mixed proof](https://github.com/Svyable/erdos-460/blob/e5401aee779de76ae179358f172bccf5b6cd9151/research/threshold-owners/Mixed.lean) proves this repair in general. Decide whether the target was selected before choosing a prime. If rejected, take a prime of the rejection. If selected but a rough query fails, the target is itself the actual owner of a small prime divisor. This also relaxes the prefix test to selected marks only. The earlier table compares the original frozen tests and must not be used as a measurement of the new bound. The new independent control enumerates all choices of target criterion on 74,414 small systems.

## A third test for additive loss estimates

[Fixed-wheel obstruction](https://github.com/Svyable/erdos-460/blob/01a94c2fc65e79141a31862a14f01b4bd0b34054/research/threshold-owners/Obstruction.md) · [Lean proof](https://github.com/Svyable/erdos-460/blob/01a94c2fc65e79141a31862a14f01b4bd0b34054/research/threshold-owners/Blind.lean)

When a lower bound subtracts predicted losses from a presieved supply, run two distinct controls.

1. Collapse multiple threats to one per offset.
2. Intersect the threats with the actual surviving supply before summation.

The first operation still permits an arbitrarily large false charge. Choose a prime just beyond all tested wheels and collect heavy prime offsets in one residue class. They pass every wheel but fail the later presieve through that one common prime. A shifted factorial then makes the true mass large without undoing those earlier false charges. Stop at the first crossing to keep the true mass below the accumulated error. This test defeats every bounded wheel in the family simultaneously.

The second operation addresses this example. Computing the exact intersection can still cost the original problem. For any proposed shortcut, ask for a bound on false charges that is uniform in the actual endpoint and retains the order of quantifiers.

[Large-sieve scale test](https://github.com/Svyable/erdos-460/blob/01a94c2fc65e79141a31862a14f01b4bd0b34054/research/threshold-owners/Ceiling.lean) checks the size of an analytic upper bound before importing its proof chain. At the generic H² separation scale even two modulus rows allow the entire squared mass. Save the arithmetic phases or establish better separation before using a norm bound.
