#!/usr/bin/env python3
# TETRAGHOST-EIGEN-ENGINE — is the ghost a FORCED eigen-engine, and does
# its forcing transfer to the oo-face?
#
# Finite side (the template): A4(L{2,4,6}) = the unminted twelve.
#   Every element has finite order k in {1,2,3}; as a permutation its
#   eigenvalues are k-th roots of unity — the spectrum is lattice-pinned
#   BY STRUCTURE (T^k = I forces the lattice), not by census.
#   That is the 2-face-style integrality law in eigen-form.
#
# Transfer (the test): on L_s, every measured kernel-landing is a ROOT
# OF UNITY — +1 (seats, odd cuspidals) and -1 (even cuspidals) — the
# ghost's own V4 phase lattice {0, 1/2}. The seat heights are
# irrational; if the claim is real, the LANDING phases must be exact
# (arg -> 0 or pi) while the heights stay free. And the two cardinal
# lattices should sit on the boundary read's own pole positions:
# sigma = 1/2 (the zeta(2s) pole itself) and sigma = 1/4 (halved).
import numpy as np, mpmath as mp
mp.mp.dps = 50

# ---------- the ghost: GL(3,2) over F2, find A4(L{2,4,6}) ----------
def mul(A, B):
    return [[(A[i][0]*B[0][j]^A[i][1]*B[1][j]^A[i][2]*B[2][j])&1
             for j in range(3)] for i in range(3)]
