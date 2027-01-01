# DEFECT-SOURCE — decompose the M11 mirror defect into its parts.
# M11(s) = e0·Res(s)·a(s),  Res = (I−B)−1, B = W(s)·R, W=(z+n)^{−2s}
# Exact kernel law:  W(s*) = W(s)·(z_i+n)^{4u}   (u = σ−1/4)
# => on-axis kernel is EXACTLY mirror-invariant; off-axis defect =
#    orbit-weight rescaling (z+n)^{4u}.
# Decompose:  M11(s−) − M11(s+)  [s± = 1/4±u+it]
#   = e0(Res−−Res+)a−   KERNEL part (resolvent defect)
#   + e0 Res+(a−−a+)    COLUMN part (ζ-FE channel)
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def parts(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return Res, a

TS = [16.5, 29.5, 38.5, 53.5]
US = [0.05, 0.10, 0.15, 0.20]
print('=== (a) kernel law check: B(s*) vs B(s)·(z+n)^{4u}-weight ===')
# verify W(s*) = W(s)·(z+n)^{4u} — build B from W(s+) weights + rescale
tk, u = 29.5, 0.10
sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
Rp, ap = parts(sp); Rm, am = parts(sm)
Wp = (nodes[:,None]+ns_[None,:])**(-2.0*sp)
Wm = (nodes[:,None]+ns_[None,:])**(-2.0*sm)
G = (nodes[:,None]+ns_[None,:])**(4.0*u)          # (z+n)^{4u}, u = σ+−1/4
print(f'  W(s−) vs W(s+)·(z+n)^{{−4u}}: max rel err = '
      f'{np.max(np.abs(Wm - Wp/(G)))/np.max(np.abs(Wm)):.2e}')

print('\n=== (b) defect decomposition: |kernel| vs |column| ===')
print(f'{"t":>5} {"u":>5} | {"|Df|":>9} {"|kernel|":>9} {"|column|":>9} {"K/C":>7} {"resid":>8}')
for tk in TS:
    for u in US:
        sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
        Rp, ap = parts(sp); Rm, am = parts(sm)
        M11p = e0 @ Rp @ ap; M11m = e0 @ Rm @ am
        Df = M11m - M11p
        K = e0 @ (Rm - Rp) @ am          # kernel part
        C = e0 @ Rp @ (am - ap)          # column part
        resid = abs(Df - K - C)
        print(f'{tk:5.1f} {u:5.2f} | {abs(Df):9.5f} {abs(K):9.5f} '
              f'{abs(C):9.5f} {abs(K)/abs(C):7.3f} {resid:8.2e}', flush=True)

print('\n=== (c) column defect structure: a(s−) vs a(s+) ===')
tk, u = 29.5, 0.10
sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
Rp, ap = parts(sp); Rm, am = parts(sm)
# candidates for a(s*): conj? FE-scaled?
print(f'  |a−−a+|={np.linalg.norm(am-ap):.4f}  |a−−conj(a+)|={np.linalg.norm(am-np.conj(ap)):.4f}  '
      f'|a−+a+|={np.linalg.norm(am+ap):.4f}')
print('done')
