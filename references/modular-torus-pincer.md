# Modular-torus pincer

**Use when:** a sparse exponential Diophantine equation has unbounded exponents but each local test depends periodically on the exponent vector. Separate the reduction of infinitely many exponents from the exclusion of each fixed exponent. Neither part certifies the other.

## Method

1. **Normalize.** Use valuations to remove a common base power. For base 12, after removing the smallest exponent d, the valuation combination v₂−2v₃ is independent of d. If two or more of the four terms have the least exponent, the normalized right side has valuation imbalance 2, 1, or −2. None is divisible by k≥3. Otherwise the normalized side is coprime to 12 and k divides d. A solution therefore gives yᵏ=12ᵃ+12ᵇ+12ᶜ+1 with a≥b≥c≥1. This is Victor Logvinovich's reduction, not a new Svyable result.
2. **Reduce k, not the root.** Every k≥3 is divisible by 3, 4, 5 or a prime ≥7; a putative kth power is a power of each divisor. In base 12 the 5-divisible case is excluded modulo 11 (all nonzero fifth powers are ±1). For base 10, divisibility by 3 is excluded modulo 9, and the 5-adic reduction has different degenerate branches.
3. **Build sound local predicates.** For a prime p coprime to B with k dividing p−1, let e=(p−1)/k. Every kth power residue v passes v=0 or vᵉ=1. Excluding zero is unsound. A genuine exponent vector must pass every selected modulus. If Bᴹ≡1 mod p for each p, replace each exponent by its residue modulo M. The common torus is complete; a zero-survivor certificate refutes the unbounded equation for that fixed k. Irredundant means each deletion admits a survivor; it does not establish globally minimum number of primes.
4. **Lift progressively.** Maintain survivors at modulus Mᵢ; set Mᵢ₊₁=lcm(Mᵢ, ordₚ(B)). Lift each surviving triple along all coordinate shifts by multiples of Mᵢ, then intersect the new local predicate and canonicalize by permutation when the original equation is symmetric. The invariant is that a solution's reduced tuple, up to permutation, survives every stage; dropping a lift or silently choosing a canonical representative without checking its orbit can falsify completeness.
5. **Close the infinite tail separately.** The Archimedean inequality constrains the relative gap (a−b)/a and the simultaneous m-adic inequality constrains b/a. If rigorous bounds A(q)+B(q)<1 apply to the same branch, no root can satisfy both. The finite registry begins only after a verified tail threshold and explicit exception decomposition have been justified.

## Analytic boundary

