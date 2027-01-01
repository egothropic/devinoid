# THE-LIMIT-STATEMENT — does sigma_min(NC) -> 0.25 exactly?
# The strongest remaining tooth: the dip's sigma-location as a
# function of truncation depth. If sigma_min(NC) converges to
# exactly 1/4, on-axis residence is a measured LIMIT, not just
# a measured window. Control: a non-seat t must NOT converge.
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
    # coarse scan then golden-section refine
    best = (1e9, None)
    for sg in np.arange(lo, hi+1e-9, 0.02):
        v = abs(det_at(sg + 1j*t, NC))
        if v < best[0]: best = (v, sg)
    a, b = best[1]-0.025, best[1]+0.025
    for _ in range(20):
        c = b - (b-a)*0.618; d = a + (b-a)*0.618
        if abs(det_at(c+1j*t,NC)) < abs(det_at(d+1j*t,NC)):
            b = d
        else:
            a = c
    return (a+b)/2, abs(det_at((a+b)/2+1j*t, NC))

gam = [float(mp.im(mp.zetazero(k))) for k in range(1, 9)]
print('=== sigma_min(NC) per seat ===')
print(f'{"k":>3} {"t*":>7}  ' + '  '.join(f'NC={n}' for n in [500,1500,3000,4500]))
seqs = {}
for k, g in enumerate(gam, 1):
    tk = g/2.0
    row = []
    for NC in [500, 1500, 3000, 4500]:
        sm, vm = sigma_min(tk, NC)
        row.append((sm, vm))
    seqs[k] = (tk, row)
    print(f'{k:3d} {tk:7.3f}  ' +
          '  '.join(f'{sm:.4f}' for sm,_ in row) +
          f'   |det|mins ' + ' '.join(f'{vm:.1e}' for _,vm in row),
          flush=True)
print('\n=== control: non-seat heights ===')
for t in [9.0, 13.5, 17.5]:
    row = []
    for NC in [500, 1500, 3000]:
        sm, vm = sigma_min(t, NC)
        row.append((sm, vm))
    print(f't={t}: sigma_min ' + ' '.join(f'{sm:.4f}' for sm,_ in row)
          + '   |det| ' + ' '.join(f'{vm:.1e}' for _,vm in row),
          flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
