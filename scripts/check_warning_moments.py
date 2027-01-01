"""Check every 1-, 2- and 3-entry multiset on the seven-site example."""
from itertools import combinations_with_replacement
from verify_seven import A, B, build


def matches(x, y):
    return sum(i == j for i, j in zip(x, y))


def audit():
    a, b = build(A), build(B)
    score = [[matches(p, q) for q in b] for p in b]
    if score != [[matches(p, q) for q in a] for p in a]:
        raise AssertionError("the agreement matrices must coincide")
    if min(matches(p, "0010011") for p in a) != 4:
        raise AssertionError("the forcing attack was lost")
    tested = 0
    for m in (1, 2, 3):
        for labels in combinations_with_replacement(range(len(b)), m):
            forced = max(sum(row[i] for i in labels) for row in score)
            if 16 * forced < (16 * 4 - 3 * 7) * m:
                raise AssertionError(labels)
            tested += 1
    # Uniform distribution on all 25 labels. Rank attacks from B's own rows.
    uniform = max(map(sum, score))
    if uniform != 82 or tested != 3275:
        raise AssertionError((uniform, tested))
    print(tested, "mixtures passed. Best row attack against uniform labels:", uniform, "/ 25")


if __name__ == "__main__":
    audit()
