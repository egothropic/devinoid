# SEA-SECTIONS — the sea's 2-D anatomy: curves or dust?
# Three vertical columns sigma in {-0.52,-0.55,-0.58}, t in (0,0.03):
# |det| dip t-positions -> repeated across columns = row-structure.
# Newton-descend candidates to |det|~0 -> certify true off-axis zeros.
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
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time(); NC = 400
cols = {}
for sg in [-0.52, -0.55, -0.58]:
    ts = np.linspace(0.0002, 0.03, 250)
    vals = np.array([det_at(sg + 1j*t, NC) for t in ts])
    lg = np.log10(np.abs(vals) + 1e-300)
    dips = []
    for j in range(1, 249):
        if lg[j] < lg[j-1] - 0.4 and lg[j] < lg[j+1] - 0.4:
            dips.append((ts[j], lg[j]))
    cols[sg] = dips
    print(f'col sigma={sg}: {len(dips)} dips at t='
          + ' '.join(f'{t:.4f}' for t,_ in dips), flush=True)

def newton(z, NC, h=1e-7, it=20):
    for _ in range(it):
        f = det_at(z, NC)
        if abs(f) < 1e-6: return z, abs(f), True
        fp = (det_at(z + 1j*h, NC) - f) / (1j*h)
        if fp == 0: return z, abs(f), False
        z -= f / fp
    return z, abs(det_at(z, NC)), abs(det_at(z, NC)) < 1e-6
print('=== Newton descent on dip candidates ===')
cands = [(sg, t) for sg, dips in cols.items() for t, _ in dips[:4]]
for sg, t in cands[:9]:
    z, v, ok = newton(sg + 1j*t, NC)
    print(f'  seed ({sg:+.3f},{t:.4f}) -> ({z.real:+.5f},{z.imag:+.5f})'
          f' |det|={v:.2e} {"ZERO" if ok else "dip"}'
          f' [{time.time()-t0:.0f}s]', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
