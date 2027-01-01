# TRIG-LIMINAL — Fourier-Laurent extraction + cluster triangulation
# at the liminal cusp s=-1/2 (u=-1), cubic-extended instrument.
#   1) |det| topographic map: minima=zeros, maxima=poles
#   2) circle-Fourier Laurent coefficients a_k centered at -1/2:
#      a_{-m}=Res*d^{m-1} for a pole displaced by d — the ratio
#      sequence a_{-m}/a_{-(m-1)} -> d locates the pole exactly.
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
def det_at(s, NC=400):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()

print('=== 1. |det| topographic map (log10) near s=-1/2 ===')
sigs = np.linspace(-0.56, -0.44, 25)
ts   = np.linspace(-0.08, 0.08, 17)
grid = np.zeros((len(ts), len(sigs)))
for a_, sg in enumerate(sigs):
    for b_, tt in enumerate(ts):
        grid[b_, a_] = np.log10(abs(det_at(sg+1j*tt)) + 1e-300)
    print(f'  col {a_+1}/25 [{time.time()-t0:.0f}s]', flush=True)
print('rows t=-0.08..+0.08, cols s=-0.56..-0.44')
np.set_printoptions(linewidth=250, suppress=True)
print(np.round(grid, 2))
# local extrema
mins, maxs = [], []
for b in range(1, len(ts)-1):
    for a in range(1, len(sigs)-1):
        v = grid[b, a]
        nb = [grid[b+db, a+da] for db in (-1,0,1) for da in (-1,0,1) if (db,da)!=(0,0)]
        if v < min(nb) - 0.3: mins.append((sigs[a], ts[b], v))
        if v > max(nb) + 0.3: maxs.append((sigs[a], ts[b], v))
print('local minima (zeros?):', [(f'{x:+.3f}', f'{y:+.3f}', f'{v:.1f}') for x,y,v in mins])
print('local maxima (poles?):', [(f'{x:+.3f}', f'{y:+.3f}', f'{v:.1f}') for x,y,v in maxs])

print('\n=== 2. circle-Fourier Laurent extraction at s0=-1/2 ===')
for r in [0.03, 0.02, 0.01]:
    n = 96
    fj = np.array([det_at(-0.5 + r*np.exp(2j*np.pi*k/n)) for k in range(n)])
    cf = np.fft.fft(fj) / n          # cf[m] = sum a_k r^k with k=m mod n
    def a(k):  # Laurent coeff of (z-s0)^k ; map k<0 to cf[k mod n]
        return cf[k % n] * r**(-k)
    neg = [a(-m) for m in range(1, 7)]
    print(f'r={r}:  a_-1..a_-6 magnitudes: '
          + ' '.join(f'{abs(x):.3e}' for x in neg))
    rat = [neg[i+1]/neg[i] for i in range(5) if abs(neg[i])>1e-12]
    print('        d-ratios a_{-m-1}/a_{-m}: '
          + ' '.join(f'{z:.4f}' for z in rat), flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
