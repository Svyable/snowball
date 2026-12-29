"""Check W1 and the W5 sharpness family. Run with Python 3."""
from itertools import combinations
from hunt_warning import hunt


def first_failure(p, d):
    # Old options are distinct. A site is impossible to match exactly
    # when more than d plans are damaged there. The new menu merges 0,1.
    choices = []
    for down in combinations(range(p - 1), d):
        hits = {q for q in range(p) if max(q - 1, 0) in down}
        choices.append((frozenset(hits), len(hits) > d))
    states = {(frozenset(), False)}
    for n in range(1, p):
        states = {(u | v, a or b) for u, a in states for v, b in choices}
        if (frozenset(range(p)), True) in states:
            return n
    raise AssertionError((p, d))


if __name__ == "__main__":
    result = hunt()
    costs = sorted([result["first_score"][0], result["second_score"][0]])
    if costs != [1, 2]:
        raise AssertionError(costs)
    for p in range(2, 11):
        for d in range(1, p):
            n = first_failure(p, d)
            if n != (p + d - 2) // d:
                raise AssertionError((p, d, n))
    print("W1 reproduced. W5 matched all 45 parameter pairs through ten plans.")
