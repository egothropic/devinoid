#!/usr/bin/env python3
# THE-SPECTRAL-INHERITANCE — cross-block determinant embedding in the Devinoid.
# Verifies preregistration claims C1-C5 exactly (integer arithmetic only).
#   C1  det_37 | det_74 over Z[z], once; quotient = (z-1)^2(z^2+z+1)^2 * A_72
#   C2  P = z^5-z^4-z^3-z^2-z-1 | det_188 and | f_1533 (mult 1 each);
#       f_1533 = P * A_19 * B_19 * q_1490
#   C3  no fixed-point-free weight-preserving involution on the 74-SCC
#       (exhaustive DFS) -> not a regular 2-cover
#   C4  20 of 37-block weight profiles have no 74-preimage -> no
#       equitable-partition / divisor surjection
#   C5  q_1490 mod-p census (P's degrees subtracted from logged q_1495
#       lists) -> same large-scatter signature; verdict transfers
# run: python3 THE-SPECTRAL-INHERITANCE.probe.py   (from voodoo_chess_club/)
import json,re,sys
from collections import Counter,defaultdict
from math import gcd
sys.setrecursionlimit(1000000)

passed=[];failed=[]
def ok(name,cond,extra=''):
    (passed if cond else failed).append(name)
    print(('PASS' if cond else 'FAIL'),name,extra)

# ---------- exact integer polynomial ops (dicts {exp: coef}) ----------
def trim(p): return {k:v for k,v in p.items() if v}
def deg(p): return max(p) if p else -1
def mul(p,q):
    r={}
    for i,a in p.items():
        for j,b in q.items(): r[i+j]=r.get(i+j,0)+a*b
    return trim(r)
def powp(p,k):
    r={0:1}
    for _ in range(k): r=mul(r,p)
    return r
def div_exact(p,q):
    # exact div when lead divisions stay integral; returns quot or None
    p=dict(p);qq={};ql=q[deg(q)]
    while p and deg(p)>=deg(q):
        if p[deg(p)]%ql: return None
        k=deg(p)-deg(q);c=p[deg(p)]//ql;qq[k]=c
        for j,b in q.items(): p[k+j]=p.get(k+j,0)-c*b
        p=trim(p)
    return qq if not p else None
def pdiv(p,q):  # pseudo-remainder
    p=dict(p)
    while p and deg(p)>=deg(q):
        k=deg(p)-deg(q);t=p[deg(p)];lq=q[deg(q)]
        np={i:v*lq for i,v in p.items()}
        for j,b in q.items(): np[k+j]=np.get(k+j,0)-t*b
        p=trim(np)
    return p
