# Exact rational regression for WaveLib.Windows. Prepared with OpenAI Codex.
from fractions import Fraction as F
from itertools import product
from math import floor


def convert(x, rail, step):
    return step * floor(F(max(-rail, min(x, rail)), step) + F(1, 2))


def peak(words, rail):
    def score(a, b, c):
        u = convert(a + b, rail, 1)
        v = convert(b + c, rail, 1)
        return abs(convert(u - v, 4, 1))
    return max(score(*w) for w in product(words, repeat=3))


assert peak([-1, 1], 1) == 1
assert peak([-1, 0, 1], 1) == 2
assert peak([-1, 0, 1], 2) == 2 < 4
count = 0
for limit, step in product(range(9), range(1, 6)):
    lo = convert(-limit, limit, step)
    hi = convert(limit, limit, step)
    codes = list(range(lo, hi + 1, step))
    for v in codes:
        witness = max(-limit, min(v, limit))
        assert convert(witness, limit, step) == v
    # Include both sides of all half-grid thresholds.
    samples = {convert(F(i, 4), limit, step) for i in range(-4*limit, 4*limit+1)}
    assert samples == set(codes)
    for rail in (1, 2, 3):
        joint = peak(codes, rail)
        free = [convert(x+y, rail, 1) for x, y in product(codes, repeat=2)]
        assert peak([lo, hi], rail) <= joint <= min(4, max(free)-min(free))
        count += 1
print(count, "joint-window comparisons passed")
