# LEVEL-CURVES — the seat locus {M11=1/2} as curve intersection.
# Re M11 = 1/2  (one curve family); Im M11 = 0 (another).
# Seats = intersections. Certified collapse => intersections only at sigma=1/4.
# Per t: report sigma-position of each crossing.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 401)
def M11(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
    return e0 @ np.linalg.solve(np.eye(nn) - Bm, a)
sigs = np.linspace(0.04, 0.46, 15)
ts = np.linspace(4.0, 24.0, 41)
t0 = time.time()
G = np.zeros((len(ts), len(sigs)), dtype=complex)
for j, t in enumerate(ts):
    for i, sg in enumerate(sigs):
        G[j, i] = M11(sg + 1j * t)
    print(f't={t:.1f} row done [{time.time()-t0:.0f}s]', flush=True)
np.save('LEVEL-CURVES.vals.npy', G)
print('\n=== per-t crossings: sigma where Re M11=1/2 (R) vs Im M11=0 (I) ===')
seats_expected = [7.0667, 10.511, 12.506, 15.212, 16.467, 18.793, 20.459, 21.663, 24.002]
for j, t in enumerate(ts):
    re = G[j].real - 0.5; im = G[j].imag
    def crosses(v):
        out = []
        for i in range(len(sigs) - 1):
            if v[i] * v[i + 1] < 0:
                out.append(sigs[i] - v[i] * (sigs[i+1]-sigs[i]) / (v[i+1]-v[i]))
        return out
    R, I = crosses(re), crosses(im)
    mark = ' <== SEAT EXPECTED' if min(abs(t - s) for s in seats_expected) < 0.3 else ''
    print(f't={t:5.2f}  Re-crossings: {["%.3f" % x for x in R]}  Im-crossings: {["%.3f" % x for x in I]}{mark}')
print(f'done [{time.time()-t0:.0f}s]')