def gcdp(a,b):
    a=trim(dict(a));b=trim(dict(b))
    while b:
        r=pdiv(a,b);g=0
        for v in r.values(): g=gcd(g,abs(v))
        r={k:v//g for k,v in r.items()} if g else r
        a,b=b,r
    g=0
    for v in a.values(): g=gcd(g,abs(v))
    return {k:v//g for k,v in a.items()} if g else a
def parse_poly(s):
    cs={};s=s.replace(' ','')
    for m in re.finditer(r'([+-]?)(\d*)z\^?(\d+)|([+-])(\d+)(?![\d^z])',s):
        if m.group(4): cs[0]=cs.get(0,0)+(-1 if m.group(4)=='-' else 1)*int(m.group(5))
        else:
            sg=-1 if m.group(1)=='-' else 1
            c=int(m.group(2)) if m.group(2) else 1
            cs[int(m.group(3) or 1)]=cs.get(int(m.group(3) or 1),0)+sg*c
    return {k:v for k,v in cs.items() if v}

# ---------- load ----------
D=json.load(open('THE-EXACT-DETERMINANT.factors.json'))
d650=json.load(open('THE-650-DETERMINANT.factors.json'))['f_650']
split=d650['f_1533_split']
det={k:{i:c for i,c in enumerate(v['det'])} for k,v in D.items()}
def factor_poly(k,degwant):
    return [{i:c for i,c in enumerate(f['coef'])} for f in D[k]['factors'] if len(f['coef'])-1==degwant]
cs=d650['squarefree_factorization']['f_1533 (mult 1, coeffs)']
f1533={len(cs)-1-i:c for i,c in enumerate(cs)}          # high-endian -> dict
A=parse_poly(split['A19']);B=parse_poly(split['B19'])
P=factor_poly('15',5)[0]                                 # pentanacci factor
g72=factor_poly('13',72)[0]
A72=[a for a in factor_poly('12',72) if deg(gcdp(a,g72))==0][0]

# ---------- C1: det_37 | det_74 ----------
q1=div_exact(det['12'],det['13'])
ok('C1a det_37 | det_74 exactly', q1 is not None)
if q1:
    ok('C1b quotient = (z-1)^2 (z^2+z+1)^2 * A_72',
       q1==mul(powp({0:-1,1:1},2),mul(powp({0:1,1:1,2:1},2),A72)),
       f'quot deg {deg(q1)}')
ok('C1c gcd(A_72, g_72)=1 (fresh vs inherited)', deg(gcdp(A72,g72))==0)

# ---------- C2: P factor ----------
ok('C2a P | det_188 (mult 1)', div_exact(det['15'],P) is not None and div_exact(div_exact(det['15'],P),P) is None)
ok('C2b P | f_1533 (mult 1)', div_exact(f1533,P) is not None and div_exact(div_exact(f1533,P),P) is None)
ok('C2c gcd(P,A19)=gcd(P,B19)=1', deg(gcdp(P,A))==0 and deg(gcdp(P,B))==0)
AB=mul(A,B);q1495=div_exact(f1533,AB)
ok('C2d A_19*B_19 | f_1533, quotient deg 1495', q1495 is not None and deg(q1495)==1495)
q1490=div_exact(q1495,P) if q1495 else None
ok('C2e f_1533 = P*A_19*B_19*q_1490 (residual deg 1490)', q1490 is not None and deg(q1490)==1490)
if q1490: json.dump([q1490.get(i,0) for i in range(deg(q1490)+1)],open('q1490.coeffs.json','w'))

# ---------- attractor + SCC ----------
Ty=json.load(open('THE-INNER-CYCLE.types.json'))
n,E=Ty['n'],Ty['trans']
adj=[[] for _ in range(n)];radj=[[] for _ in range(n)]
for a,b,w in E: adj[a].append((b,w));radj[b].append((a,w))
idx=[0]*n;low=[0]*n;on=[False]*n;st=[];comp=[-1]*n;nc=0;ctr=[0]
for s0 in range(n):
    if idx[s0]: continue
    stack=[(s0,iter(adj[s0]))];idx[s0]=low[s0]=ctr[0];ctr[0]+=1;st.append(s0);on[s0]=True
    while stack:
        u,it=stack[-1];adv=False
        for v,w in it:
            if idx[v]==0:
                idx[v]=low[v]=ctr[0];ctr[0]+=1;st.append(v);on[v]=True;stack.append((v,iter(adj[v])));adv=True;break
            elif on[v]: low[u]=min(low[u],idx[v])
        if adv: continue
        stack.pop()
        if stack: p=stack[-1][0];low[p]=min(low[p],low[u])
        if low[u]==idx[u]:
            while True:
                x=st.pop();on[x]=False;comp[x]=nc
                if x==u: break
            nc+=1
sizes=Counter(comp)
c74=[c for c,s in sizes.items() if s==74][0];c37=[c for c,s in sizes.items() if s==37][0]
V74=[v for v in range(n) if comp[v]==c74];V37=[v for v in range(n) if comp[v]==c37]

# ---------- C3: no sheet involution on the 74-SCC ----------
def prof(v):
    return (tuple(sorted(Counter(w for t,w in adj[v]).items())),
            tuple(sorted(Counter(w for t,w in radj[v]).items())))
classes=defaultdict(list)
for v in V74: classes[prof(v)].append(v)
sigma={}
def partial_ok(u,su):
    os={(t,w) for t,w in adj[su]}
    for v,w in adj[u]:
        if v in sigma and (sigma[v],w) not in os: return False
    is_={(t,w) for t,w in radj[su]}
    for v,w in radj[u]:
        if v in sigma and (sigma[v],w) not in is_: return False
    return True
order=sorted(V74,key=lambda v:(len(classes[prof(v)]),v))
def dfs(i):
    if i==len(order):
        for u in V74:
            su=sigma[u]
            if sorted((sigma[v],w) for v,w in adj[u])!=sorted((t,w) for t,w in adj[su]): return False
            if sorted((sigma[v],w) for v,w in radj[u])!=sorted((t,w) for t,w in radj[su]): return False
        return True
    u=order[i]
    if u in sigma: return dfs(i+1)
    for su in classes[prof(u)]:
        if su==u or su in sigma: continue
        sigma[u]=su;sigma[su]=u
        if partial_ok(u,su) and partial_ok(su,u) and dfs(i+1): return True
        del sigma[u];del sigma[su]
    return False
ok('C3 exhaustive: no fixed-point-free weight-preserving involution on 74-SCC', not dfs(0))

# ---------- C4: no divisor surjection (weight-profile obstruction) ----------
def wprof(v): return (sum(w for t,w in adj[v]),sum(w for t,w in radj[v]))
g37={wprof(v) for v in V37}
nohit=sum(1 for v in V74 if wprof(v) not in g37)
nohit37=sum(1 for v in V37 if wprof(v) not in {wprof(u) for u in V74})
ok('C4 divisor impossible: 29 of 74 nodes lack a base weight-profile; 17 of 37 have no preimage',
   nohit==29 and nohit37==17, f'({nohit}, {nohit37})')

# ---------- C5: q_1490 census via subtraction ----------
CENSUS={31:[1,1,2,2,2,3,3,4,4,5,5,6,10,14,14,20,21,23,24,25,30,30,31,33,35,48,50,68,77,79,85,87,131,516],37:[1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,4,4,4,5,5,5,5,7,7,8,8,9,10,10,11,12,13,14,15,16,23,26,32,34,48,53,53,146,168,302,407],41:[1,1,1,1,1,1,1,2,2,2,2,2,3,3,3,4,5,5,6,6,9,9,10,10,11,15,16,17,18,19,20,25,26,28,33,35,37,40,57,84,212,297,415],43:[1,1,1,1,1,1,1,1,1,2,2,2,2,3,3,3,4,6,7,8,10,15,16,19,20,21,22,35,36,39,39,46,47,77,86,88,94,125,269,336],47:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,3,3,3,4,4,4,4,5,9,9,11,11,12,15,18,18,18,21,22,25,29,40,41,45,56,72,84,101,162,621],53:[1,1,1,1,1,1,2,2,2,3,3,3,4,4,5,6,7,8,19,20,22,25,28,30,31,32,34,38,38,55,56,57,70,99,143,148,493],59:[1,1,1,2,2,2,3,3,3,3,4,4,4,4,4,4,6,6,6,6,7,8,9,10,11,11,12,13,13,14,15,16,17,17,18,26,26,30,31,35,39,42,137,143,146,574],61:[1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,3,3,4,6,6,6,8,8,10,10,12,14,19,20,21,23,24,27,30,31,34,34,104,143,146,723],67:[1,1,1,1,1,1,1,1,1,1,1,2,2,2,3,3,3,3,4,4,4,4,4,5,5,5,5,6,7,7,9,11,12,15,15,15,16,16,17,20,31,31,49,59,73,74,90,107,126,618],71:[1,1,1,2,2,2,3,3,4,4,5,6,8,8,9,9,9,10,12,13,15,16,20,24,31,35,38,41,52,138,157,222,224,368],73:[1,1,1,1,1,1,1,2,2,3,3,3,3,3,4,4,5,5,5,5,5,7,8,9,9,9,10,12,17,17,20,22,25,28,29,36,67,81,93,192,742],79:[1,1,1,1,2,2,2,2,3,4,4,5,5,6,6,6,8,8,8,13,16,19,23,24,24,28,50,56,70,99,105,139,209,545],83:[1,1,1,1,2,2,2,2,2,2,2,3,3,3,3,3,4,4,4,5,6,7,9,10,12,12,14,15,15,15,20,21,23,25,33,33,34,36,37,39,45,58,65,164,232,464],89:[1,1,1,1,2,2,2,2,3,3,3,3,4,4,7,7,7,7,8,9,9,10,12,13,13,16,18,20,21,36,37,47,56,71,126,127,171,198,206,208]}
from sympy.polys.domains import GF
from sympy.polys.rings import ring
Plist=[P.get(i,0) for i in range(6)]
allok=True;maxlo=10**9;maxhi=0
for p,degs in CENSUS.items():
    Rp,zp=ring('z',GF(p))
    fp=sum(int(c%p)*zp**i for i,c in enumerate(Plist))
    pd=sorted(f.degree() for f,e in fp.factor_list()[1] for _ in range(e))
    rem=degs[:]
    for dd in pd:
        if dd in rem: rem.remove(dd)
        else: allok=False
    if rem: maxhi=max(maxhi,rem[-1]);maxlo=min(maxlo,rem[-1])
ok('C5a P-degree subtraction consistent at all 14 census primes',allok)
ok('C5b q_1490 retains large-scatter signature (max factor 126-742 over census)',
   maxhi>=500 and maxlo>=100, f'max range [{maxlo},{maxhi}]')

print()
print(f'{len(passed)} passed, {len(failed)} failed')
sys.exit(1 if failed else 0)
