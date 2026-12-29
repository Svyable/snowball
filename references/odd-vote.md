# Price a vote by its failure count

For n copies with mean failure b and joint pair failure q, the number j of failed copies has mean nb and factorial second moment n(n−1)q. Replace a search over bit strings by masses on 0 through n. Upper bound the majority indicator by a quadratic. Its expectation is known. Produce a distribution supported on equality points with the required moments and both bounds agree.

At n=19, b=1/5 and q=1/25, use (j−3)(j−4)/42. The masses on 3,4,10 are 107/175, 8/25 and 12/175. The exact worst error is 12/175. This uses average moments, with no independence assumption. Do not use this certificate for nonuniform weighted votes.

[Copy Desk](https://svyable.github.io/EnergyLib/oddvote/) · [Lean](https://github.com/Svyable/EnergyLib/blob/e7eadda5c2e82dc58b7effad2e47ad19422ca2b5/Bridges/OddVote.lean) · [Replay](https://github.com/Svyable/EnergyLib/actions/runs/52538291327)
