# CHANNEL-DEATH — do the coroot deaths manifest in the operator's row-0 read?
# Row 0 of Mz = the boundary node's read: (L phi)(0) = bulk + sum_k zeta(2s+k,1)*gamma_k(phi)
# At s=-1: e0 dead (zeta(-2)=0), c3 pole. At s=-2: e0 AND c2 dead (zeta(-4)=zeta(-2)=0)
# — the double root: node read loses 2 of 4 channels.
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
t0 = time.time(); NC = 400
def row0(s):
    ns_ = np.arange(1, NC)
    z0 = nodes[0]  # = 0
    y = 1.0 / (z0 + ns_); w = (z0 + ns_) ** (-2.0 * s)
    R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
        - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
    bulk = w @ R
    chans = {}
    for k, rk in [(0, e0), (1, d0), (2, c2), (3, c3)]:
        chans[k] = (complex(mp.zeta(2*s+k, z0+1)), rk)
    return bulk, chans
print(f'{"s":>8s} | channel coefficient zeta(2s+k,1) and row-vector norm share')
print(f'{"":8s} | {"e0 zeta(2s)":>12s} {"d0 zeta(2s+1)":>13s} {"c2 zeta(2s+2)":>13s} {"c3 zeta(2s+3)":>13s} {"|bulk|":>10s}')
for s in [-0.75, -0.95, -1.001, -0.999, -1.05, -1.499, -1.501, -1.95, -1.999, -2.001, -2.05]:
    try:
        bulk, chans = row0(s)
    except Exception as ex:
        print(f'{s:+.3f} | {ex}'); continue
    zc = [chans[k][0] for k in range(4)]
    rn = [np.linalg.norm(chans[k][1]) for k in range(4)]
    bn = np.linalg.norm(bulk)
    sh = [abs(zc[k]) * rn[k] for k in range(4)]
    tot = sum(sh) + bn
    print(f'{s:+.3f} | ' + ' '.join(f'{z.real:+9.2e}' for z in zc) + f'  |bulk-row|={bn:.2e}')
    print(f'         shares%: ' + ' '.join(f'{"e0" if k==0 else "d0" if k==1 else "c2" if k==2 else "c3"}={100*sh[k]/tot:6.3f}' for k in range(4)) + f'  bulk={100*bn/tot:.3f}')
print(f'done [{time.time()-t0:.0f}s]')
