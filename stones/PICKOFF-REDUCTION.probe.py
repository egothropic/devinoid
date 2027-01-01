# PICKOFF-REDUCTION — the telescoping identity collapses the b-pickoffs.
#
#   f_a(y) = (1+ay)^{-2s}   ⟹   w_n·f_a(y_n) = (x+n+a)^{-2s}
#
# (the orbit weight (x+n)^{-2s} times the node map pulls out a
# FRACTIONAL shift). For a = 1 the orbit sum telescopes:
#
#   (T f_1)(x) = ζ(2s,x+2) − ζ(2s,x+1) + 2s·ζ(2s+1,x+1)
#              = −(x+1)^{-2s} + 2s·b(x)
#
#   ⟹  (1−T)f₁ = 2f₁ − 2s·b   ⟹   Sb = Sf₁/s − f₁/(2s)
#
# So BOTH b-pickoffs reduce to boundary data of Sf₁:
#   e0ᵀSb = −1/(2s)   ⟺   e0ᵀSf₁ = 0
#   d0ᵀSb = 1 + 1/s   ⟺   d0ᵀSf₁ = 1
#
# i.e. Sf₁ is boundary-free with unit slope: Sf₁ ≡ y (mod ker(e0,d0)).
# This probe verifies the discrete analog at N=4000, dps=50.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 4000)

def build(s, N=4000):
    n_ = np.arange(1, N)
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return Bm, S, a, b

for s in [0.25 + 10j, 0.25 + 14.134725j, 0.3 + 14j, 0.4 + 8j]:
    Bm, S, a, b = build(s)
    f1 = (1.0 + nodes) ** (-2.0 * s)          # f_1 on the nodes
    lhs = (np.eye(nn) - Bm) @ f1              # (1−B)f₁  (discrete (1−T)f₁)
    rhs = 2.0 * f1 - 2.0 * s * b              # 2f₁ − 2s·b
    err1 = np.abs(lhs - rhs).max()
    Sf1 = S @ f1; Sb = S @ b
    # resolvent coupling:  s·Sb + f₁/2  ?=  Sf₁
    err2 = np.abs(s * Sb + f1 / 2.0 - Sf1).max()
    # reduced pickoffs
    e0Sf1 = e0 @ Sf1; d0Sf1 = d0 @ Sf1
    # direct pickoffs for cross-check
    e0Sb = e0 @ Sb;  d0Sb = d0 @ Sb
    print(f's = {s}')
    print(f'  |(1−B)f₁ − (2f₁−2sb)|∞          = {err1:.3e}')
    print(f'  |s·Sb + f₁/2 − Sf₁|∞            = {err2:.3e}')
    print(f'  e0ᵀSf₁ = {e0Sf1:.6e}   (target 0)')
    print(f'  d0ᵀSf₁ = {d0Sf1:.6e}   (target 1)')
    print(f'  [xcheck] e0ᵀSb = {e0Sb:.6f}  vs −1/(2s) = {-1/(2*s):.6f}')
    print(f'  [xcheck] d0ᵀSb = {d0Sb:.6f}  vs 1+1/s = {1+1/s:.6f}')
print('done')
