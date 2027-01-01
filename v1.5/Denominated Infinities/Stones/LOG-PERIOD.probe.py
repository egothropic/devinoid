# LOG-PERIOD — is the sea's condensation law scale-invariant?
# ~18 zeros/octave over 17 octaves => sign(det) oscillates uniformly in
# u = log d. FFT of sign(det) vs u: sharp peak => discrete scale factor
# (log-periodic g); broad => quasicrystal (multiple incommensurate scales).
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
def det_at(s, NC):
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
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time(); NC = 150
NPTS = 2048
u = np.linspace(np.log(1e-5), np.log(0.04), NPTS)   # u = ln d, uniform
ds = np.exp(u)
for side, sgn in (('LEFT', -1), ('RIGHT', +1)):
    sg = np.zeros(NPTS)
    for k, d in enumerate(ds):
        v = det_at(-0.5 + sgn * d, NC)
        sg[k] = np.sign(v.real)
        if k % 512 == 0: print(f'{side} {k}/{NPTS} [{time.time()-t0:.0f}s]', flush=True)
    np.save(f'LOG-PERIOD-{side}.npy', np.array([u, sg]))
    f = np.fft.rfft(sg - sg.mean())
    freqs = np.fft.rfftfreq(NPTS, d=(u[1]-u[0]))       # cycles per ln-unit
    pw = np.abs(f)
    top = np.argsort(-pw[1:])[:8] + 1
    print(f'{side}: top log-frequencies (cycles/ln-unit, /octave, power):')
    for i in top:
        print(f'   f={freqs[i]:7.2f}/ln  = {freqs[i]*np.log(2):6.2f}/octave  power={pw[i]:.1f}  scale-factor r=e^(pi*f/f1)?')
    print(f'   DC={pw[0]:.1f}')
print(f'done [{time.time()-t0:.0f}s]')
