# STP-MINOR — the analytic certificate for ker B ⊆ span{1,z}.
#
# The moment matrix  A_{i,k} = ζ(2s+k, z_i+1) − ζ(2s+k, z_i+N+1), k=2..60,
# is (up to nonzero column scalings Γ(2s+k)) a MULTI-MEASURE MOMENT MATRIX:
#
#   A_{i,k} = (1/Γ(2s+k)) ∫₀^∞ t^k · w_s(t)·e^{−z_i t}·(1−e^{−Nt}) dt,
#   w_s(t) = t^{2s−1} e^{−t} / (1 − e^{−t}).
#
# Andréief: for rows I = {i_1<…<i_59} (z decreasing) —
#
#   det A_I = (∏_k 1/Γ(2s+k)) · ∫_{t₁<…<t_59}  Vand(t)·∏tₘ²
#             · det[e^{−z_{i_m} t_j}] · ∏_m w_s(tₘ)(1−e^{−N tₘ}) dt
#
# For REAL s the integrand is strictly ONE-SIGNED: w_s>0, 1−e^{−Nt}>0,
# Vand>0 on the chamber, and e^{−zt} is strictly totally positive.
# ⟹ det A_I ≠ 0 for EVERY real s>0, EVERY N — uniform certificate.
#
# This probe verifies: (1) the integral representation of A,
# (2) Andréief on a 3×3 minor (t=u² quadrature — kills the t^{2s} kink),
# (3) sign-definiteness of det[e^{−z_i t_j}],
# (4) the 59×59 minor det — high-precision sign-stability check,
# (5) N-uniformity, (6) complex-s discreteness scan.
import numpy as np
import mpmath as mp

exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
M, N = 60, ns_[-1]
z = nodes
mp.mp.dps = 60

def A_entry(s, i, k, ncut=N):
    w_ = 2*s + k
    return mp.zeta(w_, z[i]+1) - mp.zeta(w_, z[i]+ncut+1)

def A_entry_int(s, i, k, ncut=N):
    ws = lambda t: t**(2*s-1) * mp.e**(-t) / (1 - mp.e**(-t)) \
        * mp.e**(-z[i]*t) * (1 - mp.e**(-ncut*t))
    val = mp.quad(lambda t: t**k * ws(t), [0, mp.inf])
    return val / mp.gamma(2*s+k)

print("="*70)
print("(1) Integral representation  A_{i,k} = (1/Γ)∫ t^k w_s e^{-z_i t}(1−e^{−Nt})")
print("="*70)
s = mp.mpf('0.25')
for (i, k) in [(1, 2), (30, 5), (59, 10)]:
    a = A_entry(s, i, k); b = A_entry_int(s, i, k)
    print(f"  i={i} k={k}:  ζ-form {mp.nstr(a, 12)}")
    print(f"            ∫-form {mp.nstr(b, 12)}   rel Δ {mp.nstr(abs(a-b)/abs(a), 3)}")

print()
print("="*70)
print("(2) Andréief on a 3×3 minor — det A_I vs chamber integral")
print("    (t = u² substitution: integrand becomes smooth at 0)")
print("="*70)
II, KK = [1, 2, 3], [2, 3, 4]
Am = mp.matrix(3, 3)
for a_, i in enumerate(II):
    for b_, k in enumerate(KK):
        Am[a_, b_] = A_entry(s, i, k)
detA = mp.det(Am)
gam_prod = mp.fprod([mp.gamma(2*s+k) for k in KK])

# t = u²  ⟹  w_s(t)dt = 2 e^{−u²}/(1−e^{−u²}) du   (for 2s = 1/2; general:
# 2 u^{4s−1} e^{−u²}/(1−e^{−u²}) du — smooth for s>0 once multiplied by t^k)
GL = np.polynomial.laguerre.laggauss(48)
un = [mp.mpf(str(v)) for v in GL[0]]
wn = [mp.mpf(str(v)) * mp.e**mp.mpf(str(v)) for v in GL[1]]
def ws_u(u):   # w_s(u²)·dt/du = 2 u^{4s−1} e^{−u²}/(1−e^{−u²})
    if u == 0:
        return mp.mpf('2')  # limit: 2u^{4s−1}·u^{-2}·u = 2u^{4s−2}→0 for s>.25;
                            # at s=.25 → 2/(1−e^{−u²})·u^{-2}·u² → 2? use t-power:
        # for safety we never hit u=0 (Laguerre nodes > 0)
    return 2 * u**(4*s-1) * mp.e**(-u*u) / (1 - mp.e**(-u*u))
