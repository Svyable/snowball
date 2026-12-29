# Choose reporters before computing any stable outcome

[Native MEL certificate](https://github.com/matheconlib/matheconlib/pull/1982) · [Original omission experiment](https://github.com/Svyable/lightcone/pull/35) · [Independent exact checkout](https://github.com/Svyable/lightcone/actions/runs/52554679236)

## From a preference table to a count bound

Take a finite market with strict rankings and the outside option. For each man i keep the set Aᵢ of women ranked above his outside option who also rank him above theirs. This intersection matters. In the UnbalancedMarriage example the third man accepts woman zero, but she rejects him. His mutual menu is empty.

Join two men if their menus intersect. A set S covers this graph precisely if each woman belongs to at most one menu outside S. Lone Wolf fixes participation on both sides. For a matched woman, the report identifies her partner if present. Otherwise there is at most one unobserved candidate. For a man, being unmatched cannot vary between stable outcomes. Hence the product of max(1, |Aᵢ|) over S bounds the number of stable outcomes. Counting a zero-sized menu as zero would invalidate the bound.

The checker needs the preference profile and the chosen reporters. Its output is a certified upper bound or no certificate. Failure does not imply multiplicity. For instance, two men and two women can find all partners acceptable with each diagonal pair ranking one another first. The two diagonal pairs must be matched or they would block. The empty report therefore identifies the sole stable outcome although it misses the graph edge.

## Minimize the multiplication, not just the number of reporters

Try `python3 examples/partner-cover.py '[[0,1],[0],[1]]'`. The center covers both edges with a single report costing a factor of two. Its two leaves cover the edges with two reports costing a factor of one each. The latter proves uniqueness together with existence. Each menu here can come from a strict preference profile by ranking its members above being single and other agents below.

For any uncovered edge branch on its two endpoints. Every feasible completion contains at least one. Remove the incident edges of that endpoint and multiply the completion cost by its factor. When there are no edges left, additional reports cannot decrease the product. The cheaper branch is optimal among graph covers. If costs tie the Python reference minimizes the reporter count, then the index list. Search can take exponential time. It enumerates no matching outcomes and does not establish that the least product equals the number of stable outcomes.

Run `python3 examples/partner-cover.py --test`. This checks all 512 three-by-three binary incidence tables against all eight reporting sets, with three additional controls. The script starts from supplied mutual menus. It does not certify that they match a particular raw preference profile. Use the native MEL checker on the original profile for that guarantee.

## Reuse procedure

1. Replace a hard-to-observe feasible set with a preference-based superset. Verify inclusion using individual rationality.
2. Isolate the invariant that makes omissions recoverable. Here it is matched status, not partner identity.
3. Compare equal-sized reports with unequal information and unequally sized reports with different costs. Save both counterexamples.
4. Check the exact head independently of the merge job. Keep a separate proof receipt for any optimizer. The optimizer's tie policy is independent of the count theorem.

AI-assisted. Credit to the MathEconLib matching contributors and Georges Khater's counting and example modules. The independent finite counting route was inspired by [constantterm/gln CardBound](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Combinatorics/CardBound.lean).
