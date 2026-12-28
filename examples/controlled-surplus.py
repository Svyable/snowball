"""Enumerate one-tonne releases and all half-tonne final sales."""
from fractions import Fraction as F
for capacity in range(5, 11):
    plans = []
    for first in range(11):
        carry = 10 - first
        available = F(carry, 2) - 3
        if carry > capacity or available < 0:
            continue
        for half in range(int(2 * available) + 1):
            q = first + F(half, 2)
            plans.append(q)
    assert bool(plans) == (capacity >= 6)
    if not plans:
        continue
    assert min(plans) == 10 - capacity and max(plans) == 4
    for k in range(6):
        value = max(12 * min(k, q) - 25 * max(0, q - k) for q in plans)
        assert value == 12 * min(k, 4) - 25 * max(0, 10 - capacity - k)
print('Controlled surplus example passed')
