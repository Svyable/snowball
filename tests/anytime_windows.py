# SPDX-License-Identifier: 0BSD
# AI disclosure — prepared with OpenAI Codex.
from itertools import product
from online_windows import direct, bound, alphabet


def checkpoints(ops):
    n = len(ops) + 1
    word = (-1,) * n
    best = direct(word, ops)
    live = {(0,) * n: ()}
    cap = float("inf")
    for h in range(n, 0, -1):
        if h < n:
            candidate = (1,) + (0,) * (h - 1) + next(iter(live.values()))
            val = direct(candidate, ops)
            if val > best:
                best, word = val, candidate
        upper = {q: bound(q, h, ops) for q in live}
        cap = min(cap, max(best, max(upper.values())))
        yield best, cap, word
        if best == cap:
            return
        nxt = {}
        for q, suffix in live.items():
            if upper[q] <= best:
                continue
            for k in alphabet:
                row = [k]
                for f, right in zip(ops, q):
                    row.append(f(row[-1], right))
                trial = (k,) + suffix
                if h == 1:
                    if abs(row[-1]) > best:
                        best, word = abs(row[-1]), trial
                else:
                    nxt.setdefault(tuple(row[:-1]), trial)
        live = nxt
    yield best, best, word


maps = [lambda a,b:max(-1,min(1,a+b)), lambda a,b:a-b,
        lambda a,b:int(a>=b), lambda a,b:a*b]
cases = stops = open_gaps = 0
for d in range(1, 6):
    for ops in product(maps, repeat=d):
        optimum = max(direct(x,ops) for x in product(alphabet,repeat=d+1))
        prev, ceiling = 0, float("inf")
        for b, u, w in checkpoints(ops):
            assert prev <= b <= optimum <= u <= ceiling
            assert len(w) == d+1 and set(w) <= set(alphabet)
            assert direct(w,ops) == b
            prev, ceiling = b, u
            stops += 1
            open_gaps += b < u
        assert prev == optimum == ceiling
        cases += 1
print(cases, "cascades", stops, "checkpoints", open_gaps, "open gaps")
