# KISS-LAW — independent thread: dip(d, t) functional form on the
# six known far crossings. M=60 (verified M-stable to 7 digits).
# Measure dip precisely at each mirror point, then fit:
#   dip ~ d^α · t^β   (joint power law)
#   dip ~ f(t) only   (if σ-dependence is illusory)
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eig2(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.eigvals(Mm)

CR = [(29.5,0.3318),(38.5,0.3002),(42.5,0.2960),(53.5,0.3578),
      (57.0,0.4343),(59.5,0.2914)]
rows = []
print(f'{"t":>5} {"σc":>7} {"σm":>7} {"dip":>11} {"σ_dip":>7} {"d":>7} {"dip·t²":>8} {"dip·t":>8}')
for tk, sc in CR:
    sm = 0.5 - sc
    grid = np.linspace(sm-0.02, sm+0.02, 81)
    ims = np.zeros((81,2)); prev=None
    for j, sg in enumerate(grid):
        ev = eig2(sg + 1j*tk)
        if prev is not None and abs(ev[0]-prev[0])+abs(ev[1]-prev[1]) > \
           abs(ev[0]-prev[1])+abs(ev[1]-prev[0]):
            ev = ev[::-1]
        ims[j] = [ev[0].imag, ev[1].imag]; prev = ev
    k = int(np.argmin(np.abs(ims)))
    j, c = divmod(k, 2)
    dip = abs(ims[j, c]); k = j
    d = sc - 0.25
    rows.append((tk, dip, d))
    print(f'{tk:5.1f} {sc:7.4f} {sm:7.4f} {dip:11.7f} {grid[k]:7.4f} {d:7.4f} '
          f'{dip*tk**2:8.4f} {dip*tk:8.4f}', flush=True)

ts = np.array([r[0] for r in rows]); ps = np.array([r[1] for r in rows])
ds = np.array([r[2] for r in rows])
print('\n=== fits ===')
# log-log joint: ln dip = a + α·ln d + β·ln t
A = np.column_stack([np.ones(6), np.log(ds), np.log(ts)])
coef, *_ = np.linalg.lstsq(A, np.log(ps), rcond=None)
pred = A @ coef
print(f'joint power: dip ≈ {np.exp(coef[0]):.4g} · d^{coef[1]:.3f} · t^{coef[2]:.3f}'
      f'   (max resid {np.max(np.abs(np.exp(pred)-ps)/ps)*100:.1f}%)')
# t-only power
A2 = np.column_stack([np.ones(6), np.log(ts)])
c2, *_ = np.linalg.lstsq(A2, np.log(ps), rcond=None)
p2 = A2 @ c2
print(f't-only:      dip ≈ {np.exp(c2[0]):.4g} · t^{c2[1]:.3f}'
      f'   (max resid {np.max(np.abs(np.exp(p2)-ps)/ps)*100:.1f}%)')
# d-only power
A3 = np.column_stack([np.ones(6), np.log(ds)])
c3, *_ = np.linalg.lstsq(A3, np.log(ps), rcond=None)
p3 = A3 @ c3
print(f'd-only:      dip ≈ {np.exp(c3[0]):.4g} · d^{c3[1]:.3f}'
      f'   (max resid {np.max(np.abs(np.exp(p3)-ps)/ps)*100:.1f}%)')
print(f'\ndip·t² spread: {ps*ts**2}')
print(f'dip·t spread: {ps*ts}')
