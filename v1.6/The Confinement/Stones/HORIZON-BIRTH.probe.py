# HORIZON-BIRTH — does NC->inf mint seats the rungs never tracked?
#
# confinement's completeness clause: a "birth event at the horizon" =
# a zero of g_inf with no finite-stage ancestor. Finite analog: count
# minima of |g_N| on the sigma=1/4 line per rung — conserved count +
# all minima tracking into seats = no births at accessible NC.
# SEAT-ELEMENT measured 44 minima at NC>=400 — this traces the COUNT
# vs N and flags newcomers/deaths between consecutive rungs.
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1600
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))
R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)
TS = np.linspace(5.0, 55.0, 2001)           # the t-window on sigma=1/4
NCS = [300, 600, 1000, 1400]
CH = 400                                     # t-batch size

def g_line(NC):
    out = []
    for lo in range(0, len(TS), CH):
        sarr = 0.25 + 1j * TS[lo:lo + CH]
        w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
        Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
        S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
        av = np.stack([zeta_h(2 * s) for s in sarr])
        out.append(np.abs(np.einsum('j,mjk,mk->m', e0, S, av) - 0.5))
    return np.concatenate(out)

def minima(mag, tol=0.15):
    # local minima of |g| below tol on the grid
    idx = []
    for j in range(2, len(mag) - 2):
        if (mag[j] < mag[j - 1] and mag[j] < mag[j + 1]
                and mag[j] < mag[j - 2] and mag[j] < mag[j + 2]
                and mag[j] < tol):
            idx.append(TS[j])
    return np.array(idx)

print('=== HORIZON-BIRTH: minimum census of |g_N| vs rung ===')
prev = None
for NC in NCS:
    ms = minima(g_line(NC))
    if prev is None:
        print(f'NC={NC:5d}: {len(ms):3d} minima (first census)')
    else:
        # match minima lists by proximity (dt < 0.06)
        new = [m for m in ms if np.min(np.abs(prev - m)) > 0.06]
        dead = [p for p in prev if np.min(np.abs(ms - p)) > 0.06]
        print(f'NC={NC:5d}: {len(ms):3d} minima | births: {len(new)} '
              f'{[f"{m:.2f}" for m in new]} | deaths: {len(dead)} '
              f'{[f"{d:.2f}" for d in dead]}')
    prev = ms
print(f'\n[{time.time()-t0:.0f}s] count conserved + drift-only movement '
      '= no horizon minting at accessible NC; births = new families.')
