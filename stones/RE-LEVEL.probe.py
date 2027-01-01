# RE-LEVEL — the real mechanism: map sign(Re M11 − 1/2) over (σ,t).
# The kiss law: Imμc sign = Re M11 side at mirror point.
# If the level curve {Re M11 = 1/2} separates every crossing from its
# mirror — THAT is the clause's geometric core.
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
SGR = np.linspace(0.05, 0.45, 33)
TGR = np.linspace(5, 65, 31)
vmap = np.zeros((len(TGR), len(SGR)))
for j, tk in enumerate(TGR):
    for i, sg in enumerate(SGR):
        vmap[j, i] = m11(sg + 1j*tk).real
    if j % 8 == 0: print(f'  t={tk:.0f} [{time.time()-t0:.0f}s]', flush=True)

print('\n     sign(Re M11 − 1/2):   "+" above level, "−" below')
print('     σ: ' + ' '.join(f'{s:.2f}' for s in SGR[::4]))
for j in range(len(TGR)-1, -1, -1):
    row = ''.join('+' if vmap[j,i] > 0.5 else '−' for i in range(len(SGR)))
    print(f't={TGR[j]:4.0f} {row}')
print('\nmin/max Re M11:', vmap.min(), vmap.max())
print(f'done [{time.time()-t0:.0f}s]')
