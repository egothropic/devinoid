# PICKOFF-CLOSURE — the b-pickoffs collapse ALGEBRAICALLY.
#
#   f₁(y) = (1+y)^{-2s}   :  (1−T)f₁ = 2f₁ − 2s·b
#   g₁(y) = (1+y)^{-(2s+1)}:  w_n g₁(y_n) = (x+n)·(x+n+1)^{-(2s+1)}
#                            = (x+n+1)^{-2s} − (x+n+1)^{-(2s+1)}
#   ⟹  (1−T)g₁ = A₁ − A₂ + (B₂ − B₁) − ... = f₁ − 2s·b
#
#   ⟹  (1−T)(f₁ − g₁) = f₁   ⟹   Sf₁ = f₁ − g₁   EXACTLY
#
#   h := f₁ − g₁:  h(0) = 1−1 = 0   →  e0ᵀSb = −1/(2s)   ✓ closed
#                  h'(0) = −2s+(2s+1) = 1  →  d0ᵀSb = 1+1/s  ✓ closed
#
# This probe: (I−B)(f₁−g₁) vs f₁ on nodes at N=4000 — and the
# resulting pickoff residuals e0ᵀSf₁, d0ᵀSf₁−1 vs N (should →0).
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

def build(s, N):
    n_ = np.arange(1, N)
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    return Bm, a, b

for s in [0.25 + 10j, 0.25 + 14.134725j]:
    print(f's = {s}')
    for N in [500, 2000, 4000]:
        Bm, a, b = build(s, N)
        f1 = (1.0 + nodes) ** (-2.0 * s)
        g1 = (1.0 + nodes) ** (-(2.0 * s + 1))
        h = f1 - g1
        lhs = (np.eye(nn) - Bm) @ h          # (1−B)(f₁−g₁)
        errA = np.abs(lhs - f1).max()        # vs f₁
        S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
        Sf1 = S @ f1
        e0Sf1 = e0 @ Sf1; d0Sf1 = d0 @ Sf1
        # also check the b-pickoffs implied
        Sb = S @ b
        e0Sb = e0 @ Sb; d0Sb = d0 @ Sb
        print(f'  N={N}: |(1−B)h − f₁|∞ = {errA:.3e}   '
              f'e0Sf1 = {abs(e0Sf1):.2e}  d0Sf1−1 = {abs(d0Sf1-1):.2e}')
        print(f'        e0Sb+1/2s = {abs(e0Sb+1/(2*s)):.2e}  '
              f'd0Sb−(1+1/s) = {abs(d0Sb-(1+1/s)):.2e}')
print('done')
