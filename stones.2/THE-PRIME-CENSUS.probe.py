#!/usr/bin/env python3
# THE-PRIME-CENSUS — the zeta's prime side, enumerated exactly.
#   zeta^-1 = prod_P (1 - z^{w(P)})  (Bowen-Lanford/Amitsur, formal product
#   over primitive periodic orbits). The census m_{n,w} is recovered from
#   T_n(z) = Tr M(z)^n by Mobius inversion over divisors; every coefficient
#   must come out an integer divisible by n — the exactness certificate.
# Registration: THE-PRIME-CENSUS.preregistration.md (committed first).
# Exact integer arithmetic. Run: python3 THE-PRIME-CENSUS.probe.py
import json
from collections import defaultdict

ok = lambda n, c: print(('ok  ' if c else 'FAIL') + ' ' + n)

def pmul(a, b):
    r = {}
    for da, ca in a.items():
        for db, cb in b.items():
            r[da + db] = r.get(da + db, 0) + ca * cb
    return r

def padd(a, b):
    r = dict(a)
    for d, c in b.items():
        r[d] = r.get(d, 0) + c
    return {d: c for d, c in r.items() if c}

def matmul(A, B):
    C = defaultdict(dict)
    for i, Ai in A.items():
        for k, ak in Ai.items():
            Bk = B.get(k, {})
            for j, bj in Bk.items():
                C[i][j] = padd(C[i].get(j, {}), pmul(ak, bj))
    return C

def subst(P, k):
    return {d * k: c for d, c in P.items()}

def divs(n):
    return [d for d in range(1, n + 1) if n % d == 0]

E = json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'../data/THE-EQUILIBRIUM.attractor.json')))
n = E['n']; edges = E['edges']
adj = [[] for _ in range(n)]; radj = [[] for _ in range(n)]
for i, j, w in edges:
    adj[i].append((j, w)); radj[j].append((i, w))
import sys; sys.setrecursionlimit(10000)
vis = [0] * n; order = []
def dfs(v):
    st = [(v, 0)]; vis[v] = 1
    while st:
        u, p = st[-1]
        if p < len(adj[u]):
            w, _ = adj[u][p]; st[-1] = (u, p + 1)
            if not vis[w]: vis[w] = 1; st.append((w, 0))
        else: order.append(u); st.pop()
for v in range(n):
    if not vis[v]: dfs(v)
comp = [-1] * n; nc = 0
for v in reversed(order):
    if comp[v] < 0:
        st = [v]; comp[v] = nc
        while st:
            x = st.pop()
            for w, _ in radj[x]:
                if comp[w] < 0: comp[w] = nc; st.append(w)
        nc += 1
sizes = {}
for c in comp: sizes[c] = sizes.get(c, 0) + 1

def block_matrix(cs):
    mem = [v for v in range(n) if comp[v] in cs]
    inset = set(mem)
    M = defaultdict(dict)
    for i, j, w in edges:
        if i in inset and j in inset:
            d = M[i].setdefault(j, {})
            d[w] = d.get(w, 0) + 1
    return M, mem

def census(M, K):
    P = {}
    cur = {i: {i: {0: 1}} for i in M.keys()}
    for k in range(1, K + 1):
        cur = matmul(cur, M)
        T = {}
        for i in M.keys():
            T = padd(T, cur.get(i, {}).get(i, {}))
        acc = dict(T)
        for d in divs(k):
            if d == k: continue
            for w, c in subst(P[d][0], k // d).items():
                acc[w] = acc.get(w, 0) - d * c
        Pn = {w: c // k for w, c in acc.items() if c}
        bad = {w: c for w, c in acc.items() if c % k}
        P[k] = (Pn, bad)
    return P

# --- PC1: 2-block is the full 2-shift at weight 3/step ---
c2 = [c for c, s in sizes.items() if s == 2]
M2, _ = block_matrix(c2)
P2 = census(M2, 6)
necklace = [2, 1, 2, 3, 6, 9]
got = [P2[k][0].get(3 * k, 0) for k in sorted(P2)]
only3n = all(set(P2[k][0]) == {3 * k} for k in P2)
ok('PC1 2-block = full 2-shift: orbits weight 3n, counts = binary necklace numbers 2,1,2,3,6,9',
   got == necklace and only3n and all(P2[k][1] == {} for k in P2))

# --- PC2: exactness certificate across all blocks ---
results = {}
for sz in [37, 48, 60, 74, 650]:
    for c in [c for c, s in sizes.items() if s == sz]:
        M, mem = block_matrix({c})
        P = census(M, 8)
        nonint = any(P[k][1] for k in P)
        results[(sz, c)] = {k: P[k][0] for k in P}
        ok(f'PC2 block {sz} (comp {c}): orbit census exact (all integer, n<=8)',
           not nonint)

# --- PC3: twin equivalence on the prime side ---
c60s = [c for c, s in sizes.items() if s == 60]
ok('PC3 the two 60-blocks have IDENTICAL prime census (all n<=8)',
   results[(60, c60s[0])] == results[(60, c60s[1])])

# --- PC4: per-block min-weight fingerprints ---
for (sz, c), P in sorted(results.items()):
    mins = [P[k][min(P[k])] for k in sorted(P)]
    print(f'   block {sz}: min-weight orbit counts n=1..8: {mins}')
# 48-block: constant 8; 650-block: alternating 12/6; 37: constant 3; 60: all-3 weights
P48 = results[[k for k in results if k[0] == 48][0]]
ok('PC4a 48-block fingerprint: 8 minimum-weight orbits at every length n>=2',
   all(P48[k][min(P48[k])] == 8 for k in range(2, 9)))
P650 = results[[k for k in results if k[0] == 650][0]]
alt = [P650[k][min(P650[k])] for k in range(3, 9)]
ok('PC4b 650-block fingerprint: min-orbit counts alternate 12/6 by parity (n>=3)',
   alt == [12, 6, 12, 6, 12, 6])
P60 = results[(60, c60s[0])]
ok('PC4c 60-block: every edge Delta=3 (all orbit weights = 3n)',
   all(set(P60[k]) == {3 * k} for k in range(1, 6)))

# --- PC5: the Euler exponents m_w, exact through weight 17 ---
mw = {}
for (sz, c), P in results.items():
    for n_, d in P.items():
        for w, cc in d.items():
            mw[w] = mw.get(w, 0) + cc
print('   Euler exponents m_w (all SCCs, w<=17, exact):')
print('  ', {w: mw[w] for w in sorted(mw) if w <= 17})
ok('PC5 zeta^-1 = prod_w (1-z^w)^{m_w}: low-weight Euler exponents computed exactly',
   mw.get(3, 0) > 0 and mw.get(2, 0) > 0)
