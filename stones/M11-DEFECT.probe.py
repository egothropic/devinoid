# M11-DEFECT — the scalar pairing defect Df(σ,t) = M11(σ) − M11(1/2−σ).
# Clause content: Df ≡ 0 ⟹ perfect pairing; measured Df ≠ 0 off-axis.
# Structure questions:
#   (a) does Df(u) = M11(1/4+u) − M11(1/4−u) factor as u·g(u,t)?
#   (b) is its argument (phase) systematic — one chiral direction?
#   (c) |Df| vs u at fixed t — power law? linear? where does it vanish?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def m11(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return e0 @ Res @ a

t0 = time.time()
TS = [16.5, 24.0, 29.5, 38.5, 42.5, 53.5, 57.0, 59.5]
US = np.linspace(0.005, 0.20, 40)
print('  u      | ' + '  '.join(f't={t:<5}' for t in TS))
print('         | ' + '  '.join(' |Df|/u  arg' for _ in TS) + '   (arg in deg)')
prof = {}
for u in US:
    row = f'{u:6.3f} | '
    for tk in TS:
        a = m11((0.25+u) + 1j*tk); b = m11((0.25-u) + 1j*tk)
        D = a - b
        prof[(u,tk)] = D
        row += f' {abs(D)/u:5.2f} {np.degrees(np.angle(D)):+6.1f}'
    print(row, flush=True)

# factorization check: |Df|/u constant in u ⟹ linear; fit |Df| ~ u^α per t
print('\n=== |Df| ~ u^α per t ===')
for tk in TS:
    us = US; ds = np.array([abs(prof[(u,tk)]) for u in us])
    good = ds > 0
    a1, a0 = np.polyfit(np.log(us[good]), np.log(ds[good]), 1)
    print(f't={tk:5.1f}: α={a1:.3f}  prefactor={np.exp(a0):.4f}')

# phase: is arg(Df) constant in u at fixed t? (chiral direction)
print('\n=== arg(Df) drift per t (deg) ===')
for tk in TS:
    ph = np.array([np.degrees(np.angle(prof[(u,tk)])) for u in US])
    phu = np.unwrap(np.radians(ph)); 
    print(f't={tk:5.1f}: arg range [{ph.min():+.1f},{ph.max():+.1f}] '
          f'mean={ph.mean():+.1f} unwrap-slope={np.degrees(phu[-1]-phu[0]):+.1f}')
print(f'done [{time.time()-t0:.0f}s]')
