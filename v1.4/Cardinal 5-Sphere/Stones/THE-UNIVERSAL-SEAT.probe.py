# THE-UNIVERSAL-SEAT — does EVERY seat's dip minimize at sigma=1/4?
# The family-constant claim at det level, all 25 certified seats.
# For each t_k = gamma_k/2, scan (sigma,t) around (0.25,t_k), find the
# |det| minimizer, refine — report sigma_min per seat.
#   B  G(s)=det(s*)/det(s) nonvanishing across the full box?
#   C  R=det/zeta(2s) bounded at the t-edge (23..30)?
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()

print('=== 1. sigma-location of every seat dip (NC=1500) ===')
gam = [float(mp.im(mp.zetazero(k))) for k in range(1, 26)]
NC = 1500
mins = []
for k, g in enumerate(gam, 1):
    tk = g/2.0
    # coarse grid: sigma in [0.15,0.35], t in tk+-0.06
    best = (1e9, None, None)
    for sg in np.arange(0.15, 0.351, 0.02):
        for dt in [-0.06, -0.03, 0.0, 0.03, 0.06]:
            v = abs(det_at(sg + 1j*(tk+dt), NC))
            if v < best[0]: best = (v, sg, tk+dt)
    # refine sigma by golden section at fixed t
    sg_lo, sg_hi = max(0.05, best[1]-0.03), min(0.45, best[1]+0.03)
    a, b = sg_lo, sg_hi
    for _ in range(18):
        c = b - (b-a)*0.618; d = a + (b-a)*0.618
        if abs(det_at(c+1j*best[2],NC)) < abs(det_at(d+1j*best[2],NC)):
            b = d
        else:
            a = c
    sg_ref = (a+b)/2
    vmin = abs(det_at(sg_ref+1j*best[2],NC))
    mins.append((k, tk, sg_ref, best[2]-tk, vmin))
    print(f'  k={k:2d} t={tk:6.3f} sigma_min={sg_ref:.4f} '
          f'dt={best[2]-tk:+.3f} |det|={vmin:.2e} '
          f'[{time.time()-t0:.0f}s]', flush=True)
sm = [m[2] for m in mins]
print(f'\nsigma_min: mean={np.mean(sm):.4f} std={np.std(sm):.4f} '
      f'range=[{min(sm):.4f},{max(sm):.4f}]')
off = sum(1 for x in sm if abs(x-0.25) > 0.02)
print(f'seats off-axis (>0.02 from 0.25): {off}/25')

print('\n=== 2. G nonvanishing across box ===')
NC2 = 1500
gvals = []
for sg in np.arange(0.08, 0.43, 0.07):
    for t in np.arange(6.0, 23.0, 3.0):
        s = sg + 1j*t; ss = (0.5-sg) + 1j*t
        G = det_at(ss, NC2)/det_at(s, NC2)
        gvals.append(abs(G))
print(f'  |G| over {len(gvals)} pts: min={min(gvals):.3f} '
      f'max={max(gvals):.3f}')

print('\n=== 3. R at t-edge 23..30 ===')
for sg in [0.10, 0.25, 0.40]:
    row = []
    for t in np.arange(23.0, 30.5, 1.5):
        s = sg + 1j*t
        row.append(abs(det_at(s, NC2)/complex(mp.zeta(2*s))))
    print(f'  sigma={sg:.2f}: ' + ' '.join(f'{x:.3f}' for x in row))
print(f'done [{time.time()-t0:.0f}s]')
