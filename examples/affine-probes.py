"""Independent finite controls for the single-cell retrofit criterion. CC0-1.0."""
from itertools import combinations


def reads(family, mask):
    return len({x & mask for x in family}) == len(family)


def affine(family):
    anchor = min(family)
    return all(x ^ y ^ anchor in family for x in family for y in family)


def verify(n):
    masks = range(1 << n)
    subsets = {m: [s for s in masks if s & m == s] for m in masks}
    families = cases = 0
    for size in range(1, len(masks) + 1):
        for family in combinations(masks, size):
            if not affine(family):
                continue
            families += 1
            for installed in masks:
                cells = {x & installed: [z for z in family if z & installed == x & installed]
                         for x in family}
                for extra in masks:
                    globally = reads(family, installed | extra)
                    assert all(reads(cell, extra) == globally for cell in cells.values())
                    if globally:
                        cost = min(s.bit_count() for s in subsets[extra] if reads(family, installed | s))
                        assert all(2 ** cost == len(c) for c in cells.values())
                        cases += 1
    return families, cases


if __name__ == "__main__":
    for n in range(5):
        print(n, *verify(n))
    faults = (0, 1, 2, 4)
    assert not affine(faults)
    assert [m for m in range(8) if reads(faults, m)] == [7]
    assert reads([x for x in faults if x & 1], 0) and not reads(faults, 1)
