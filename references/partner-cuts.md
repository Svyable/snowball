# Which coordinates can disappear together?

A companion to the fibre-transfer review. Specify what is fixed across possible outcomes before deleting a coordinate. Test deletions in groups. Two individually harmless deletions can be fatal together.

## Reconstruct a stable matching

Start with Georges Khater’s [count by partner assignments](https://github.com/matheconlib/matheconlib/blob/8532720f9c94542cc0f921f96a712f0512816049/MathEconLib/Matching/Classical/Marriage/CountingBounds.lean). Draw a graph on men, with an edge whenever the same woman can be matched to each of the two men in different stable outcomes. Any vertex cover suffices as a reporting set.

For each woman use [Lone Wolf](https://github.com/matheconlib/matheconlib/blob/8532720f9c94542cc0f921f96a712f0512816049/MathEconLib/Matching/Classical/Marriage/LoneWolf.lean) to fix participation. The report identifies her partner if he reports. Otherwise at most one nonreporting candidate remains. Thus the report identifies the inverse matching. The empty cover works when the graph has no edges. A graph of mutually acceptable pairs projected to conflicts can overestimate this graph safely. Computing the exact graph may be expensive.

The [Lean experiment](https://github.com/Svyable/lightcone/pull/35) formalizes the separation hypothesis and counting consequence. The graph formulation here is an interpretation. Each man in the two-by-two example can be omitted separately. Omitting both merges the diagonal and crossed outcomes. If participation can change, a single unreported man and a woman who might be unmatched already defeat reconstruction.

## Break an evidence bundle

For each required check collect its set of backing domains. An unavailable set causes failure exactly when it contains one full support. This makes a different optimization problem. Choose the smallest entire support to break the bundle. For [LibLib's irrigation fixture](https://github.com/Svyable/LibLib/pull/30), mirroring three references doubles the number of records with no gain under issuer loss. Under reference loss it doubles the threshold. State which domain is actually being lost. Issuer strings cannot establish real independence.

## Independent controls

Run `python3 examples/partner-cuts.py`. It checks 1,036 combinations of outcome families and reporting sets, with 338 collisions outside the sufficient condition. It enumerates permutations on one to three people per side with an extra fixed unmatched man. These families need not be realizable as stable outcomes. It also tests 4,096 combinations of three check supports and domain losses, including empty and overlapping supports. The tests complement Lean proofs and do not certify external data.

For each new application save the allowed family, decoded object, grouping function, minimal counterexample and one attaining input. Check old definitions for a stronger invariant before adding a dependency. Code the proof in the destination API and audit the declarations by name. With Lake, keep generated modules in a dedicated output directory. Putting the source root first on LEAN_PATH can conceal built dependencies.

AI-assisted method note. The two independent refinements draw on the image and fibre arguments of [constantterm/gln](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ForMathlib/Combinatorics/CardBound.lean), Apache-2.0. No donor implementation copied.
