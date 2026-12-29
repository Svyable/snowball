"""Search for menus with identical summaries and unequal worst losses.
Run with Python 3. No dependencies. Change PLANS, MODES or SITES for new trials.
"""
from collections import Counter
from itertools import combinations, combinations_with_replacement, product
from json import dumps

PLANS, MODES, SITES = 5, 3, 4

def rows(k,q):
    # Factor out renaming of the options at one site. Use every option.
    for row in product(range(q),repeat=k):
        if set(row)==set(range(q)) and sorted(range(q),key=row.index)==list(range(q)):
            yield row

def key(menu):
    return tuple(sorted(tuple(sorted(Counter(r).values())) for r in menu)), tuple(
        sum(r[p]!=r[q] for r in menu) for p,q in combinations(range(PLANS),2))

def align(menu):
    # Order the options by frequency, then order sites by frequency profile.
    def normalize(row):
        ids=sorted(set(row),key=lambda a:(row.count(a),a))
        return tuple(ids.index(a) for a in row)
    return tuple(sorted(map(normalize,menu),key=lambda r:tuple(r.count(a) for a in range(MODES))))

def score(menu):
    return max((min(sum(x==y for x,y in zip(p,outage)) for p in zip(*menu)),outage)
               for outage in product(range(MODES),repeat=len(menu)))

def hunt():
    pool=list(rows(PLANS,MODES))
    seen={}
    # Replace a block of sites, retaining one identical context site.
    # Keeping one representative per key is a heuristic, never an exclusion proof.
    for a in combinations_with_replacement(pool,SITES-1):
        b=seen.setdefault(key(a),a)
        if a==b:
            continue
        for r in pool:
            x,y=align(a+(r,)),align(b+(r,))
            if key(x)!=key(y) or list(map(Counter,x))!=list(map(Counter,y)):
                raise AssertionError("summary mismatch")
            sx,sy=score(x),score(y)
            if sx[0]!=sy[0]:
                return dict(first=x,second=y,first_score=sx,second_score=sy)
    return "No witness from this heuristic"

if __name__=="__main__":
    print(dumps(hunt()))
