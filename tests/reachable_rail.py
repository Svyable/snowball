# W099/W100 finite regression. Prepared with OpenAI Codex assistance.
from itertools import product
from math import floor
from fractions import Fraction


def rounded(x, step):
    return step * floor(Fraction(x, step) + Fraction(1, 2))


count = 0
for a, b, c, d in product((-1, 0, 1), repeat=4):
    # Two stages [a,b] and [c,d]. Enumerate actual executions independently.
    responses = [c*(a*x+b*y) + d*(a*y+b*z)
                 for x, y, z in product((-1, 0, 1), repeat=3)]
    peak = abs(a*c) + abs(b*c+a*d) + abs(b*d)
    assert max(responses) == peak
    for rail, step, gain in product(range(5), range(1, 4), (-2, 0, 2)):
        expected = abs(gain)*rounded(min(rail, peak), step)+1
        actual = max(abs(gain*rounded(max(-rail, min(rail, r)), step)+noise)
                     for r in responses for noise in (-1, 1))
        assert actual == expected
        count += 1
print(count, "reachable endpoint cases passed")
