# Prepared with OpenAI Codex assistance.
from itertools import product


def check(table, alphabet, depth):
    # Direct response vectors and bottom-up labels on the full history tree.
    labels = table.copy()
    for n in range(depth, -1, -1):
        seen = {}
        for w in product(alphabet, repeat=n):
            profile = tuple(table[w + v] for v in product(alphabet, repeat=depth-n))
            assert seen.setdefault(profile, labels[w]) == labels[w]
        assert len(set(labels.values())) == len(seen)
        if n:
            keys = {}
            prev = {}
            for w in product(alphabet, repeat=n-1):
                key = tuple(labels[w + (a,)] for a in alphabet)
                prev[w] = keys.setdefault(key, len(keys))
            labels = prev


# Every signed ternary output table on the eight binary words of length three.
words = list(product((0, 1), repeat=3))
for values in product((-1, 0, 1), repeat=8):
    check(dict(zip(words, values)), (0, 1), 3)

# An unordered successor set or peak alone would conflate opposite responses.
p, q = (1, -1), (-1, 1)
assert set(p) == set(q) and max(map(abs, p)) == max(map(abs, q)) and p[0] != q[0]
print("6561 response tables checked at all four layers")
