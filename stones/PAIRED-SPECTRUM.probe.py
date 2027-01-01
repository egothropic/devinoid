# PAIRED-SPECTRUM — does an involution act on spec(Mz)?
# Compare eigenvalues at paired abscissae s vs 1/2-s (and -s).
# Look for lambda->-lambda, 1/lambda, conj(lambda), lambda+c maps.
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
t0 = time.time(); NC = 400
np.set_printoptions(linewidth=200, suppress=False)
for s in [-0.7, -0.3, -1.2]:
    for s2, tag in [(s, 'self'), (0.5 - s, 'paired (1/2-s)'), (-s, 'binary-i (-s)')]:
        ev = np.linalg.eigvals(mz_at(s2, NC))
        ev = ev[np.argsort(-np.abs(ev))][:12]
        print(f's={s:+.2f}  {tag:18s} s2={s2:+.2f}: top-12 |eig|')
        print('   ' + ' '.join(f'{v.real:+.3f}{v.imag:+.3f}j' for v in ev))
    print(f'--- [{time.time()-t0:.0f}s] ---', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
