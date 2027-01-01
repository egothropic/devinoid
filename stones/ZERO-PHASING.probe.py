# ZERO-PHASING — vortex census of h(z)=(z-s0)*det(z) around s0=-1/2
# Pole removed => every phase vortex of h is a TRUE zero of det.
# Polar grid; per-plaquette phase circulation counts enclosed zeros.
# Refinement: subdivide vortex plaquettes once. Then NC=200 repeat.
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
t0 = time.time()
s0 = -0.5

def phase_grid(radii, nang, NC, hscale=True):
    # returns P[i,j] = phase of h(z) at (radii[i], theta_j), and |h|
    P = np.zeros((len(radii), nang)); A = np.zeros_like(P)
    for i, r in enumerate(radii):
        for j in range(nang):
            th = 2*np.pi*j/nang
            z = s0 + r*np.exp(1j*th)
            v = det_at(z, NC)
            h = (z - s0) * v if hscale else v
            P[i, j] = np.angle(h); A[i, j] = abs(h)
        print(f'  r={r:.3f} done [{time.time()-t0:.0f}s]', flush=True)
    return P, A

def circ(p1, p2, p3, p4):
    # wrapped phase circulation around plaquette (p1->p2->p3->p4)
    d = 0.0; mx = 0.0
    for a, b in [(p1,p2),(p2,p3),(p3,p4),(p4,p1)]:
        dd = (b - a + np.pi) % (2*np.pi) - np.pi
        d += dd; mx = max(mx, abs(dd))
    return d/(2*np.pi), mx

def vortices(P, radii, nang, label=''):
    found = []
    for i in range(len(radii)-1):
        for j in range(nang):
            j2 = (j+1) % nang
            c, mx = circ(P[i,j], P[i,j2], P[i+1,j2], P[i+1,j])
            if abs(c) > 0.5:
                rm = (radii[i]+radii[i+1])/2
                th = 2*np.pi*(j+0.5)/nang
                found.append((rm, th, c, mx))
    print(f'{label} vortices ({len(found)}):')
    for rm, th, c, mx in found:
        x = s0 + rm*np.cos(th); y = rm*np.sin(th)
        print(f'  s=({x:+.4f},{y:+.4f})  r={rm:.4f} th={np.degrees(th):6.1f}deg'
              f'  index={c:+.2f} maxedge={mx:.2f}')
    return found

radii = [0.002, 0.005, 0.010, 0.015, 0.020, 0.025, 0.030, 0.0375, 0.045]
nang = 36

def inner_index(r, n, NC):
    ph = np.unwrap(np.angle([ (s0 + r*np.exp(2j*np.pi*k/n) - s0) *
        det_at(s0 + r*np.exp(2j*np.pi*k/n), NC) for k in range(n)]))
    return np.sum(np.diff(ph))/(2*np.pi)

print('=== vortex census, NC=400 ===')
P, A = phase_grid(radii, nang, 400)
v4 = vortices(P, radii, nang, 'NC=400')
print(f'  index inside r<0.002: {inner_index(0.002, 24, 400):+.3f}'
      f'   [{time.time()-t0:.0f}s]')
# total index inside r=0.045: phase winding on outermost circle
dphi = (np.roll(P[-1], -1) - P[-1] + np.pi) % (2*np.pi) - np.pi
print(f'  total index r<0.045: {np.sum(dphi)/(2*np.pi):+.3f}')

print('=== vortex census, NC=200 (stability) ===')
P2, _ = phase_grid(radii, nang, 200)
v2 = vortices(P2, radii, nang, 'NC=200')
dphi = (np.roll(P2[-1], -1) - P2[-1] + np.pi) % (2*np.pi) - np.pi
print(f'  total index r<0.045: {np.sum(dphi)/(2*np.pi):+.3f}')

print('=== NC-drift of matched vortices ===')
for rm, th, c, _ in v4:
    best = min(v2, key=lambda v: np.hypot(rm*np.cos(th)-v[0]*np.cos(v[1]),
                                          rm*np.sin(th)-v[0]*np.sin(v[1])))
    dx = rm*np.cos(th)-best[0]*np.cos(best[1])
    dy = rm*np.sin(th)-best[0]*np.sin(best[1])
    print(f'  r={rm:.4f} th={np.degrees(th):6.1f}: drift={np.hypot(dx,dy):.4f}')
print(f'done [{time.time()-t0:.0f}s]')
