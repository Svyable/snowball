"""Optimize the MEL reporting certificate over mutual menus, without stable outcomes.

Input is a JSON list of lists. Entry i contains the women who both accept
man i and are accepted by him. Use integer labels. An omitted row is not an
empty row. Pass --test to run the finite regression suite.
"""
import argparse
from functools import cache
from itertools import combinations
from math import prod
import json


def solve(rows):
    menus = list(map(frozenset, rows))
    edges = frozenset((i, j) for i, j in combinations(range(len(menus)), 2)
                      if menus[i] & menus[j])

    @cache
    def search(remaining):
        if not remaining:
            return 1, 0, ()
        def take(i):
            cost, size, ids = search(frozenset(e for e in remaining if i not in e))
            return cost * max(1, len(menus[i])), size + 1, tuple(sorted((*ids, i)))
        return min(take(i) for i in min(remaining))

    bound, _, reporters = search(edges)
    # Recheck by woman instead of using the graph.
    seen = set()
    for i, menu in enumerate(menus):
        if i not in reporters:
            assert not seen.intersection(menu)
            seen.update(menu)
    assert bound == prod(max(1, len(menus[i])) for i in reporters)
    return {'reporters': list(reporters), 'upper_bound': bound, 'edges': sorted(edges)}


def test():
    assert solve([])['upper_bound'] == 1
    example = solve([[0, 1], [0, 1], []])
    assert example == {'reporters': [0], 'upper_bound': 2, 'edges': [(0, 1)]}
    assert solve([[0, 1], [0], [1]])['reporters'] == [1, 2]
    for mask in range(512):
        menus = [{j for j in range(3) if (mask >> (3*i+j)) & 1} for i in range(3)]
        candidates = []
        for k in range(4):
            for s in combinations(range(3), k):
                if all(sum(w in menus[i] for i in range(3) if i not in s) <= 1
                       for w in range(3)):
                    candidates.append((prod(max(1, len(menus[i])) for i in s), k, list(s)))
        a = solve(menus)
        assert (a['upper_bound'], len(a['reporters']), a['reporters']) == min(candidates)
    print('512 relations checked against all 8 reporting sets each. Three controls passed.')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--test', action='store_true')
    p.add_argument('menus', nargs='?', default='[[0,1],[0,1],[]]')
    args = p.parse_args()
    if args.test:
        test()
    else:
        rows = json.loads(args.menus)
        if not isinstance(rows, list) or not all(isinstance(row, list) and
                all(type(x) is int for x in row) for row in rows):
            p.error('expected a list of lists of integer labels')
        print(json.dumps(solve(rows)))
