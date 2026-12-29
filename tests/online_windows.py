# Prepared with OpenAI Codex. Exhaustive control for bounded adjacent maps.
from itertools import product

alphabet = (-1, 0, 1)


def direct(word, ops):
    for f in ops:
        word = [f(a,b) for a,b in zip(word,word[1:])]
    return abs(word[0])


def bound(state, horizon, ops):
    # Propagate supersets of levels, even for nonmonotone maps.
    old = [{x} for x in state]
    for _ in range(horizon):
        new = [alphabet]
        for f, right in zip(ops, old):
            new.append({f(a,b) for a in new[-1] for b in right})
        old = new
    return max(map(abs, old[-1]))


def search(ops):
    n = len(ops)+1
    seed = (-1,)*n
    best = direct(seed, ops)
    live = {(0,)*n: ()}
    for left in range(n,0,-1):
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
if __name__ == "__main__":
    count = 0
    for depth in range(1,6):
        for ops in product(maps, repeat=depth):
            w = search(ops)
            assert direct(w,ops)==max(direct(x,ops) for x in product(alphabet,repeat=depth+1))
            count += 1
    print(count, "online witnesses matched exhaustive maxima")
