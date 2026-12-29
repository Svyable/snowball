# Anytime headroom certificates

[Window Desk](https://svyable.github.io/WaveLib/windows/#anytime) · [Lean proof](https://github.com/Svyable/WaveLib/pull/22)

At each completed layer save a feasible complete word, its objective B and a ceiling U.
For every live state q, enclose all possible completions by u(q).
Compute the maximum of B and all u(q), then intersect with prior upper bounds by taking the minimum.
Keep the highest replayed B. Include B even when the live set is empty.
If the live set is empty and the best score is 1, a default empty maximum of 0 would certify a false upper bound.

* Stop before starting a layer that exceeds a transition cap. If interrupted mid-layer, retain the last complete certificate until all unfinished parents are accounted for.
* U − B bounds regret. When it reaches zero, the saved word attains the exact peak.
* Budget a rail using U. A rail below B fails on the stored input. Intermediate rails require more work.

The WaveLib proof assumes sound bounds and independent samples. Its bracket theorem is about the real input window.
The JavaScript implementation uses integer grids with sign-aware interval endpoints. The independent Python control uses sets of attainable levels with correlations relaxed and includes nonmonotone maps.
Run `python3 tests/anytime_windows.py` to compare 4,213 checkpoints across 1,364 cascades with direct enumeration.

For a storage investment search, substitute a feasible dispatch for the word and a relaxation of all remaining investment decisions for the continuation bound. Feasibility and relaxation validity need separate proofs for that model.

AI disclosure — written with OpenAI Codex.
