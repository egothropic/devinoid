# SEAT-ELEMENT — does the element exist?  confinement as
# Pi k : Nat, IsNull(delta_k).  The element would be made of:
#
#  1. z_k(NC) converging to a limit zero in BOTH coordinates
#     (sigma -> 1/4 AND t -> rho_k/2, the known seat height)
#  2. a per-seat rate law delta_k(NC) ~ C_k * NC^{-alpha_k}
#     with alpha_k ~ 3/2 — and how C_k grows in k decides
#     whether the forall-uniformity is reachable
#  3. seat-count conservation in NC (no zeros born/lost at the
#     horizon edge in-window)
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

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
R_max = np.stack(R_max)
W_i = (nodes[:, None] + ns_all[None, :])
EYE = np.eye(nn)
print(f'R_max built [{time.time() - t0:.0f}s]', flush=True)

RHOS = np.array([14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
                 37.586178, 40.918719, 43.327073, 48.005150, 49.773832,
                 52.970321, 56.446248, 59.347040, 60.831779, 65.112544,
                 67.079811, 69.546402, 72.067158, 75.704691, 77.144840])
SEATS = RHOS / 2.0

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
    return s, abs(g_at(np.array([s]), NC)[0])

NCS = [200, 400, 800, 1200]
print('=== seat trajectories z_k(NC) = sig + it ===')
hdr = 'seat    rho_k/2  ' + ''.join(
    f'|   NC{c}: sig-1/4   t-rho/2' for c in NCS)
print(hdr)
Ck, Ak = [], []
for k, tk in enumerate(SEATS[:15]):
    zs = [newton(0.25 + 1j * tk, c)[0] for c in NCS]
    ds = [z.real - 0.25 for z in zs]
    dts = [z.imag - tk for z in zs]
    print(f'{k:3d}  {tk:8.3f} ' + '   '.join(
        f'{d:+.2e} {dt:+.2e}' for d, dt in zip(ds, dts)), flush=True)
    ad = [abs(v) for v in ds]
    if min(ad) > 1e-12:
        al = [-np.log(ad[i + 1] / ad[i]) / np.log(NCS[i + 1] / NCS[i])
              for i in range(len(NCS) - 1)]
        Ck.append(ad[-1] * NCS[-1] ** 1.5)
        Ak.append(np.mean(al))

print('\n=== per-seat rate law summary ===')
print(f'alpha_k (sigma drift): mean {np.mean(Ak):.2f}  '
      f'range [{min(Ak):.2f},{max(Ak):.2f}]')
print(f'C_k = delta_k(1200)*1200^1.5 — growth in k (tail-mass const):')
for i, c in enumerate(Ck):
    print(f'  seat {i:2d}: C_k = {c:.3e}')

print('\n=== seat-count conservation: |g| minima on-axis per NC ===')
Tg = np.linspace(5, 70, 4000)
for c in [200, 400, 1200]:
    gg = np.abs(g_at(0.25 + 1j * Tg, c))
    n = sum(1 for i in range(2, len(Tg) - 2)
            if gg[i] < gg[i - 1] and gg[i] < gg[i + 1] and gg[i] < 0.3)
    print(f'NC={c}: |g| minima (<0.3) in t in [5,70]: {n}')
print(f'\ndone [{time.time() - t0:.0f}s]')
