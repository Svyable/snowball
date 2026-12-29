"""Separate owner-time, late-label, cross-factor and union effects. CC0-1.0."""
from collections import Counter
from math import gcd


def scan(n):
    chosen = []
    for d in range(n):
        if all(gcd(n-d, n-a) == 1 for a in chosen):
            chosen.append(d)
    forced = {d for d in range(1, n)
              if all(gcd(n-d, n-a) == 1 for a in range(d))}
    assert forced.issubset(chosen)
    factors = {m: set() for m in range(1, n+1)}
    for p in range(2, n+1):
        if not factors[p]:
            for m in range(p, n+1, p):
                factors[m].add(p)
    for switch in sorted({0, n//2, n}):
        for width in (2, 4, 7, 12, 19):
            bands = []
            for L in range(0, n-1, width):
                T = [d for d in range(L+1, min(n, L+width+1))
                     if all(gcd(n-d, n-a) == 1 for a in range(L+1)
                            if d > switch or a in chosen)]
                bands.append((L, T))
            future = set()
            peak = Counter()
            totals = Counter()
            for L, T in reversed(bands):
                local = Counter()
                for d in T:
                    w = 10000//d
                    win = d in (chosen if d <= switch else forced)
                    totals['actual'] += 0 if win else w
                    threatened = False
                    for p in factors[n-d]:
                        options = [a for a in range(L+1, d)
                                   if (n-a)%p == 0 and (d > switch or a in T)]
                        if not options:
                            continue
                        totals['separate'] += w
                        local[p] += w
                        if p in future:
                            continue
                        totals['same_label'] += w
                        if d <= switch and all(factors[n-a] & future for a in options):
                            continue
                        totals['all_factors'] += w
                        threatened = True
                    if threatened:
                        totals['union'] += w
                    assert win or threatened
                peak |= local
                for d in T:
                    future.update(factors[n-d])
            totals['one_clock'] = sum(peak.values())
            assert totals['actual'] <= totals['union'] <= totals['all_factors']
            assert totals['all_factors'] <= totals['same_label'] <= totals['one_clock'] <= totals['separate']
            yield switch, totals


if __name__ == '__main__':
    for mode in ('all', 'greedy', 'mixed', 'rough'):
        stats, changes = Counter(), Counter()
        order = ('separate', 'one_clock', 'same_label', 'all_factors', 'union', 'actual')
        for n in range(2, 151):
            for c, row in scan(n):
                if mode not in ('all', 'rough' if not c else 'greedy' if c == n else 'mixed'):
                    continue
                stats.update(row)
                stats['systems'] += 1
                for first, second in zip(order, order[1:]):
                    changes[second] += row[first] > row[second]
        print(mode, stats['systems'], [stats[k] for k in order], [changes[k] for k in order[1:]])
