# SPDX-License-Identifier: 0BSD
for j in range(20):
    assert (j-3)*(j-4) >= 42*(j>=10)
m = {3:107,4:56,10:12}
assert sum(m.values()) == 175
assert sum(i*w for i,w in m.items())*5 == 175*19
assert sum(i*(i-1)*w for i,w in m.items())*25 == 175*19*18
assert sum(w for i,w in m.items() if i>=10) == 12