The two inputs used in the source are [Laurent 2008, Corollary 2](https://doi.org/10.4064/aa133-4-3) (positive rational, multiplicatively independent bases, D=1, m=10 and C₂=25.2) and [Bugeaud 2002, Theorem 2](https://doi.org/10.1023/A:1015825809661) (simultaneous composite m-adic estimate, μ=4, constants 66.8 without independence and 53.6 with independence). These are published mathematical theorems, **not** Lean declarations proved by this experiment.

For base 12, a prime q≥7 forces y≡1 modulo 12ᶜ and y≥12ᶜ+1. Set L=ln 12 and D=q ln13−ln4. The source bounds the relative gap by

```text
A(q) = ln(3)/D + 25.2 L (1+ln(4)/D) max(ln(2q/L)+0.38,10)^2/q
```

The numerical work can be simplified: for a positive expression H(q)=ln(Cq)+d, H(q)²/q decreases when H(q)>2. The same is true for ln(C(q+1))+d in this regime. The max of two decreasing branches is decreasing, so there is no need to verify approximate switch points.

Also, from B^(qc)<y^q<4B^a and B>4, integer a≥qc follows; the strict a>qc printed in both preprints does not follow from these two inequalities alone. The weak bound c/a≤1/q is sufficient. For c≥2, use ln(B^c+1)/(c ln B)≤1+1/(2B² ln B). Together with the max argument this bounds all such c uniformly. For c=1 base 12 has g=1 automatically; decimal c=1 requires g=2 and the independence case, or the separately bounded y=11^t branch.

Our independent script encloses logarithms by rational sums of the atanh series with an explicit remainder, verifies the numerical pincer at the first cutoff, and records a stronger numerical check at q=7367. The resulting upper expressions, rounded for display, sum to 0.999614744616 at base-12 q=7369, 0.999886140866 at q=7367, and 0.999707855979 at base-10 q=7727. Comparisons are exact rational, not floating-point. This is a numerical and written implication audit, not a new proof of Laurent or Bugeaud or a kernel-checked global theorem.

## Evidence from the two source packages

[Victor Logvinovich, source revision fa0c3bd05ecaa8fa5ac547928c03e1e67c5d89d1](https://github.com/Dr-Logvinovich/solved-number-theory-problems/tree/fa0c3bd05ecaa8fa5ac547928c03e1e67c5d89d1) (MIT). Mathematical claims and original modular cover data are his; the independent checks and this tactic synthesis are Svyable's AI-assisted work. Previous qualitative tail result: [Bennett–Bugeaud–Mignotte 2013](https://www.numdam.org/item/ASNSP_2013_5_12_4_941_0/).

| Independent check | Base 10 | Base 12 |
| --- | ---: | ---: |
| Registry coverage and exact CSV digest | 973/973 prime exponents | 934/934 prime exponents |
| Trial-prime, exact orders and LCM metadata | 4,945 distinct moduli | 4,749 distinct moduli |
| All small and single-prime covers (ordered triples) | 8 full covers | 5 full covers |
| Bounded registry scan, M≤64 | 5 rows, 90,851 canonical triples | 6 rows, 30,482 canonical triples |

All listed finite covers had zero survivors. The base-12 fourth-power drop-one counts were 12 each; cubes gave 48,102,69,36,12. This checks 189,524 ordered triples across the 13 explicit covers, separately from the bounded-row scan. Some single-prime rows appear in both checks; do not add them as distinct theorem counts. We did **not** re-run the authors' complete multi-hour C11 registry auditor. Their full degree range remains an attributed written/computational claim rather than our independently replayed theorem.

Reproduce [the exact independent screen](../experiments/modular-torus-pincer/check.py) with the pinned two CSVs. [Observed output](../experiments/modular-torus-pincer/receipt.txt). The script uses only the Python standard library and no donor code. A wrong hash or omitted witness-prime control must fail; zero remains a live residue. Both ordinary and optimized Python passed with identical output. A one-byte modification of the base-12 CSV was rejected before any proof check.

From the repository root, obtain the pinned data files and run the checker:

```sh
root=https://raw.githubusercontent.com/Dr-Logvinovich/solved-number-theory-problems/fa0c3bd05ecaa8fa5ac547928c03e1e67c5d89d1
curl -fL "$root/03_all_powers_digit_sum_4/witnesses_19_7723_FINAL_973.csv" -o base10.csv
curl -fL "$root/04_duodecimal_all_powers_digit_sum_4/witnesses_B12_7_7351.csv" -o base12.csv
python3 experiments/modular-torus-pincer/check.py base10.csv base12.csv
python3 -O experiments/modular-torus-pincer/check.py base10.csv base12.csv
```

To enlarge the independent bounded-row experiment, pass `--max-registry-period N`; runtime grows cubically in N before progressive lifting is introduced.

## 1729 as the sharp boundary

A ring with 12 positive sites ends every 12 integers; 144 such rings end at 1728=12³, and the next is 1729=12³+1. In any base B≥3 and m≥1,

```text
(B^m+1)^2 = B^(2m) + 2 B^m + 1.
```

This has digit sum four, with no carrying. At B=12,m=3 it is 1002001 in base 12. Geometry explains a square family, not the impossibility of higher powers. A disjoint 12-spoke classification can label even numbers first (including prime 2), then odd primes, then non-prime odds, or keep all primes and label only non-prime evens.

## Transfer gate

The next native proof is the generic modular-cover implication and its finite clients, followed by a progressive-lifting soundness API. A new number-theory target must exhibit actual periodic local tests and a proven finite/analytic separation; a sparse finite search alone cannot exclude unbounded exponents. Do not promote an Atlas headline, Palomar entry, rank or upstream claim until the exact target and kernel receipts justify it.
