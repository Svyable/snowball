#!/usr/bin/env python3
"""Independent exact checks of Victor Logvinovich's base-10/12 certificates.

This program checks metadata for every registry row and finishes only explicitly
bounded finite covers. It does not verify the full large-torus registry or prove
the two logarithmic-form theorems. All numerical bounds below use Fraction.
"""
import argparse
import csv
from fractions import Fraction as Q
from functools import lru_cache
from hashlib import sha256
from itertools import product, combinations_with_replacement
from math import gcd, isqrt, lcm
from pathlib import Path

PINS = {
    10: (19, 7723, "6e142b8fd29ca46f527ee99fdd805334f5edb63a9b9aa0b6b23f73e3579de806", 973, 4945),
    12: (7, 7351, "e3d4139b8655ded6a2669581e9ddc3e642117bbd8bce26cdd7653a390208cf38", 934, 4749),
}
SMALL = {
    10: [(4,24,[13,73,101,137,99990001]), (5,5,[41,271]),
         (7,42,[43,127,239,1933,4649]), (11,22,[23,21649,513239]),
         (13,26,[53,79,859]), (17,34,[4013,2071723,5363222357]),
         (83,7,[4649]), (1069,29,[62003])],
    12: [(3,18,[19,37,157,1801,80749]), (4,8,[5,13,29,89,233]),
         (47,7,[659]), (353,7,[4943]), (3061,13,[477517])],
}
def require(test, msg):
    if not test:
        raise ValueError(msg)

@lru_cache(None)
def prime(n):
    return n == 2 or (n > 2 and n % 2 and all(n % d for d in range(3,isqrt(n)+1,2)))

def prime_factors(n):
    f, d = [], 2
    while d*d <= n:
        if n % d == 0:
            f.append(d)
            while n % d == 0: n //= d
        d += 1 if d == 2 else 2
    if n > 1: f.append(n)
    return f

