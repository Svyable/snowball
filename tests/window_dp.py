# Exact finite regression for WaveLib.Windows.DP. Prepared with OpenAI Codex.
from itertools import product


def advance(q, x, ops):
    row = [x]
    for old, op in zip(q, ops):
        row.append(op(row[-1], old))
    return tuple(row)


def direct(word, ops):
    for op in ops:
        word = [op(a, b) for a, b in zip(word, word[1:])]
    return word[0]


def clipped(a, b):
    return max(-1, min(1, a + b))


def difference(a, b):
    return a - b


def gate(a, b):
    return int(a >= b)


alphabet = (-1, 0, 1)
cases = 0
for depth in range(6):
    for ops in product((clipped, difference, gate), repeat=depth):
        table = {(0,) * (depth + 1): ()}
        for _ in range(depth + 1):
            nxt = {}
            for q, w in table.items():
                for x in alphabet:
                    nxt.setdefault(advance(q, x, ops), (x,) + w)
            table = nxt
        assert all(direct(w, ops) == q[-1] for q, w in table.items())
        assert {q[-1] for q in table} == {
            direct(w, ops) for w in product(alphabet, repeat=depth + 1)}
        cases += 1
# Equal current readouts alone fail to predict future differences.
# Use a saturated old neighbor so the two readouts coincide.
a = advance((1, 0), 0, [clipped])
b = advance((1, 0), 1, [clipped])
assert a[-1] == b[-1] and advance(a, -1, [clipped])[-1] != advance(b, -1, [clipped])[-1]
print(cases, "output sets and retained representatives checked")
