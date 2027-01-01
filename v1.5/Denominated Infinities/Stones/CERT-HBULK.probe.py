# CERT-HBULK — certified interval certificate for `hInv`:
#
#     det(1 − cardinalB (1/2)) ≠ 0       (the N=4000 bulk at the real seat)
#
# Method (Rump verification): enclose every entry of A := 1 − B(1/2)
# in outward-rounded REAL intervals (mpmath iv), take a high-precision
# approximate inverse R (mp at dps 150 — uncertified), then verify in
# interval arithmetic   ‖I − A·R‖∞ < 1   — this PROVES A invertible.
#
# At s = 1/2 the exponent −2s = −1 is REAL: every entry of B is real,
# so plain iv.mpf suffices (no complex balls needed).
#
# Conventions = the LEAN object: nodes z_j = (1+cos(π(j−½)/60))/2,
# cw_j = 1/∏_{k≠j}(z_j−z_k), diffMat, interpCoef, bulkR, and the
# orbit range n ∈ Icc 1 4000 (the Lean Finset — one more term than
# the probes' arange(1,4000)).
import mpmath as mp
from mpmath import iv, mpf, mpc
import sys

DLOW = int(sys.argv[1]) if len(sys.argv) > 1 else 50
iv.dps = DLOW          # interval (certified) working precision
mp.mp.dps = 150        # approximate-inverse precision (uncertified)

M = 60
NN = M + 1
NMAX = 4000            # Lean's orbitN, Icc 1 4000

# ---------- iv-enclosed nodes ----------
ziv = [iv.mpf(0)]
for j in range(1, NN):
    ziv.append((1 + iv.cos(iv.pi * (iv.mpf(j) - iv.mpf('0.5')) / M)) / 2)

# ---------- cw_j = 1/∏_{k≠j}(z_j − z_k) ----------
cwiv = []
for j in range(NN):
    p = iv.mpf(1)
    for k in range(NN):
        if k != j:
            p *= (ziv[j] - ziv[k])
    cwiv.append(1 / p)

# ---------- d0 = row 0 of the differentiation matrix ----------
d0iv = []
s0 = iv.mpf(0)
for j in range(1, NN):
    d0iv.append((cwiv[j] / cwiv[0]) / (ziv[0] - ziv[j]))
    s0 += d0iv[-1]
d0iv.insert(0, -s0)

e0iv = [iv.mpf(1)] + [iv.mpf(0)] * M

# ---------- entries of B(1/2):  B[i,j] = Σ_{n=1}^{4000} (z_i+n)⁻¹·R_i[n,j]
import pickle, os
CACHE = f'cert-hbulk-B{DLOW}.pkl'
if os.path.exists(CACHE):
    B = [[iv.mpf([a, b]) for (a, b) in row]
         for row in pickle.load(open(CACHE, 'rb'))]
    print('loaded B cache')
else:
    B = [[iv.mpf(0) for _ in range(NN)] for _ in range(NN)]
    for i in range(NN):
        zi = ziv[i]
        Racc = [iv.mpf(0) for _ in range(NN)]
        for n in range(1, NMAX + 1):
            x = zi + n
            y = 1 / x                # orbit point (interval)
            Arow = [cwiv[j] / (y - ziv[j]) for j in range(NN)]
            S = iv.mpf(0)
            for a in Arow:
                S += a
            w = y                    # (z_i+n)^{-1} = y at s = 1/2
            for j in range(NN):
                cj = Arow[j] / S
                Rij = cj - e0iv[j] - y * d0iv[j]
                Racc[j] += w * Rij
        B[i] = Racc
        if i % 10 == 0:
            print(f'  [rows] i={i} done', flush=True)
    pickle.dump([[(x.a, x.b) for x in row] for row in B],
                open(CACHE, 'wb'))

# ---------- A = 1 − B (interval matrix) ----------
Aiv = [[(iv.mpf(1) if i == j else iv.mpf(0)) - B[i][j]
        for j in range(NN)] for i in range(NN)]

# ---------- approximate inverse R in mp ----------
Amp = [[(mpf(B[i][j].a) + mpf(B[i][j].b)) / 2 for j in range(NN)] for i in range(NN)]
Imat = [[mpf(1) if i == j else mpf(0) for j in range(NN)] for i in range(NN)]
A_mp = [[Imat[i][j] - Amp[i][j] for j in range(NN)] for i in range(NN)]
Rmp = mp.inverse(mp.matrix(A_mp))

Riv = [[iv.mpf(Rmp[i, j]) for j in range(NN)] for i in range(NN)]

# ---------- residual  ‖I − A·R‖∞  in iv ----------
res_rows = []
for i in range(NN):
    srow = iv.mpf(0)
    for j in range(NN):
        e = (iv.mpf(1) if i == j else iv.mpf(0))
        acc = iv.mpf(0)
        for k in range(NN):
            acc += Aiv[i][k] * Riv[k][j]
        e = e - acc
        srow += abs(e)
    res_rows.append(srow)

residual = max(r.b for r in res_rows)
print(f'iv.dps = {DLOW}')
print(f'‖I − A·R‖∞  ≤  {mp.nstr(residual, 12)}')
print('CERTIFIED: det(1 − B(1/2)) ≠ 0' if residual < 1 else
      'CERT FAILED — raise precision')
# extra info: interval det via mp for reference
print(f'reference |det| ≈ {mp.nstr(abs(mp.det(mp.matrix(A_mp))), 8)}')
