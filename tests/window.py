# SPDX-License-Identifier: 0BSD
from fractions import Fraction as F
for h in range(1,9):
    for t in range(1,9):
        for c in (F(4,5), F(1)):
            for e in (F(4,5), F(1)):
                energy = 4*t/e
                line = energy/(h*c)
                power = max(4,line)
                assert min(line,power)*h*c == energy
                assert energy - t*4/e == 0
                if h == t == 2 and c == e == F(4,5):
                    assert 40*line+80*power+50*energy == 1250
