# RE-SIGNMAP — is Re ∂σM11 > 0 everywhere (monotone M11 in σ)?
# The §43 chirality mechanism needs Re>0; check the full (σ,t) plane.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

lnW = np.log(nodes[:, None] + ns_[None, :])
def dm11(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    dB = np.einsum('in,inj->ij', -2.0*W*lnW, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    da = np.array([complex(mp.zeta(2*s, zi + 1, derivative=1)*2.0) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return e0 @ Res @ dB @ Res @ a + e0 @ Res @ da

t0 = time.time()
SGR = np.linspace(0.05, 0.45, 17)
TGR = np.linspace(5, 65, 25)
fmap = np.zeros((len(TGR), len(SGR)))
for j, tk in enumerate(TGR):
    for i, sg in enumerate(SGR):
        fmap[j, i] = dm11(sg + 1j*tk).real

print('     σ: ' + ' '.join(f'{s:.2f}' for s in SGR))
for j in range(len(TGR)-1, -1, -1):
    row = ''.join(' +  ' if fmap[j,i] > 0 else ' −  ' for i in range(len(SGR)))
    print(f't={TGR[j]:4.0f} {row}')
print('\nmin/max Re ∂σM11:', fmap.min(), fmap.max())
neg = np.argwhere(fmap < 0)
print(f'negative cells: {len(neg)} of {fmap.size}')
print(f'done [{time.time()-t0:.0f}s]')
