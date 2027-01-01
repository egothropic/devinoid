# PEEL-RESOLUTION — are the t~76 |dM| dips truncant artifacts or real seats?
# Rebuild the object at M=100 (nn=101) and compare dip positions/depths
# against M=60 (nn=61). Artifacts move/shrink with resolution; real zeros stay.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
src = open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0]

def build(Mv):
    g = {}
    exec(src.replace('M = 60', f'M = {Mv}', 1), g)
    return g

def make_dM(g):
    nodes, nn, e0, d0, interp_pts = g['nodes'], g['nn'], g['e0'], g['d0'], g['interp_pts']
    ns_ = np.arange(1, 1201)
    def dM(s):
        Bm = np.zeros((nn, nn), dtype=complex)
        a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
        for i, zi in enumerate(nodes):
            y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
            R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
            Bm[i] = w @ R
            a[i] = complex(mp.zeta(2*s, zi + 1)); b[i] = complex(mp.zeta(2*s + 1, zi + 1))
        Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
        Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
        return np.linalg.det(np.eye(2) - Mm)
    return dM

t0 = time.time()
g60  = build(60);  dM60  = make_dM(g60)
g100 = build(100); dM100 = make_dM(g100)
print(f'built M=60 (nn={g60["nn"]}) and M=100 (nn={g100["nn"]}) [{time.time()-t0:.0f}s]')

print('\n=== dip positions/depths, sigma=0.45 edge, t in [74,80] ===')
for Mv, d in [('M=60', dM60), ('M=100', dM100)]:
    vals = [(tt, abs(d(0.45+1j*tt))) for tt in np.linspace(74, 80, 41)]
    vals.sort(key=lambda z: z[1])
    print(f'  {Mv}: ' + '  '.join(f't={tt:.2f} |dM|={v:.2e}' for tt, v in vals[:4]))

print('\n=== paired dips, sigma=0.05 edge ===')
for Mv, d in [('M=60', dM60), ('M=100', dM100)]:
    vals = [(tt, abs(d(0.05+1j*tt))) for tt in np.linspace(74, 80, 41)]
    vals.sort(key=lambda z: z[1])
    print(f'  {Mv}: ' + '  '.join(f't={tt:.2f} |dM|={v:.2e}' for tt, v in vals[:4]))

print('\n=== are there seats NEAR the line at t~76? M11 level scan ===')
for Mv, d in [('M=60', dM60), ('M=100', dM100)]:
    # scan strip at t=76.46 for |dM| minima across sigma
    vals = [(sgm, abs(d(sgm+76.46j))) for sgm in np.linspace(0.05, 0.45, 17)]
    print(f'  {Mv} t=76.46: ' + '  '.join(f'{s:.2f}:{v:.1e}' for s, v in vals))
print(f'done [{time.time()-t0:.0f}s]')
