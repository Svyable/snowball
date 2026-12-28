"""Check a finite revealed preference inequality and two failed transfers."""
from itertools import product

def loss(revenue, price, choice):
    return max(v - price*q for q, v in enumerate(revenue)) - (revenue[choice] - price*choice)

count = 0
for R in product(range(-2, 3), repeat=3):
    for p, b in product(range(-2, 3), repeat=2):
        if p <= b:
            continue
        for x, y in product(range(3), repeat=2):
            errors = loss(R, p, x) + loss(R, b, y)
            if errors < (p - b)*(x - y) or (errors == 0 and x > y):
                raise AssertionError((R, p, b, x, y))
            count += 1

linear = [3*q for q in range(11)]
assert loss(linear, 4, 10) == loss(linear, 2, 0) == 10
assert loss([0, 0], 0, 1) == loss([0, 0], 0, 0) == 0
assert loss(linear[:3], 2, 2) == loss(linear[:2], 1, 1) == 0
assert count == 11250
print(count, "comparisons, tight loss and two failed transfers passed")
