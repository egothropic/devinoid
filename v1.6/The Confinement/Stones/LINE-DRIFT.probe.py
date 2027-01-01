# LINE-DRIFT — the `rate` field's instantiation data, measured
#
# ConfinementObligations.rate asks: ∃C α, 0<α ∧
#   eventually |(z N).re − 1/4| ≤ C·N^{−α}.
# Measured claim (the whole campaign): seats drift toward the line
# σ=1/4 as N^{−3/2}. This stone computes the RUNNING Newton seat
# z_g(N) on a moderately dense ladder and measures:
#   E_re(N) = |Re z_g(N) − 1/4| · N^{3/2}   (the `rate` constant)
#   E_z(N)  = |z_g(N) − z_∞| · N^{3/2}      (the full displacement)
#   E_ds(N) = |z_{n+1} − z_n| · n^{5/2}     (rung-to-rung increments
#                                            — coarse proxy for the
#                                            per-atom bound)
# If E_re is bounded -> the `rate` field instantiates at α=3/2 with
# C = sup E_re — measured constant, theorem shape already in Lean.
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1602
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

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=60):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

SEATS = np.array([14.134725, 30.424876, 43.327073, 49.773832]) / 2.0
KNAME = [0, 3, 7, 9]
LAD = np.arange(300, 1601, 50)          # moderately dense ladder

print('=== LINE-DRIFT: z_g(N) seats; E_re, E_z, E_ds ===')
for k, tk in zip(KNAME, SEATS):
    zs = []
    s = 0.25 + 1j * tk
    for N in LAD:
        s = newton(s, int(N), it=12)     # warm-start: seats drift smoothly
        zs.append(s)
    zs = np.array(zs)
    zinf = newton(zs[-1], 1600, it=30)   # polish the anchor rung
    E_re = np.abs(zs.real - 0.25) * LAD.astype(float) ** 1.5
    E_z = np.abs(zs - zinf) * LAD.astype(float) ** 1.5
    dz = np.abs(np.diff(zs))
    E_ds = dz * (LAD[:-1] + 50.0) ** 2.5     # N+Δ rung pair, Δ=50
    print(f'\nseat {k} (t={tk:.3f}):')
    print('    N      Re z(N)-1/4   E_re     |z-z1600|  E_z')
    for i in range(0, len(LAD), 4):
        print(f'  {LAD[i]:5d}  {zs[i].real-0.25:+.3e}  {E_re[i]:8.4f}'
              f'  {abs(zs[i]-zinf):9.2e}  {E_z[i]:7.3f}')
    print(f'  sup E_re = {E_re.max():.4f} (avg tail '
          f'{E_re[len(LAD)//2:].mean():.4f})   '
          f'sup E_z = {E_z.max():.3f}')
    print(f'  E_ds (rung-pair) sup = {E_ds.max():.3f}   '
          f'med = {np.median(E_ds):.3f}')
print(f'[{time.time()-t0:.0f}s]')
