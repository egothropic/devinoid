# TWO-LEVELSETS — map {Im λ_high = 0} vs {Im λ_low = 0} as curves in (σ,t).
# Hypothesis: crossings live on L_land; mirrors land near L_comp;
# the two curves only MEET at seats (axis × zero heights).
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def im_pair(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    ev = np.linalg.eigvals(Mm)
    hi = ev[np.argmin(abs(ev - 1.0))]   # ~+1 root (landing)
    lo = ev[np.argmax(abs(ev - 1.0))]   # ~0.5 root (companion)
    return hi.imag, lo.imag, hi, lo

sgs = np.arange(0.08, 0.425, 0.005)
trows = list(np.arange(10, 40.5, 0.5)) + list(np.arange(42, 66, 1.0))
rows = []
t0 = time.time()
for tk in trows:
    ih, il = [], []
    for sg in sgs:
        h, l, _, _ = im_pair(sg + 1j*tk)
        ih.append(h); il.append(l)
    ih = np.array(ih); il = np.array(il)
    zh = sgs[:-1][ih[:-1]*ih[1:] < 0]   # zero-crossings of L_land
    zl = sgs[:-1][il[:-1]*il[1:] < 0]   # zero-crossings of L_comp
    rows.append((tk, zh, zl, ih, il))
    tag = ' '.join(f'{z:.3f}' for z in zh); tag2 = ' '.join(f'{z:.3f}' for z in zl)
    print(f't={tk:5.1f}  L_land zeros σ: {tag or "—"}   L_comp zeros σ: {tag2 or "—"}', flush=True)

print('\n=== curve-curve separation per row ===')
for tk, zh, zl, _, _ in rows:
    if len(zh) and len(zl):
        d = min(abs(a-b) for a in zh for b in zl)
        print(f't={tk:5.1f}: min |L_land − L_comp| = {d:.3f}', flush=True)
print(f'\n{time.time()-t0:.0f}s')
