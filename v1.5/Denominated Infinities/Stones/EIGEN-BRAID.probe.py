# EIGEN-BRAID — the two intertwined circles: eigenvalues lambda_+/- of the
# 2x2 pairing matrix M(s) as t varies. A seat = a lambda hitting 1.
# Do the two trajectories braid/link around 1? Is the linking line-pinned?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 401)
def Mmat(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0 @ Res @ a, e0 @ Res @ b],
                     [d0 @ Res @ a, d0 @ Res @ b]])
t0 = time.time()
for sgm in (0.25, 0.20, 0.30):
    print(f'=== sigma={sgm}: eigenvalue pair vs t ===')
    prev = None
    for t in np.arange(5.0, 26.0, 0.25):
        ev = np.linalg.eigvals(Mmat(sgm + 1j * t))
        ev = ev[np.argsort(-np.abs(ev))]
        hit = ' <== |lam-1|<0.05' if np.abs(ev - 1).min() < 0.05 else ''
        if t % 2.0 < 0.3 or hit:
            print(f'  t={t:5.2f}: l+={ev[0]:+.3f}{ev[0].imag:+.3f}j  l-={ev[1]:+.3f}{ev[1].imag:+.3f}j'
                  f'  |l+-1|={abs(ev[0]-1):.3f} |l--1|={abs(ev[1]-1):.3f}{hit}', flush=True)
    print(f'  [{time.time()-t0:.0f}s]')
print(f'done [{time.time()-t0:.0f}s]')
