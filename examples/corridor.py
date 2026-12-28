"""Exercise the corridor identity by enumerating signed transfers."""
from itertools import product

rows = list(product(range(-1, 4), range(-1, 4), range(3)))
for a, b in product(rows, repeat=2):
    cases = (a, b)
    w = max(0, *(l-k for l, r, k in cases))
    e = max(0, *(r-k for l, r, k in cases))
    total = max(w+e, *(l+r for l, r, k in cases))
    for x, y in product(range(7), repeat=2):
        ok = all(any(l+f <= x and r-f <= y for f in range(-k, k+1))
                 for l, r, k in cases)
        assert ok == (x >= w and y >= e and x+y >= total)
print(len(rows)**2, "outage pairs checked")
