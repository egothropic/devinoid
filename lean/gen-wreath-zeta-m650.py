#!/usr/bin/env python3
"""Regenerate Naturalpi/WreathZetaM650.lean —
the 650-node bulk SCC's internal edges (packed i*384 + j*8 + delta) plus
the two integer Collatz-Wielandt witness vectors for the pole certificate
(THE-650-POLE): Perron approximants scaled by 10^18 at the two bracket
endpoints. The CW bounds are exact for ANY positive vector — these are
witnesses, not trusted data. Kosaraju mirrors THE-EULER-FACTORS."""
import json

E = json.load(open(os.path.join(os.path.dirname(__file__),'..','data','THE-EQUILIBRIUM.attractor.json')))
n, edges = E['n'], E['edges']
adj = [[] for _ in range(n)]; radj = [[] for _ in range(n)]
for a, b, w in edges:
    adj[a].append(b); radj[b].append(a)
seen1 = bytearray(n); order = []
for s in range(n):
    if seen1[s]: continue
    st = [[s, 0]]; seen1[s] = 1
    while st:
        top = st[-1]; u = top[0]
        if top[1] < len(adj[u]):
            v = adj[u][top[1]]; top[1] += 1
            if not seen1[v]: seen1[v] = 1; st.append([v, 0])
        else: order.append(u); st.pop()
comp = [-1]*n; ncomp = 0
for u in reversed(order):
    if comp[u] < 0:
        comp[u] = ncomp; st = [u]
        while st:
            x = st.pop()
            for v in radj[x]:
                if comp[v] < 0: comp[v] = ncomp; st.append(v)
        ncomp += 1
sizes = {}
for c in comp: sizes[c] = sizes.get(c, 0) + 1
c650 = [c for c, s in sizes.items() if s == 650]
assert len(c650) == 1; c650 = c650[0]
idx = [i for i in range(n) if comp[i] == c650]
pos = {v: k for k, v in enumerate(idx)}
be = [(a, b, w) for a, b, w in edges if comp[a] == c650 and comp[b] == c650]
packed = sorted(pos[a]*6500 + pos[b]*10 + w for a, b, w in be)
assert all(e % 10 >= 2 for e in packed)

# float Perron approximant at a rational z (hint only — exactness is
# carried by the integer CW check, not the witness)
def perron_vec(zf, iters=20000):
    pw = [zf**k for k in range(7)]
    x = [1.0]*650
    for _ in range(iters):
        y = [0.0]*650
        for a, b, w in be:
            y[pos[b]] += x[pos[a]] * pw[w]
        s = sum(v*v for v in y) ** 0.5
        x = [v/s for v in y]
    return x

SCALE = 10**18
def witness(p, q):
    x = perron_vec(p/q)
    return [max(1, round(v*SCALE)) for v in x]

vLo = witness(4883732, 10**7)
vHi = witness(4883733, 10**7)

# self-check: the exact CW inequalities must hold (same check the Lean
# theorems run) before we write them out
def cw(p, q, X):
    # verify on the PACKED data — decoding must match the Lean consumer
    pw = [p**k for k in range(10)]
    qpw = [q**(6-k) for k in range(10)]
    Y = [0]*650
    for e in packed:
        i, j, w = e//6500, (e%6500)//10, e%10
        Y[j] += X[i] * pw[w] * qpw[w]
    q6 = q**6
    return [Y[j] - X[j]*q6 for j in range(650)]

assert all(d < 0 for d in cw(4883732, 10**7, vLo)), "lo witness fails"
assert all(d > 0 for d in cw(4883733, 10**7, vHi)), "hi witness fails"

fmt = lambda a: '#[' + ','.join(map(str, a)) + ']'
out = f"""-- GENERATED from THE-EQUILIBRIUM.attractor.json — DO NOT EDIT.
-- Regenerate: gen-wreath-zeta-m650.py.  The 650-node bulk SCC's internal
-- edges, packed i*6500 + j*10 + delta (i,j < 650), plus the two integer
-- Collatz-Wielandt witness vectors for THE-650-POLE's certificate
-- (Perron approximants scaled by 10^18; CW bounds are exact for ANY
-- positive vector — witnesses, not trusted data).
-- SCC component {c650} of the 940-type attractor condensation.

set_option maxHeartbeats 0
set_option maxRecDepth 50000

def m650edges : Array Nat := {fmt(packed)}

def m650witLo : Array Int := {fmt(vLo)}

def m650witHi : Array Int := {fmt(vHi)}
"""
open(os.path.join(os.path.dirname(__file__),'Naturalpi','WreathZetaM650.lean'), 'w').write(out)
import os
print(f"component {c650}: 650 nodes, {len(packed)} edges, "
      f"{os.path.getsize(os.path.join(os.path.dirname(__file__),'Naturalpi','WreathZetaM650.lean'))} bytes "
      "-> WreathZetaM650.lean (witnesses self-checked)")
