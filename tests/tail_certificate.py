"""Finite oracle for the fractional-tail example. Units are quarter masses."""
from itertools import product

def check():
    cases = 0
    for x in product((-2, 0, 3), repeat=3):
        for w in product(range(5), repeat=3):
            if sum(w) != 4:
                continue
            for m in range(1, 5):
                choices = [q for q in product(*(range(a + 1) for a in w)) if sum(q) == m]
                # Work with the numerator of the average. Include half steps,
                # exterior thresholds, ties, zero weights and signed outcomes.
                scores = {t: m*t + sum(a*max(0, 2*y-t) for a, y in zip(w, x))
                          for t in range(-7, 10)}
                best = min(scores.values())
                assert best == max(2*sum(a*y for a, y in zip(q, x)) for q in choices)
                assert 4*best >= 2*m*sum(a*y for a, y in zip(w, x))
                for q in choices:
                    bound = 2*sum(a*y for a, y in zip(q, x))
                    for t, score in scores.items():
                        tight = all((2*y <= t or b == a) and (t <= 2*y or b == 0)
                                    for y, a, b in zip(x, w, q))
                        assert bound <= score and (bound == score) == tight
                        cases += 1
    print(f"{cases} allocation/threshold checks passed")

if __name__ == "__main__":
    check()
