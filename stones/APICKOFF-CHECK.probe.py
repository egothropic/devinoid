# APICKOFF-CHECK — d0ᵀSa = 1 ⟺ d0ᵀSA₂ = 0 (via A₁ = f₁ + A₂, Sa = Sf₁ + SA₂)
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

for s in [0.25 + 10j, 0.25 + 14.134725j, 0.4 + 8j]:
    for N in [2000, 4000]:
        n_ = np.arange(1, N)
        Bm = np.zeros((nn, nn), dtype=complex)
        a1 = np.zeros(nn, dtype=complex); a2 = np.zeros(nn, dtype=complex)
        for i, zi in enumerate(nodes):
            y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
            R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
            Bm[i] = w @ R
            a1[i] = complex(mp.zeta(2*s, zi + 1))
            a2[i] = complex(mp.zeta(2*s, zi + 2))
        S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
        Sa = S @ a1; SA2 = S @ a2
        print(f's={s} N={N}: d0Sa-1 = {abs(d0@Sa - 1):.3e}   '
              f'd0SA2 = {abs(d0@SA2):.3e}   e0SA2-e0Sa = {abs(e0@SA2-e0@Sa):.3e}')
print('done')
