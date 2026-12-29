# SPDX-License-Identifier: 0BSD
for h in range(9):
    for e in range(51):
        def gap(x,u):
            return max(0,8-x-u)
        best=min(100*(x+y)+5*((100-e)*(gap(x,u)+gap(y,h-v))+e*(gap(x,v)+gap(y,h-u)))/2
                 for x in range(9) for y in range(9) for u in range(h+1) for v in range(h+1))
        assert best==200*(8-h)+h*min(100,5*e)
