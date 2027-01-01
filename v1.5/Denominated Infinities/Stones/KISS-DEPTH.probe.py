# KISS-DEPTH — census of the pairing defect.
# 1. Find all off-axis transversal crossings (σ_c > 0.27) at M=60.
# 2. At each mirror point σ_m = 0.5−σ_c: dip = min|Im λ| (the kiss).
# 3. Law: dip vs d = |σ_c−1/4| — power? linear? exp?
# 4. Denomination: do dips cluster on {|π^k|_π, ζ(2), ln2, ζ(2)/ln2} strata?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eig2(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.eigvals(Mm)

def ordered(s, prev):
    ev = eig2(s)
    if prev is not None and abs(ev[0]-prev[0])+abs(ev[1]-prev[1]) > \
       abs(ev[0]-prev[1])+abs(ev[1]-prev[0]):
        ev = ev[::-1]
    return ev

# --- census: scan σ per t, find transversal Im=0 crossings ---
t0 = time.time()
sgrid = np.linspace(0.05, 0.45, 81)
crossings = []   # (t, σ_c)
for tk in np.arange(5.0, 65.01, 0.5):
    prev = None; imB = []
    for sg in sgrid:
        ev = ordered(sg + 1j*tk, prev); prev = ev
        imB.append(ev[1].imag if abs(ev[1].imag) < abs(ev[0].imag) else ev[0].imag)
    imB = np.array(imB)
    for j in range(80):
        if imB[j]*imB[j+1] < 0:
            sc = sgrid[j] - imB[j]*(sgrid[j+1]-sgrid[j])/(imB[j+1]-imB[j])
            crossings.append((tk, sc))
    if int(tk*2) % 10 == 0:
        print(f't={tk:.1f} [{time.time()-t0:.0f}s] crossings so far: {len(crossings)}', flush=True)

far = [(tk,sc) for tk,sc in crossings if abs(sc-0.25) > 0.025]
near = [(tk,sc) for tk,sc in crossings if abs(sc-0.25) <= 0.025]
print(f'\ntotal crossings {len(crossings)}: near-axis {len(near)}, far {len(far)}')

# --- mirror dips for far crossings ---
print(f'\n{"t":>5} {"σc":>7} {"σm":>7} {"dip":>10} {"d=|σc-¼|":>8} {"dip/d":>8} {"dip/d²":>8}')
rows = []
for tk, sc in far:
    sm = 0.5 - sc
    grid = np.linspace(sm-0.015, sm+0.015, 31)
    ims = np.zeros((31,2)); prev=None
    for j, sg in enumerate(grid):
        ev = ordered(sg + 1j*tk, prev); prev = ev
        ims[j] = [ev[0].imag, ev[1].imag]
    dip = min(np.min(np.abs(ims[:,0])), np.min(np.abs(ims[:,1])))
    d = sc - 0.25
    rows.append((tk, sc, sm, dip, d))
    print(f'{tk:5.1f} {sc:7.4f} {sm:7.4f} {dip:10.6f} {d:8.4f} {dip/d:8.4f} {dip/d**2:8.4f}',
          flush=True)

# --- functional form ---
ds = np.array([r[4] for r in rows]); ps = np.array([r[3] for r in rows])
if len(ds) > 3:
    lA = np.polyfit(np.log(ds), np.log(ps), 1)
    print(f'\nlog-log fit: dip ≈ {np.exp(lA[1]):.5f} · d^{lA[0]:.3f}')
    lB = np.polyfit(ds, np.log(ps), 1)
    print(f'semi-log fit: dip ≈ {np.exp(lB[1]):.5f} · e^({lB[0]:.3f}·d)')

# --- denomination test on dips ---
print('\n=== denomination check on dips ===')
cands = {'ζ(2)':float(mp.zeta(2)),'ln2':float(mp.log(2)),
         'ζ(2)/ln2':float(mp.zeta(2)/mp.log(2)),'ln2/ζ(2)':float(mp.log(2)/mp.zeta(2)),
         '|π²|':float(mp.pi**2),'|π⁴|':float(mp.pi**4),'1/ζ(2)':float(1/mp.zeta(2)),
         'π/4':float(mp.pi/4),'ζ(3)':float(mp.zeta(3))}
for tk, sc, sm, dip, d in rows:
    hits = []
    for k,v in cands.items():
        for m in [1e-2,1e-3,1e-4]:
            r = v*m
            if abs(dip-r)/dip < 0.10:
                hits.append(f'{k}×{m:g}={r:.6f}({abs(dip-r)/dip*100:.1f}%)')
    print(f't={tk:5.1f} dip={dip:.6f}  {", ".join(hits) if hits else "—"}')
print(f'done [{time.time()-t0:.0f}s]')
