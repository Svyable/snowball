# Prepared with OpenAI Codex. Exhaustive control for bounded adjacent maps.
from online_windows import direct, bound, alphabet
from itertools import product

def search(ops, adaptive):
    n = len(ops)+1
    seed = (-1,)*n
    best = direct(seed, ops)
    live = {(0,)*n: ()}
    for left in range(n,0,-1):
        if adaptive and live and left < n:
            candidate = (1,) + (0,)*(left-1) + next(iter(live.values()))
            value = direct(candidate,ops)
            if value > best:
                seed, best = candidate, value
        nxt = {}
        for state, word in live.items():
            if bound(state,left,ops) <= best:
                continue
            for x in alphabet:
                row = [x]
                for f, b in zip(ops,state):
                    row.append(f(row[-1],b))
                key = tuple(row[:-1] if left > 1 else row)
                nxt.setdefault(key,(x,)+word)
        live = nxt
    return max([seed,*live.values()],key=lambda w: direct(w,ops))


maps = [lambda a,b:max(-1,min(1,a+b)), lambda a,b:a-b,
        lambda a,b:int(a>=b), lambda a,b:a*b]
count = 0
for depth in range(1,6):
    for ops in product(maps, repeat=depth):
        w = search(ops, True)
        assert direct(w,ops)==direct(search(ops, False),ops)
        assert direct(w,ops)==max(direct(x,ops) for x in product(alphabet,repeat=depth+1))
        count += 1
print(count, "adaptive and fixed witnesses matched exhaustive maxima")