@lru_cache(None)
def order(b,p):
    require(prime(p) and gcd(b,p)==1, "invalid modulus")
    n = p-1
    for f in prime_factors(n):
        while n % f == 0 and pow(b,n//f,p)==1: n //= f
    require(pow(b,n,p)==1 and all(pow(b,n//f,p)!=1 for f in prime_factors(n)), "order")
    return n

def metadata(b,path):
    lo,hi,digest,count,distinct = PINS[b]
    require(sha256(path.read_bytes()).hexdigest()==digest, "CSV hash differs")
    with path.open(newline="") as f:
        rows=[(int(r["q"]),int(r["M"]),int(r["num_primes"]),list(map(int,r["primes"].split(";"))))
              for r in csv.DictReader(f)]
    expected={q for q in range(lo,hi+1) if prime(q)}
    require(len(rows)==count==len(expected) and {q for q,_,_,_ in rows}==expected, "coverage")
    seen=set()
    for q,m,n,ps in rows:
        require(n==len(ps)==len(set(ps)), "row counts")
        require(all(prime(p) and gcd(b,p)==1 and (p-1)%q==0 for p in ps), "prime eligibility")
        require(lcm(*(order(b,p) for p in ps))==m, "torus period")
        seen.update(ps)
    require(len(seen)==distinct, "distinct prime count")
    return rows,seen

def euler_survives(x,p,k):
    return x==0 or pow(x,(p-1)//k,p)==1

def cover(b,k,m,ps,ordered=False):
    """No need for full residue enumeration: Euler necessity follows from Fermat.
    Zero is explicitly alive. Test every canonical triple, or every ordered triple."""
    require(all(prime(p) and (p-1)%k==0 and pow(b,m,p)==1 for p in ps), "bad cover")
    tables=[[pow(b,a,p) for a in range(m)] for p in ps]
    alive=[lru_cache(None)(lambda x,p=p: euler_survives(x,p,k)) for p in ps]
    drops=[0]*len(ps); survivors=0; cells=0
    triples=product(range(m),repeat=3) if ordered else combinations_with_replacement(range(m),3)
    for a,c,d in triples:
        cells+=1
        bad=[i for i,p in enumerate(ps) if not alive[i]((tables[i][a]+tables[i][c]+tables[i][d]+1)%p)]
        if not bad: survivors+=1
        if len(bad)==1: drops[bad[0]]+=1
    return cells,survivors,drops

# Exact rational log enclosures. For 1<=x<=2, z=(x-1)/(x+1)<=1/3:
# ln x=2 sum_{i>=0} z^(2i+1)/(2i+1), with tail <=2*z^(2N+1)/((2N+1)*(1-z*z)).
def log_unit(x,n=24):
    require(1<=x<=2,"log interval")
    z=(x-1)/(x+1)
    lo=2*sum((z**(2*i+1)/Q(2*i+1) for i in range(n)), Q(0))
    return lo,lo+2*z**(2*n+1)/(Q(2*n+1)*(1-z*z))

def log_bounds(x):
    x=Q(x); scale=0
    require(x>=1,"positive range")
    while x>2: x/=2; scale+=1
    a,b=log_unit(x); c,d=log_unit(Q(2))
    return a+scale*c,b+scale*d

def rational_ceiling_12(q):
    """Checks the numerical pincer at q; not a proof of the source log-form estimates."""
    L,U=log_bounds(12); A,B=log_bounds(13); _,C=log_bounds(3); _,D=log_bounds(4)
    # At q=7367 or 7369 both maxima use the constant branch. Prove with
    # rational logarithmic enclosures, not floating exponentiation.
    _,H=log_bounds(2*q/L)
    require(H+Q(38,100)<10,"Laurent constant branch")
    _,H1=log_bounds(Q(q+1)*U/A)
    require(H1+Q(64,100)<4*L,"c=1 constant branch")
    _,H2=log_bounds(q+1)
    require(H2+Q(64,100)<8*L,"c>=2 uniform constant branch")
    growth=1+D/(q*A-D)
    theta=C/(q*A-D)+Q(252,10)*U*100*growth/q
    beta1=Q(668,10)*16*B/L*growth/q
    # ln(12^c+1)/(c ln12) <= 1+1/(288 ln12) for c>=2.
    beta2=Q(668,10)*16*(1+1/(288*L))*growth/q+Q(1,q)
    b5=theta+growth/q
    require(b5<1 and theta+max(beta1,beta2)<1,"pincer fails")
    return theta,beta1,beta2,theta+max(beta1,beta2)


def rational_ceiling_10(q):
    """Decimal pincer, separating the dependent case y=11^t."""
    L,U=log_bounds(10); A,B=log_bounds(11); _,C=log_bounds(3); _,D=log_bounds(4)
    lo5,_=log_bounds(5); lo7,_=log_bounds(7); _,Hs=log_bounds(q)
    _,H=log_bounds(2*q/L)
    require(H+Q(38,100)<10,"decimal Laurent constant branch")
    growth=1+D/(q*A-D)
    theta=C/(q*A-D)+Q(252,10)*U*100*growth/q
    theta7=C/(q*lo7-D)+Q(252,10)*U*100*(1+D/(q*lo7-D))/q
    _,H1=log_bounds(Q(q+1)*U/A)
    H1=max(H1+Q(64,100),4*U)
    beta1=Q(536,10)*2*H1**2*B/L**3*growth/q
    _,H2=log_bounds(q+1)
    require(H2+Q(64,100)<8*L,"decimal c>=2 constant branch")
    beta2=Q(668,10)*16*(1+1/(200*L))*growth/q+Q(1,q)
    dependent=(1+Hs/lo5)*U/(q*A-D)
    require(theta7<1 and theta+growth/q<1 and theta+max(beta1,beta2,dependent)<1,"decimal pincer fails")
    return theta,beta1,beta2,dependent,theta+max(beta1,beta2,dependent)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("base10",type=Path); ap.add_argument("base12",type=Path)
    ap.add_argument("--max-registry-period",type=int,default=64)
    ns=ap.parse_args()
    for b,path in [(10,ns.base10),(12,ns.base12)]:
        rows,seen=metadata(b,path)
        total=sum(n for _,_,n,_ in rows)
        print(f"base {b}: {len(rows)} prime exponents; {total} entries, {len(seen)} distinct moduli passed metadata")
        for k,m,ps in SMALL[b]:
            cells,s,drops=cover(b,k,m,ps,True)
            require(s==0,f"counterexample to cover {b},{k}")
            print(f"  exact ordered cover k={k}, M={m}, cells={cells}, survivors={s}, drop-one={drops}")
            if b==12 and k in (3,4):
                require(drops==([48,102,69,36,12] if k==3 else [12]*5),"drop-one mismatch")
        short=[row for row in rows if row[1]<=ns.max_registry_period]
        total=0
        for q,m,_,ps in short:
            cells,s,_=cover(b,q,m,ps)
            require(s==0,f"unexpected survivor for row {q}")
            total+=cells
        print(f"  full bounded canonical covers: {len(short)}/{len(rows)} rows, {total} triples, no survivors (M <= {ns.max_registry_period})")
    for q in [7367,7369]:
        t,b1,b2,s=rational_ceiling_12(q)
        print(f"base12 exact rational upper pincer q={q}: rounded upper-expression values theta={float(t):.12f}, beta1={float(b1):.12f}, beta2={float(b2):.12f}, sum={float(s):.12f}; exact comparison <1 passed")
    t,b1,b2,dep,s=rational_ceiling_10(7727)
    print(f"base10 exact rational upper pincer q=7727: rounded upper-expression values theta={float(t):.12f}, beta1={float(b1):.12f}, beta2={float(b2):.12f}, dependent={float(dep):.12f}, sum={float(s):.12f}; exact comparison <1 passed")
    # Falsifiers for soundness: missing a prime leaves live cells; zero cannot
    # be rejected as a nonzero root test. The first check also runs with -O.
    require(cover(12,4,8,[13,29,89,233],True)[1]==12,"missing-prime control")
    require(euler_survives(0,19,3) and pow(0,6,19)!=1,"zero control")
    require(any((pow(12,a,5)+pow(12,b,5)+pow(12,c,5)+1)%5==0 for a,b,c in product(range(8),repeat=3)),"zero cell exists")
    print("Claims limited to metadata, listed small/bounded covers and numerical inequalities; not full theorem.")
if __name__=="__main__":
    main()