I3 = [[1,0,0],[0,1,0],[0,0,1]]
def key(A): return tuple(x for r in A for x in r)
G = []
for m in range(512):
    a, t = [[],[],[]], m
    for i in range(9):
        a[i//3].append(t & 1); t >>= 1
    det = (a[0][0]*(a[1][1]*a[2][2]^a[1][2]*a[2][1])
          ^a[0][1]*(a[1][0]*a[2][2]^a[1][2]*a[2][0])
          ^a[0][2]*(a[1][0]*a[2][1]^a[1][1]*a[2][0])) & 1
    if det: G.append(a)
gmap = {key(a): a for a in G}
def order(A):
    X, n = I3, 0
    while True:
        X = mul(X, A); n += 1
        if key(X) == key(I3): return n

def closure(a, b):
    S = {key(I3), key(a), key(b)}
    chg = True
    while chg:
        chg = False
        for ka in list(S):
            for kb in list(S):
                k = key(mul(gmap[ka], gmap[kb]))
                if k not in S:
                    S.add(k); chg = True
                    if len(S) > 12: return None
    return S if len(S) == 12 else None

subs = set()
for i in range(168):
    for j in range(i+1, 168):
        S = closure(G[i], G[j])
        if S: subs.add(tuple(sorted(S)))
A4s = [[gmap[k] for k in s] for s in subs]

# identify the ghost: its V4 fixes a LINE (the cell L{2,4,6})
def act(A, v):
    return [(A[0][0]*v[0]^A[0][1]*v[1]^A[0][2]*v[2])&1,
            (A[1][0]*v[0]^A[1][1]*v[1]^A[1][2]*v[2])&1,
            (A[2][0]*v[0]^A[2][1]*v[1]^A[2][2]*v[2])&1]
vOf = lambda x: [(x>>2)&1, (x>>1)&1, x&1]
vec = lambda v: v[0]*4 + v[1]*2 + v[2]

ghost = None
for S in A4s:
    v4 = [a for a in S if order(a) == 2]
    fixed = [p for p in range(1,8)
             if all(vec(act(e, vOf(p))) == p for e in v4)]
    if sorted(fixed) == [2,4,6]: ghost = S
assert ghost is not None, "ghost cell not found"

print("=" * 70)
print("E1 — the ghost's eigen-spectrum: roots of unity, order-forced")
print("     (permutation rep on the 8-register; eigenvalues of the")
print("      permutation matrix = cycles' roots of unity)")
def perm_mat(A):
    P = np.zeros((8, 8))
    for v in range(8):
        P[vec(act(A, vOf(v))), v] = 1.0
    return P
for A in sorted(ghost, key=order):
    o = order(A)
    ev = np.linalg.eigvals(perm_mat(A))
    phases = sorted(round(float(np.angle(l)) / (2*np.pi), 6) % 1.0
                    for l in ev)
    uni = all(abs(abs(l) - 1) < 1e-9 for l in ev)
    rat = all(min(p, 1-p) < 1e-6 or abs(p - 1/2) < 1e-6 or
              abs(p - 1/3) < 1e-6 or abs(p - 2/3) < 1e-6 for p in phases)
    print(f"  order {o}: phases (turns) {['%.3f'%p for p in phases]}"
          f"   all|lambda|=1: {uni}   rational: {rat}")

print()
print("=" * 70)
print("E2 — the phase-free census: +1 multiplicity = #ORBITS")
for A in sorted(ghost, key=order):
    P = perm_mat(A)
    n1 = int(round(sum(1 for l in np.linalg.eigvals(P)
                       if abs(l - 1) < 1e-9)))
    seen, cyc = set(), 0
    for v in range(8):
        if v in seen: continue
        cyc += 1
        w = v
        while w not in seen:
            seen.add(w); w = vec(act(A, vOf(w)))
    print(f"  order {order(A)}: eigenvalue +1 x{n1}   orbits {cyc}"
          f"   match: {n1 == cyc}")
print("  the phase-free channel counts ORBITS — the engine's +1 is")
print("  an integer invariant; only the identity is fully phase-free")

print()
print("=" * 70)
print("E3 — the ghost's landing lattice = V4 phases {0, 1/2}")
print("     +1 (phase-free) and -1 (phase-opposite): the two landing")
print("     types of the spectral line are the ghost's own eigenvalues")

# ---------- transfer: L_s side ----------
M = 60
nodes = np.concatenate([[0.0],
        0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)
cw = 1.0 / np.array(
    [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W / DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))
d0 = D[0, :]
e0 = np.zeros(nn); e0[0] = 1.0

def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def Lmat(s, NC=4000):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def Dz(s): return np.linalg.det(np.eye(nn) - Lmat(s))
gam1 = float(mp.zetazero(1).imag) / 2

print()
print("=" * 70)
print("E4 — the transfer test: are L_s's landings REAL (phase-free)")
print("     at every cardinal site?  nearest-eigenvalue phase vs NC")
print("     (roots of unity land on the real axis; a complex e^{itheta}")
print("      landing would kill the eigen-engine claim)")
sites = [(0.25 + 1j*gam1,        '+1', 'seat 1 (scattering)'),
         (0.5 + 1j*13.77975,     '+1', 'odd cuspidal 13.78'),
         (0.5 + 1j*9.5337,       '-1', 'even cuspidal 9.53')]
for s, tgt, name in sites:
    print(f"  {name}, target {tgt}:")
    for NC in [500, 2000, 4000]:
        ev = np.linalg.eigvals(Lmat(s, NC))
        l = ev[np.argmin(np.abs(ev - (1 if tgt=='+1' else -1)))]
        print(f"    NC={NC}: lambda = {l.real:.6f}{l.imag:+.6f}i   "
              f"|lambda-({tgt})| = {abs(l-(1 if tgt=='+1' else -1)):.2e}   "
              f"Im(lambda) = {l.imag:.2e}")

print()
print("=" * 70)
print("E5 — the pole census: where does the boundary read blow up?")
print("     zeta(2s,z+1) pole at s=1/2; resummation family s=(1-j)/2")
for sg in np.arange(-1.2, 0.55, 0.05):
    v = abs(Dz(sg))
    bar = '*' * min(60, int(np.log10(v + 1) * 8)) if v > 1 else ''
    print(f"  s = {sg:+.2f}: |D| = {v:10.3e}  {bar}")
print("  expected blowups: s = 1/2 (zeta pole), s = 0, -1/2, -1")
print("  (the (1-j)/2 resummation family)")
