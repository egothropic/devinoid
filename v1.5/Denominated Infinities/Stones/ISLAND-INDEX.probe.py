# ISLAND-INDEX — per-island zero count: winding of g=M11-1/2 around each
# Re>=1/2 bubble. If each island carries index +1 exactly, the collapse is
# certified at bubble granularity (no extra zeros hiding in the islands).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
def g(s):
    Bm = np.zeros((nn, nn), dtype=complex); a = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return (e0 @ Res @ a) - 0.5
def wind(pts):
    tot = 0.0; prev = np.angle(pts[0])
    for p in pts[1:]:
        a = np.angle(p); d = a - prev
        d -= 2*np.pi*np.round(d/(2*np.pi)); tot += d; prev = a
    return tot/(2*np.pi)
t0 = time.time()
# island boxes: bubble spans sigma~[0.22,0.47] x t in seat window; use padded boxes
for tseat, tlo, thi in [(10.5, 9.8, 11.2), (15.2, 14.5, 15.9), (20.5, 19.8, 21.2)]:
    for slo, shi, tag in [(0.20, 0.48, 'island box'), (0.242, 0.258, 'line collar')]:
        P = []
        N = 60
        for k in range(N): P.append(g(slo + 1j*(tlo + (thi-tlo)*k/N)))          # left up
        for k in range(N): P.append(g(slo + (shi-slo)*k/N + 1j*thi))            # top left
        for k in range(N): P.append(g(shi + 1j*(thi - (thi-tlo)*k/N)))          # right down
        for k in range(N): P.append(g(shi - (shi-slo)*k/N + 1j*tlo))            # bottom right
        print(f't~{tseat} {tag} sigma[{slo},{shi}]: winding = {wind(P):+.3f}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