ISUM = mp.mpf('0')
for u1i in range(48):
    for u2i in range(48):
        for u3i in range(48):
            uu = [un[u1i], un[u1i]+un[u2i], un[u1i]+un[u2i]+un[u3i]]
            tt = [u*u for u in uu]
            Vand = (tt[1]-tt[0])*(tt[2]-tt[0])*(tt[2]-tt[1])
            t2 = tt[0]**2 * tt[1]**2 * tt[2]**2
            detE = mp.det(mp.matrix([[mp.e**(-z[II[a_]]*tt[b_])
                                      for b_ in range(3)] for a_ in range(3)]))
            # Jacobian: ∏ 2u  folded into ws_u via dt/du = 2u  — included above
            wprod = ws_u(uu[0])*ws_u(uu[1])*ws_u(uu[2])
            ISUM += (wn[u1i]*wn[u2i]*wn[u3i]) * Vand*t2*detE*wprod
detA_int = ISUM / gam_prod
print(f"  det A_I (direct)   : {mp.nstr(detA, 15)}")
print(f"  det A_I (Andréief) : {mp.nstr(detA_int, 15)}")
print(f"  rel Δ = {mp.nstr(abs(detA-detA_int)/abs(detA), 3)}")
print(f"  sign(direct) = {mp.sign(detA)},  sign(integral) = {mp.sign(detA_int)}")

print()
print("="*70)
print("(3) Sign-definiteness of det[e^{−z_i t_j}] on the sorted chamber")
print("="*70)
rng = np.random.default_rng(7)
for n_, IIr in [(3, [1, 2, 3]), (6, [1, 2, 3, 4, 5, 6])]:
    signs = set()
    for _ in range(300):
        tt = np.sort(rng.random(n_) * 20)
        Em = np.array([[np.exp(-z[i]*tj) for tj in tt] for i in IIr])
        signs.add(np.sign(np.linalg.det(Em)))
    print(f"  {n_}×{n_}, 300 random chamber pts: det signs = {signs}  (one-signed)")

print()
print("="*70)
print("(4) 59×59 minor det — PRECISION-STABILITY check (det ~ 1e-1500:")
print("    sign is reliable only if stable across dps)")
print("="*70)
def minor_det(s, ncut, rows, ks, dps):
    mp.mp.dps = dps
    Am = mp.matrix(len(rows), len(ks))
    for a_, i in enumerate(rows):
        for b_, k in enumerate(ks):
            Am[a_, b_] = A_entry(s, i, k, ncut)
    return mp.det(Am)
s = mp.mpf('0.25')
R59 = list(range(1, 60)); K59 = list(range(2, 61))
for dps in [120, 300]:
    d = minor_det(s, N, R59, K59, dps)
    print(f"  s=0.25 N={N} dps={dps}:  det = {mp.nstr(d, 6)}   sign {mp.sign(d)}")

print()
print("="*70)
print("(5) N-uniformity — 6×6 minor (accurately computable) across N")
print("="*70)
mp.mp.dps = 120
R6 = list(range(1, 7)); K6 = list(range(2, 8))
for nc in [50, 100, 500, 1000, N]:
    d = minor_det(mp.mpf('0.25'), nc, R6, K6, 120)
    print(f"  N={nc}:  det = {mp.nstr(d, 8)}   sign {mp.sign(d)}")
print("  and real-s sweep at N=4000:")
for sv in ['0.05', '0.15', '0.25', '0.35', '0.49']:
    d = minor_det(mp.mpf(sv), N, R6, K6, 120)
    print(f"  s={sv}:  det = {mp.nstr(d, 8)}   sign {mp.sign(d)}")

print()
print("="*70)
print("(6) Complex-s discreteness — |det| over the window strip (3×3)")
print("="*70)
mp.mp.dps = 60
def minor3(s):
    Am = mp.matrix(3, 3)
    for a_, i in enumerate(II):
        for b_, k in enumerate(KK):
            Am[a_, b_] = A_entry(s, i, k)
    return mp.det(Am)
minv = mp.inf
for sg in np.linspace(0.05, 0.49, 15):
    for tg in np.linspace(0, 30, 31):
        v = abs(minor3(mp.mpc(sg, tg)))
        minv = min(minv, v)
print(f"  min |det(3×3 minor)| over σ∈[.05,.49]×t∈[0,30]: {mp.nstr(minv, 4)}")
