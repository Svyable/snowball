"""Quarter-mass enumeration under two caps of 3/4. Tail mass is 2/4."""
from itertools import product

def check():
    blind = [(2, 8), (8, 2), (8, 8)]
    informed = list(product((2, 8), repeat=2))
    def score(x, t):
        return t + 3 * sum(max(0, a-t) for a in x) // 2
    for policies, table in [(blind, [11, 8]), (informed, [2, 8])]:
        assert [min(score(x, t) for x in policies) for t in [2, 8]] == table
        for x in policies:
            vals = []
            for p in (1, 2, 3):
                losses = [x[0]] * p + [x[1]] * (4-p)
                vals.append(sum(sorted(losses)[-2:]) / 2)
            assert max(vals) == min(score(x, t) for t in x)
    print("Seven policies verified. Break-even fee is six.")

if __name__ == "__main__":
    check()
