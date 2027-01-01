# THE-EXTENDED-CENSUS — the limit census widened:
# (1) sigma_min(NC) for seats k=9..25 (convergence signature)
# (2) NEW seats k=26..35 beyond the certified window (t<=44.4):
#     dip census + sigma_min — window reach
# (3) controls at non-seat heights in the new range
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()

def sigma_min(t, NC, lo=0.15, hi=0.35):
    best = (1e9, None)
    for sg in np.arange(lo, hi+1e-9, 0.02):
        v = abs(det_at(sg + 1j*t, NC))
        if v < best[0]: best = (v, sg)
    a, b = best[1]-0.025, best[1]+0.025
    for _ in range(18):
        c = b - (b-a)*0.618; d = a + (b-a)*0.618
        if abs(det_at(c+1j*t,NC)) < abs(det_at(d+1j*t,NC)): b = d
        else: a = c
    sm = (a+b)/2
    return sm, abs(det_at(sm+1j*t, NC))

K1 = list(range(9, 26))           # extend limit census
K2 = list(range(26, 36))          # beyond the window
gam = {k: float(mp.im(mp.zetazero(k))) for k in K1+K2}

print('=== limit census k=9..25: sigma_min(NC) ===')
print(f'{"k":>3} {"t*":>7}   NC=500   NC=3000   NC=4500')
for k in K1:
    tk = gam[k]/2.0
    out = []
    for NC in ([500, 3000] + ([4500] if k in (9,15,20,25) else [])):
        out.append(sigma_min(tk, NC))
    print(f'{k:3d} {tk:7.3f}   ' +
          '   '.join(f'{sm:.4f}({vm:.0e})' for sm,vm in out), flush=True)

print('\n=== window reach: NEW seats k=26..35 ===')
for k in K2:
    tk = gam[k]/2.0
    # dip check at sigma=0.25, NC=1500
    v0 = abs(det_at(0.25+1j*tk, 1500))
    vn = max(abs(det_at(0.25+1j*(tk-0.18),1500)),
             abs(det_at(0.25+1j*(tk+0.18),1500)))
    dip = v0 < 0.5*vn
    sm5, v5 = sigma_min(tk, 500)
    sm3, v3 = sigma_min(tk, 3000)
    print(f'k={k:2d} t={tk:7.3f} dip={dip} (v={v0:.1e} vs {vn:.1e})'
          f'  sigma_min NC500={sm5:.4f} NC3000={sm3:.4f}'
          f'  |det| {v5:.0e}->{v3:.0e}', flush=True)

print('\n=== controls (non-seat, new range) ===')
for t in [25.0, 30.0, 35.0]:
    sm, vm = sigma_min(t, 3000)
    print(f't={t}: sigma_min={sm:.4f} |det|={vm:.2e}', flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
