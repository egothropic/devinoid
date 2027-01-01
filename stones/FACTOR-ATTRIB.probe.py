# FACTOR-ATTRIB — which factor carries which zero family?
# det(I-L) = det(I-B) * det(I4-M4) at depth-3 (channels e0,d0,c2,c3).
# Scan sigma in (-1.2,1.3): sign crossings of each real-axis factor.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
rows4 = [e0, d0, c2, c3]
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def factors(s, NC=300):
    ns_ = np.arange(1, NC)
    Bm = np.zeros((nn, nn), dtype=complex)
    cols = np.zeros((nn, 4), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Bm[i] = w @ R
        for k in range(4):
            cols[i, k] = complex(mp.zeta(2*s+k, zi+1))
    Res = np.linalg.inv(np.eye(nn) - Bm)
    M4 = np.array([[rows4[i] @ Res @ cols[:, j] for j in range(4)] for i in range(4)])
    return np.linalg.det(np.eye(nn) - Bm), np.linalg.det(np.eye(4) - M4)
t0 = time.time()
print(f'{"sigma":>7s} {"log10|det(I-B)|":>15s} {"log10|det(I4-M4)|":>17s} {"sgnRe B":>8s} {"sgnRe M":>8s}')
prev = {}
for s in np.arange(-1.15, 1.31, 0.05):
    try:
        dB, dM = factors(s)
    except Exception as ex:
        print(f'{s:+.3f}  {ex}'); continue
    lB, lM = np.log10(abs(dB)), np.log10(abs(dM))
    print(f'{s:+.3f}  {lB:15.2f}  {lM:17.2f}  {np.sign(dB.real):+8.0f}  {np.sign(dM.real):+8.0f}', flush=True)
    for tag, v in (('B', dB), ('M', dM)):
        if tag in prev and np.sign(v.real) != np.sign(prev[tag][1].real):
            print(f'        *** {tag}-factor sign crossing {prev[tag][0]:+.3f} -> {s:+.3f} ***')
        prev[tag] = (s, v)
print(f'done [{time.time()-t0:.0f}s]')
