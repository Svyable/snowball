# SPDX-License-Identifier: 0BSD
for a in range(10):
    for b in range(10):
        for k in range(12):
            for q in (40, 100, 120):
                for fee in (0, 200, 300):
                    def bill(t):
                        return 100 * max(a, b-t) + q*t + (fee if t else 0)
                    best = min(map(bill, range(k+1)))
                    size = min(k, max(0, b-a))
                    assert best == min(bill(0), bill(size))
                    assert (best < bill(0)) == (fee < (100-q)*size)
