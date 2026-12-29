"""Independent small-model tests. Run with Python 3.10+ and no dependencies."""
from itertools import product, combinations

def subsets(xs):
    xs = tuple(xs)
    for i in range(len(xs)+1):
        yield from map(frozenset, combinations(xs, i))

def matching():
    # All nonempty families of perfect matchings between up to three agents.
    # Append a fixed unmatched agent to exercise the outside option.
    from itertools import permutations
    comparisons = 0
    failures = 0
    for n in range(1,4):
        men = range(n+1)
        for outcomes in subsets([p+(None,) for p in permutations(range(n))]):
            if not outcomes:
                continue
            for keep in subsets(men):
                visible = {tuple(p[i] for i in sorted(keep)) for p in outcomes}
                separated = all(len({p.index(w) for p in outcomes}-keep) <= 1 for w in range(n))
                if separated:
                    assert len(visible) == len(outcomes)
                elif len(visible) < len(outcomes):
                    failures += 1
                comparisons += 1
    assert failures
    # Even with individual partial bijections, varying participation breaks decoding.
    assert len({(None,), (0,)}) == 2 and len({p[:0] for p in [(None,), (0,)]}) == 1
    return comparisons, failures

def deletion():
    checks = 0
    for supports in product(list(subsets(range(3))), repeat=3):
        failures = []
        for lost in subsets(range(3)):
            if not all(s-lost for s in supports):
                failures.append(len(lost))
            checks += 1
        assert min(failures) == min(map(len, supports))
    return checks

if __name__ == '__main__':
    print('family/subset tests and collisions outside hypothesis', matching())
    print('support/loss tests', deletion())
