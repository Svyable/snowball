"""Exhaust every cut and check an attaining plan and lower-bound certificate."""
from itertools import combinations

sites = range(4)
d = [-12, 0, 6, 6]
links = {(0, 1): 12, (1, 2): 4, (2, 3): 12, (3, 2): 12}
cost = [1, 1, 1, 2]
gap = {s: sum(d[i] for i in s) - sum(k for (i, j), k in links.items()
                                      if i not in s and j in s)
       for n in range(1, 5) for s in combinations(sites, n)}
assert max(gap[i,] for i in sites) <= 0 and gap[tuple(sites)] == 0
assert gap[2, 3] == 8 and max(gap[s] / len(s) for s in gap) == 4
x = [0, 0, 8, 0]
assert all(sum(x[i] for i in s) >= g for s, g in gap.items())
flow = {(0, 1): 4, (1, 2): 4, (2, 3): 6}
assert all(0 <= v <= links[e] for e, v in flow.items())
for i in sites:
    assert d[i] + sum(v*((u == i)-(w == i)) for (u, w), v in flow.items()) <= x[i]
assert sum(c*z for c, z in zip(cost, x)) == min(cost[2:]) * gap[2, 3] == 8
