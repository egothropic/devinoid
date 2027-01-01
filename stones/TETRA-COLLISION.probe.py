# TETRA-COLLISION — is the t=8 outlier a near-DOUBLE phase-free event?
# Companion Re=0.983 ≈ +1: if both eigenvalues approach +1, that's the
# paired landing almost forming off-axis — the tetraghost collision.
# Check: both eigenvalues at σm, discriminant (double-root measure),
# the crossing side, and neighbors (is it isolated?)
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eigs(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    tr = Mm[0,0]+Mm[1,1]; det = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    return np.linalg.eigvals(Mm), tr*tr-4*det

print('=== t=8 region: both eigenvalues + discriminant ===')
for sg in np.arange(0.15, 0.36, 0.025):
    ev, disc = eigs(sg + 1j*8.0)
    i2 = sorted(ev, key=lambda e: abs(e.imag))
    print(f'σ={sg:.3f}: λ1={i2[0]:+.5f} λ2={i2[1]:+.5f}  '
          f'|Im1|={abs(i2[0].imag):.5f} |Im2|={abs(i2[1].imag):.5f}  '
          f'|Δ|={abs(disc):.4f}  min|λ−1|={min(abs(e-1) for e in ev):.5f}',
          flush=True)

print('\n=== the crossing side t=8, σc=0.3125 ===')
ev, disc = eigs(0.3125 + 1j*8.0)
i2 = sorted(ev, key=lambda e: abs(e.imag))
print(f'λ1={i2[0]:+.5f} λ2={i2[1]:+.5f}  |Δ|={abs(disc):.4f}')

print('\n=== low-t mirror points: double-root approach census ===')
for tk, sm in [(7.0,0.2046),(7.5,0.3325),(8.0,0.1875),(11.0,0.3695),
               (11.0,0.2826),(13.0,0.4126),(19.0,0.2831),(22.0,0.4427)]:
    ev, disc = eigs(sm + 1j*tk)
    i2 = sorted(ev, key=lambda e: abs(e.imag))
    d1 = min(abs(e-1) for e in ev)
    both = sum(1 for e in ev if abs(e-1) < 0.1)
    print(f't={tk:4.1f} σm={sm:.4f}: λ1={i2[0]:+.4f} λ2={i2[1]:+.4f}  '
          f'|Δ|={abs(disc):.3f}  roots near +1: {both}', flush=True)
print('done')
