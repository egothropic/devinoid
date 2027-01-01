# EIGEN-SWARM — the sea's generator: eigenvalue occupancy near lambda=1
# det(I-Mz)=0 iff some eigenvalue lambda_j=1. The dense sea should =
# spec(Mz) swarming through the unit point. Count |lambda-1|<eps vs sigma
# across sea (-1.05,-0.05), desert (0,0.5), and clean right (0.5,1.3).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def mz_at(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
               + complex(mp.zeta(2*s+1, zi+1)) * d0 \
               + complex(mp.zeta(2*s+2, zi+1)) * c2 \
               + complex(mp.zeta(2*s+3, zi+1)) * c3
    return Mz
t0 = time.time(); NC = 200
sigs = np.concatenate([np.linspace(-1.043, -0.057, 21), np.linspace(0.023, 0.477, 7), np.linspace(0.553, 1.297, 9)])
print(f'{"sigma":>7s} {"n(.03)":>7s} {"n(.1)":>7s} {"n(.3)":>7s} {"n(1)":>6s} {"min|l-1|":>10s} {"max|l|":>10s}')
prof = []
for s in sigs:
    ev = np.linalg.eigvals(mz_at(s, NC))
    d = np.abs(ev - 1.0)
    row = [s] + [int((d < e).sum()) for e in (0.03, 0.1, 0.3, 1.0)] + [float(d.min()), float(np.abs(ev).max())]
    prof.append(row)
    print(f'{s:+.3f}  {row[1]:5d}  {row[2]:5d}  {row[3]:5d}  {row[4]:4d}  {row[5]:10.4f}  {row[6]:10.2f}', flush=True)
np.save('EIGEN-SWARM.vals.npy', np.array(prof))
# crossing estimate: how fast do near-unit eigenvalues MOVE? compare adjacent sigmas
print('\ncrossing-rate estimate: mean |d(lambda)| for the eigenvalue nearest 1')
for k in range(1, 8):
    s0, s1 = sigs[k-1], sigs[k]
    ev0 = np.linalg.eigvals(mz_at(s0, NC)); ev1 = np.linalg.eigvals(mz_at(s1, NC))
    l0 = ev0[np.argmin(np.abs(ev0-1))]; l1 = ev1[np.argmin(np.abs(ev1-1))]
    print(f'  {s0:+.3f}->{s1:+.3f}: nearest moved |{l0:.4f} -> {l1:.4f}| = {abs(l1-l0):.4f}')
print(f'done [{time.time()-t0:.0f}s]')
