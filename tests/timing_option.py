from fractions import Fraction as F
def bill(minutes, error, fee):
    return 800 - F(8*(24-minutes),24)*max(0,100-500*error)+fee
assert bill(8,F(3,25),40)==F(1880,3)
assert bill(24,0,0)==800
assert bill(24,F(12,175),200)==1000
