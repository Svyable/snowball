"""Check the worked examples in references/quantized-endpoints.md.

Finite regressions only. The arbitrary-real theorems live in WaveLib.
Prepared with OpenAI Codex assistance.
"""
from fractions import Fraction
from itertools import product
from math import floor


def nearest(x, step, upward=True):
    if not upward:
        return -nearest(-x, step)
    return step * floor(Fraction(x, step) + Fraction(1, 2))


def check():
    assert [nearest(x, 2) for x in (5, -5)] == [6, -4]
    assert [nearest(x, 2, False) for x in (5, -5)] == [4, -6]
    assert abs(-2 * nearest(5, 2) - 1) == 13 > 2 * 5 + 1
    count = 0
    for limit, step in product(range(9), range(1, 8)):
        outputs = {nearest(max(-limit, min(limit, x)), step)
                   for x in range(-12, 13)}
        peak = nearest(limit, step)
        assert max(map(abs, outputs)) == peak
        for gain, bound in product(range(-3, 4), range(4)):
            actual = max(abs(gain * y + e) for y in outputs
                         for e in range(-bound, bound + 1))
            assert actual == abs(gain) * peak + bound
            count += 1
    print(f"{count} channel budgets checked, including zero gain and zero noise")


if __name__ == "__main__":
    check()
