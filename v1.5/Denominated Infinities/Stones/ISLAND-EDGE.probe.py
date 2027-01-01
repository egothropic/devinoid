# ISLAND-EDGE — cells or precision? Track the Re M11 = 1/2 isotherm arc
# sigma_edge(NC) at each seat height as the accretion depth NC refines.
#
#   continuum read : edge(NC) = edge(oo) + O(NC^{-(1+2s)})  (horizon law);
#                    increments follow the smooth tail envelope
#   substrate cells: edge pinned / locks / jumps at cell turnovers —
#                    increments sparse or anomalously decaying
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

NMAX = 1200
ns_all = np.arange(1, NMAX + 1)

NZ = 256
MZ = np.arange(NZ)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + NZ
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))

print('building R_max ...', flush=True)
R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
W_i = (nodes[:, None] + ns_all[None, :])         # 61 x NMAX
EYE = np.eye(nn)

def g_batch(sarr, RNC, NC):
    """g at a vector of s values: returns (len(sarr),) complex."""
    sarr = np.asarray(sarr)
    w = W_i[None, :, :NC] ** (-2.0 * sarr[:, None, None])   # m x 61 x NC
    Bm = np.einsum('min,inj->mij', w, RNC)                  # m x 61 x 61
    av = np.stack([zeta_h(2 * s) for s in sarr])            # m x 61
    Res = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    return np.einsum('j,mjk,mk->m', e0, Res, av) - 0.5

def edge_at(t, NC, lo=0.05, hi=0.48, M=90):
    RNC = np.stack([R[:NC] for R in R_max])
    sg = np.linspace(lo, hi, M)
    rv = g_batch(sg + 1j * t, RNC, NC).real
    out = []
    for k in range(M - 1):
        if rv[k] * rv[k + 1] < 0:
            a_, b_, fa_ = sg[k], sg[k + 1], rv[k]
            for _ in range(36):
                m = 0.5 * (a_ + b_); fm = g_batch([m + 1j * t], RNC, NC).real[0]
                if fa_ * fm <= 0: b_ = m
                else: a_, fa_ = m, fm
            out.append(0.5 * (a_ + b_))
    return out

SEATS = [10.51, 15.19, 20.50]
t0 = time.time()
for tseat in SEATS:
    series = []
    for NC in list(range(60, 401, 2)) + list(range(425, NMAX + 1, 25)):
        series.append((NC, edge_at(tseat, NC)))
    print(f'\n=== seat t={tseat} ===')
    prev = None
    for NC, es in series:
        if es:
            e = es[0]
            tag = '' if prev is None else f'  d={e - prev:+.3e}'
            prev = e
            print(f'  NC={NC:4d}  edge={e:.10f}  nedges={len(es)}{tag}', flush=True)
        else:
            print(f'  NC={NC:4d}  no crossing', flush=True)
    import math
    sel = [(NC, es[0]) for NC, es in series if 100 <= NC <= 400 and es]
    if len(sel) > 3:
        ncs = [c for c, _ in sel]; e_ = [e for _, e in sel]
        d = np.abs(np.diff(e_))
        pos = d > 0
        mid = np.array([math.log(0.5 * (ncs[k] + ncs[k + 1])) for k in range(len(d)) if pos[k]])
        slope, _ = np.linalg.lstsq(np.vstack([mid, np.ones(len(mid))]).T,
                                   np.log(d[pos]), rcond=None)[0]
        med = np.median(d[pos]); spikes = int(np.sum(d > 10 * med))
        zero = int(np.sum(d == 0))
        print(f'  |inc| ~ NC^{slope:.2f}   spikes>10x: {spikes}/{len(d)}   '
              f'zero-inc: {zero}   max={d.max():.2e} med={med:.2e}')
print(f'\ndone [{time.time() - t0:.0f}s]')
