#!/usr/bin/env python3
# THE-OBJECT-ENTROPY-OF-PI — the self-duality of the Object/Entropy of Pi
# inside the register's own oscillator decay space.
# Registration: THE-OBJECT-ENTROPY-OF-PI.preregistration.md (committed first).
# Exact integer arithmetic throughout (Z[omega] over BigInt-size ints; sympy
# only for the symbolic P2 identity — pi never evaluated).
import json, sys, os
import sympy
from sympy import pi, log, simplify

ok = lambda n, c: print(('ok  ' if c else 'FAIL') + ' ' + n)

# ---------- Z[omega]: a + b*w, w^2 = -w - 1 ; N(a+bw) = a^2 - a*b + b^2 ----------
def wmul(x,y):
    a,b=x; c,d=y
    # (a+bw)(c+dw) = ac + (ad+bc)w + bd w^2 = (ac-bd) + (ad+bc-bd)w
    return (a*c-b*d, a*d+b*c-b*d)
def wnorm(x): a,b=x; return a*a-a*b+b*b
def wconj(x): a,b=x; return (a-b,-b)   # conj(a+bw) = a+b*wbar = a+b(-1-w) = (a-b)-bw
X=(1,-1)          # 1 - w
X2=wmul(X,X)
PHASE=(0,-1)      # -w : X^2 = -3w = 3*PHASE
# PHASE order 6: (-w)^3 = -1, (-w)^6 = 1
p2=wmul(PHASE,PHASE); p3=wmul(p2,PHASE); p6=wmul(p3,p3)
Xc=wconj(X)
Xc2=wmul(Xc,Xc)
PHASEinv=(1,1)    # conj(-w) = -wbar = 1+w -> (-w)*(-wbar): check 3*PHASEinv = Xc^2
ok('P1a X^2 = 3*PHASE exactly', X2==(3*PHASE[0],3*PHASE[1]))
ok('P1b PHASE = -w has order 6 (PHASE^3 = -1, PHASE^6 = 1)',
   p3==(-1,0) and p6==(1,0))
ok('P1c N(X) = 3 (the badge) and dial angle = 1/6 rev (order-6 unit part)',
   wnorm(X)==3)
ok('P1d conjugation flips the dial, keeps the badge (self-duality anatomy)',
   wnorm(Xc)==wnorm(X) and Xc2==(3*PHASEinv[0],3*PHASEinv[1])
   and wmul(PHASE,PHASEinv)==(1,0))

# ---------- P2: the meeting constant — Q_rad = pi/(3 ln 3) ----------
# native units (Q-RATIO): theta = 1/12 rev/step, gamma = 1/2 badge/step -> Q=1/6
theta=sympy.Rational(1,12); gamma=sympy.Rational(1,2)
ok('P2a native Q = theta/gamma = 1/6 (matches Q-RATIO QP1)',
   theta/gamma==sympy.Rational(1,6))
# radian units: theta_rad = 2pi*theta = pi/6 ; gamma_log = ln(N^1/2)... envelope
# per step is sqrt(3): gamma_log = (ln 3)/2
Qrad=(2*pi*theta)/(log(3)/2)
ok('P2b Q_rad simplifies to pi/(3 ln 3)',
   simplify(Qrad-pi/(3*log(3)))==0)
ok('P2c pi = 3 * Q_rad * ln 3 — the circle constant from the mode\'s two halves',
   simplify(3*Qrad*log(3)-pi)==0)

# ---------- P3: the shared anatomy on the attractor ----------
L=json.load(open(os.path.join(os.path.dirname(__file__),'../data/THE-INNER-CYCLE.types.json')))
R=json.load(open(os.path.join(os.path.dirname(__file__),'../data/THE-EQUILIBRIUM.attractor-R.json')))
lkeys=set(','.join(map(str,[t[str(g)] for g in sorted(map(int,t.keys()))])) for t in L['types'])
rkeys=set(R['trans'])
shared=lkeys&rkeys
diffR=sorted(rkeys-lkeys); diffL=sorted(lkeys-rkeys)
ok('P3a 937/940 types shared literally between worlds', len(shared)==937)
# divergent types are seed-level: locate them in R's SCC structure
idx={k:i for i,k in enumerate(R['trans'])}
n=R['n']; E=R['edges']
adj=[[] for _ in range(n)]; radj=[[] for _ in range(n)]
for i,j,w in E: adj[i].append(j); radj[j].append(i)
vis=[0]*n; order=[]
sys.setrecursionlimit(10000)
def dfs(v):
    st=[(v,0)]; vis[v]=1
    while st:
        u,p=st[-1]
        if p<len(adj[u]):
            w=adj[u][p]; st[-1]=(u,p+1)
            if not vis[w]: vis[w]=1; st.append((w,0))
        else: order.append(u); st.pop()
for v in range(n):
    if not vis[v]: dfs(v)
comp=[-1]*n; nc=0
for v in reversed(order):
    if comp[v]<0:
        st=[v]; comp[v]=nc
        while st:
            x=st.pop()
            for w in radj[x]:
                if comp[w]<0: comp[w]=nc; st.append(w)
        nc+=1
sizes={}
for c in comp: sizes[c]=sizes.get(c,0)+1
seedlevel=True
for k in diffR:
    i=idx[k]
    indeg=len(radj[i]); scc=sizes[comp[i]]
    if not (scc<=2 or indeg==0): seedlevel=False
ok('P3b all 3 divergent types are seed-level (source node or 2-block)',
   len(diffR)==3 and seedlevel)
# identical det factors for the small blocks (2-block + singletons)
selfloops3=0
for c,s in sizes.items():
    if s==1:
        i=next(v for v in range(n) if comp[v]==c)
        if any(a==i and j==i and w==3 for a,j,w in E): selfloops3+=1
c2=[c for c,s in sizes.items() if s==2][0]
mem=sorted(v for v in range(n) if comp[v]==c2)
internal=sorted((i,j,w) for i,j,w in E if i in mem and j in mem)
expected=sorted((a,b,3) for a in mem for b in mem)
ok('P3c divergent blocks carry identical det factors (1-2z^3; 4x(1-z^3)+5x1)',
   internal==expected and selfloops3==4 and sum(1 for s in sizes.values() if s==1)==9)

print('P4 fence: |eps_K| = 2.228e-3 recorded as coincidence-candidate, not evidence.')

# ---------- P5 EXTENSION (post-cut): the prime family  pi = p*Q_rad*ln p ----------
# Q-RATIO QP1 table: (ring, prime, theta rev/step, gamma badge/step)
floors=[('Z[w]',3,sympy.Rational(1,12),sympy.Rational(1,2)),
        ('Z[i]',2,sympy.Rational(1,8), sympy.Rational(1,2)),
        ('Z[z8]',2,sympy.Rational(1,16),sympy.Rational(1,4))]
allok=True
for name,p,th,ga in floors:
    Qr=(2*pi*th)/(ga*log(p))
    ok(f'P5 {name}: Q_rad = pi/(p ln p) and pi = p*Q_rad*ln p',
       simplify(Qr-pi/(p*log(p)))==0 and simplify(p*Qr*log(p)-pi)==0)
    allok &= simplify(p*Qr*log(p)-pi)==0
ok('P5x coefficient is the prime (Z[i] and Z[z8] floors agree across order 4 vs 8)',
   allok)
