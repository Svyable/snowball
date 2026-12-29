# SPDX-License-Identifier: 0BSD
from fractions import Fraction as F
for B in range(300, 801):
    t = min(1, F(B + 640, 1260))
    l, r, x = 8 - 6*t, 6*t, 12*t - 8
    assert min(l,r,x) >= 0 and l+r <= 8
    assert l+x == 6*t == r
    assert 20*l+30*r+100*x <= B
    assert t == 1 or B+640 == 1260*t
