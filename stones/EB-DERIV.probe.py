# EB-DERIV — E_B nonvanishing at the seat via the DERIVATIVE route.
#
#   det₂ᴮ(s) = det(I₂ − blockRes(s)),   blockRes = Vᵀ·S·U,
#     Vᵀ = [e0; d0],  U = [a, b]
#   a_i = ζ(2s, z_i+1),  b_i = ζ(2s+1, z_i+1)
#   B_ij = Σ_n (z_i+n)^{-2s}·bulkR_ij(n)   (FINITE, N = 4000)
#
# At the seat s₀ = ρ₁/2: det₂ᴮ(s₀) = 0 (measured), so
#   E_B(s₀) = det₂ᴮ′(s₀) / (2·ζ′(2s₀))         [L'Hôpital]
# E_B ≠ 0  ⟺  det₂ᴮ′(s₀) ≠ 0   (ζ′(ρ₁) ≠ 0 standard).
#
# det₂ᴮ′ via resolvent-derivative pickoffs:
#   B′_ij = Σ_n −2·log(z_i+n)·(z_i+n)^{-2s}·bulkR_ij(n)
#   S′ = S·B′·S            (S = (1−B)⁻¹)
#   U′ = [la | lb],  la_i = −2·ζ′(2s, z_i+1),  lb_i = −2·ζ′(2s+1, z_i+1)
#   blockRes′ = Vᵀ·S′·U + Vᵀ·S·U′
#   det₂ᴮ′ = −(1−m22)·m11′ − (1−m11)·m22′ + m21·m12′ + m12·m21′
#
# Phase 1 (this file): high-precision measurement + structure checks.
import numpy as np, mpmath as mp
mp.mp.dps = 120
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

rho1 = mp.mpc(mp.mpf('0.5'), mp.mpf('14.134725141734693790457251983562470270784257115699'))
s0 = rho1 / 2
print(f'seat s0 = {mp.nstr(s0, 20)}   (2s0 = rho1, zeta = {mp.nstr(mp.zeta(2*s0), 8)})')

N = 4000
n_ = np.arange(1, N + 1)          # Lean convention: Icc 1 4000
Bm = np.zeros((nn, nn), dtype=object)
Bp = np.zeros((nn, nn), dtype=object)
a = np.zeros(nn, dtype=object); b = np.zeros(nn, dtype=object)
la = np.zeros(nn, dtype=object); lb = np.zeros(nn, dtype=object)
for i, zi in enumerate(nodes):
    base = zi + n_                # z_i + n
    w = np.array([mp.power(x, -2 * s0) for x in base])
    lp = np.array([mp.log(x) for x in base])
    R = interp_pts(1.0 / base) - e0[None, :] - (1.0 / base)[:, None] * d0[None, :]
    Bm[i] = [mp.mpc(z) for z in (w @ R)]
    Bp[i] = [mp.mpc(z) for z in ((-2 * lp * w) @ R)]
    a[i] = mp.zeta(2 * s0, zi + 1)
    b[i] = mp.zeta(2 * s0 + 1, zi + 1)
    la[i] = 2 * mp.zeta(2 * s0, zi + 1, derivative=1)
    lb[i] = 2 * mp.zeta(2 * s0 + 1, zi + 1, derivative=1)

Im = np.eye(nn, dtype=object) * mp.mpc(1)
S = np.array(mp.inverse(mp.matrix(Im - Bm)).tolist())
Sp = S @ Bp @ S                     # S' = S·B'·S

def col(v): return np.array(v, dtype=object).reshape(-1, 1)
U = np.hstack([col(a), col(b)])
Up = np.hstack([col(la), col(lb)])
Vt = np.vstack([np.array(e0, dtype=object).reshape(1, -1),
                np.array(d0, dtype=object).reshape(1, -1)])

M = Vt @ S @ U
Mp = Vt @ Sp @ U + Vt @ S @ Up
m11, m12, m21, m22 = M[0, 0], M[0, 1], M[1, 0], M[1, 1]
p11, p12, p21, p22 = Mp[0, 0], Mp[0, 1], Mp[1, 0], Mp[1, 1]
det2 = (1 - m11) * (1 - m22) - m12 * m21
det2p = (-(1 - m22) * p11 - (1 - m11) * p22 - (m21 * p12 + m12 * p21))
zetap = mp.zeta(2 * s0, derivative=1)
EB = det2p / (2 * zetap)
print(f'M = {mp.nstr(m11, 12)}   {mp.nstr(m12, 8)}')
print(f'    {mp.nstr(m21, 8)}   {mp.nstr(m22, 8)}')
print(f'det2B(s0)   = {mp.nstr(det2, 10)}   (target 0)')
print(f'det2B\'(s0)  = {mp.nstr(det2p, 12)}')
print(f'|det2B\'|     = {mp.nstr(abs(det2p), 10)}')
print(f'zeta\'(rho1) = {mp.nstr(zetap, 10)}')
print(f'E_B(s0)     = {mp.nstr(EB, 15)}   |E_B| = {mp.nstr(abs(EB), 10)}')
# cross-check E_B against direct ratio off the seat
for h in [mp.mpf('1e-3'), mp.mpf('1e-6')]:
    s_ = s0 + h
    a_ = np.array([mp.zeta(2*s_, zi+1) for zi in nodes])
    b_ = np.array([mp.zeta(2*s_+1, zi+1) for zi in nodes])
    B_ = np.zeros((nn, nn), dtype=object)
    for i, zi in enumerate(nodes):
        w_ = np.array([mp.power(x, -2*s_) for x in zi + n_])
        R_ = interp_pts(1.0/(zi+n_)) - e0[None,:] - (1.0/(zi+n_))[:,None]*d0[None,:]
        B_[i] = [mp.mpc(z) for z in (w_ @ R_)]
    S_ = np.array(mp.inverse(mp.matrix(Im - B_)).tolist())
    M_ = Vt @ S_ @ np.hstack([col(a_), col(b_)])
    d_ = (1-M_[0,0])*(1-M_[1,1]) - M_[0,1]*M_[1,0]
    print(f'  h={mp.nstr(h,3)}: det2B/zeta ratio = {mp.nstr(d_/mp.zeta(2*s_), 12)}')
