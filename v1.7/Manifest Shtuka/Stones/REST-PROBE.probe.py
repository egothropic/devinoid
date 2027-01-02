# REST-PROBE — is the remainder classical or novel?
#
# A. Tail law: does the det-zero/det drift exponent equal the
#    regularized-tail estimate N^{-(2 sigma+1)}, or is it the
#    corpus's universal N^{-3/2}?  (sigma-dependence decides.)
# B. The FE shadow: does det(1-L) have zeros at s = 1 - rho/2
#    (Re = 3/4) — the OTHER side of the Selberg functional
#    equation?  And does zeta(2s-1) live in det(1+L)?
# C. The M11 read: scalar resolvent contractions e0^T S b,
#    d0^T S a, d0^T S b vs their closed forms — the criterion
#    Mayer never wrote.
# D. Q-minima scan on Re=1/2 — are ALL of Q's line-zeros the
#    even-Maass list, or are there unnumbered passengers?

import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
mp.mp.dps = 30

NMAX = 1602
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))
R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)

def parts(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    B = np.einsum('in,inj->ij', w, R_max[:, :NC, :])
    a = zeta_h(2 * s); b = zeta_h(2 * s + 1)
    L = B + np.outer(a, e0) + np.outer(b, d0)
    return B, a, b, L

print("== A. convergence exponent vs sigma (successive-difference ratios) ==")
print("prediction: regularized tail -> exponent 2*sigma+1; corpus rate -> 3/2")
for s in [0.10+5j, 0.20+8j, 0.30+12j, 0.40+9j, 0.25+7.0674j]:
    ds = []
    for NC in [200, 400, 800, 1600]:
        _,_,_,L = parts(s, NC)
        ds.append(np.linalg.det(EYE - L))
    d = np.diff(np.abs(ds))
    # p such that successive diffs ~ N^{-p}: p = -log2(d2/d1) approx
    ps = [-np.log2(d[i+1]/d[i]) if d[i] > 0 and d[i+1] > 0 else float('nan')
          for i in range(len(d)-1)]
    print(f"s={s}: |det| NC200-1600 = {np.round(np.abs(ds),4)}")
    print(f"   diffs={np.round(d,6)}  exponents={np.round(ps,2)}  2sig+1={2*s.real+1:.1f}")

print("\n== B. the FE shadow: zeros at s = 1 - rho/2 (Re=3/4)? ==")
seats = [7.067436, 10.50453, 12.51096, 14.67257, 16.68510, 18.65524]
for t in seats:
    s = 0.75 - 1j*t   # 1 - rho/2 for rho = 1/2 + 2it
    _,_,_,L = parts(s, NC := 1600)
    print(f"s=0.75-{t:.3f}i: |det(1-L)|={abs(np.linalg.det(EYE-L)):.4e}", end='')
    print(f"   |det(1+L)|={abs(np.linalg.det(EYE+L)):.4e}")
# off points
for tim in [9.0, 13.0, 17.0]:
    s = 0.75 - 1j*tim
    _,_,_,L = parts(s, 1600)
    print(f"s=0.75-{tim:.1f}i (off): |det(1-L)|={abs(np.linalg.det(EYE-L)):.4e}")

print("\n== C. the M11 read — resolvent contractions vs closed forms ==")
for s in [0.4, 0.3+7j, 0.25+10j]:
    B, a, b, L = parts(s, 1600)
    S = np.linalg.solve(EYE - B, EYE)
    m11 = e0 @ S @ a
    e0Sb = e0 @ S @ b
    d0Sa = d0 @ S @ a
    d0Sb = d0 @ S @ b
    print(f"s={s}:")
    print(f"   M11 = {m11:+.6f}   e0Sb = {e0Sb:+.6f} vs -1/(2s)={-1/(2*s):+.6f}")
    print(f"   d0Sa = {d0Sa:+.6f} vs 1   d0Sb = {d0Sb:+.6f} vs 1+1/s={1+1/s:+.6f}")

print("\n== D. Q zero-minima on Re=1/2 vs the even-Maass list ==")
EVEN = [13.779751, 16.138073*0 + 16.138073, 18.180917, 19.423481, 21.3158, 23.3019]
mins = []
prev = None
for tim in np.arange(1.0, 40.0, 0.05):
    _,_,_,L = parts(0.5 + 1j*tim, 800)
    q = abs(np.linalg.det(EYE - L)) / abs(complex(mp.zeta(1 + 2j*tim)))
    if prev is not None and q < prev[1] and q < cur_next_check if False else False:
        pass
    mins.append((tim, q))
# simple local minima
loc = [(mins[i][0], mins[i][1]) for i in range(1, len(mins)-1)
       if mins[i][1] < mins[i-1][1] and mins[i][1] < mins[i+1][1] and mins[i][1] < 0.02]
print("minima r, |Q|:")
for t, q in loc[:20]:
    tag = "EVEN" if any(abs(t - e) < 0.08 for e in EVEN) else "???"
    print(f"   r={t:8.3f}  |Q|={q:.3e}  {tag}")
