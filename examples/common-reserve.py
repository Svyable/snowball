"""Finite controls for references/common-reserve.md. The Lean proof lives in EnergyLib."""
from itertools import product


def need(demand, available, loss):
    return max(0, demand + loss - available)


def split(demand, available, loss):
    return max(0, demand - available) + max(0, loss - max(0, available - demand))


assert need(110, 100, -5) == 5 != split(110, 100, -5) == 10
rows = list(product(range(5), repeat=3))
for x, y in product(rows, repeat=2):
    peak = max(need(*x), need(*y))
    assert need(*x) == split(*x)
    direct = next(r for r in range(9) if all(d <= a - c + r for d, a, c in (x, y)))
    assert peak == direct
    for eps in range(4):
        assert max(need(x[0], x[1], x[2] + eps), need(*y)) <= peak + eps
print("Checked", len(rows)**2, "pairs and negative-loss control")
