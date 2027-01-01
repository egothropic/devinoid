# SIGN-MAP — (a) extent of f(s)=Im ∂σM11 < 0 across the (σ,t) plane:
# where does the one-signed field hold, where does it flip? (b) C(t)
# = w0·L·v0 as a function of height — the chiral field's own law.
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
print('=== (a) sign map of f(σ,t) = Im ∂σM11 — "−" neg, "+" pos ===')
SGR = np.linspace(0.05, 0.45, 17)
TGR = np.linspace(5, 65, 25)
fmap = np.zeros((len(TGR), len(SGR)))
for j, tk in enumerate(TGR):
    for i, sg in enumerate(SGR):
        fmap[j, i] = dm11(sg + 1j*tk).imag
    if j % 5 == 0: print(f'  t={tk:.0f} done [{time.time()-t0:.0f}s]', flush=True)

print('\n     σ: ' + ' '.join(f'{s:.2f}' for s in SGR))
for j in range(len(TGR)-1, -1, -1):
    row = ''.join(' −  ' if fmap[j,i] < 0 else ' +  ' for i in range(len(SGR)))
    print(f't={TGR[j]:4.0f} {row}')
print('\nmin/max f over grid:', fmap.min(), fmap.max())
zsign = np.where(np.diff(np.sign(fmap), axis=1) != 0)
print('sign changes found at (row,col):', list(zip(*zsign)) if len(zsign[0]) else 'NONE')

print('\n=== (b) C(t) = w0·(W∘ln)·R·v0 vs t ===')
def Bmat(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all), W
print(f'{"t":>5} | {"C":>20} {"|C|":>8} {"argC":>7} {"|C|·t":>8} {"|C|·t²":>8}')
for tk in np.arange(10, 65, 5):
    s = 0.35 + 1j*tk
    Bp, Wp = Bmat(s)
    ev, ec = np.linalg.eig(Bp); k = int(np.argmax(np.abs(ev)))
    evT, ew = np.linalg.eig(Bp.T); kT = int(np.argmax(np.abs(evT)))
    w0 = ew[:, kT]; w0 = w0/(w0 @ ec[:, k]); v0 = ec[:, k]
    L = np.einsum('in,inj->ij', Wp*lnW, R_all)
    C = w0 @ L @ v0
    print(f'{tk:5.1f} | {C.real:+14.4f}{C.imag:+14.4f}j {abs(C):8.4f} '
          f'{np.degrees(np.angle(C)):+7.1f} {abs(C)*tk:8.2f} {abs(C)*tk**2:8.1f}',
          flush=True)
print(f'done [{time.time()-t0:.0f}s]')
