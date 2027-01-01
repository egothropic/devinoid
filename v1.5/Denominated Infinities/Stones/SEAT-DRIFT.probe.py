# SEAT-DRIFT — the single Newton-refined zero at sigma=0.2552 (NC=400)
# says read-zeros sit OFF the axis at finite NC.  Measure the
# displacement law:
#
#  A. sigma_k(NC) per seat, NC = 100,200,400,800:
#     does delta_k(NC) = |sigma_k - 1/4| -> 0 as a power law?
#     (ISLAND-EDGE's NC^-2.5 edge drift predicts the same exponent
#      for the zero's migration.)
#
#  B. pairing at finite NC: the mirror image g(1/2 - conj(s)) = ?
#     is a displaced zero's mirror ALSO a zero (a true 2-orbit that
#     collapses at NC -> inf), or does the read's pairing only hold
#     asymptotically?
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 800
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

R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = (nodes[:, None] + ns_all[None, :])
EYE = np.eye(nn)
RHOS = np.array([14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
                 37.586178, 40.918719, 43.327073, 48.005150, 49.773832,
                 52.970321, 56.446248, 59.347040, 60.831779, 65.112544])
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

NCS = [100, 200, 400, 800]
print('=== A. seat sigma_k(NC) — Newton from (1/4, rho_k/2) ===')
print('seat    t_k     ' + ''.join(f'   sig@NC{c:<5}' for c in NCS))
traj = {}
for k, tk in enumerate(SEATS[:10]):
    row = [newton(0.25 + 1j * tk, c)[0] for c in NCS]
    traj[k] = row
    print(f'{k:3d}  {tk:7.3f}  ' + '   '.join(
        f'{z.real:+.5f}' for z in row), flush=True)

print('\ndelta = |sig - 1/4| vs NC, decay exponent alpha per seat:')
for k, row in traj.items():
    d = [max(abs(z.real - 0.25), 1e-16) for z in row]
    al = [-np.log(d[i + 1] / d[i]) / np.log(NCS[i + 1] / NCS[i])
          for i in range(len(NCS) - 1) if d[i] > 0 and d[i + 1] > 0]
    print(f'seat {k:2d}: ' + '  '.join(f'{v:.2e}' for v in d)
          + (f'   alpha ~ {np.mean(al):.2f}' if al else '   (pinned)'))

print('\n=== B. pairing at NC=400: does the mirror of a zero vanish? ===')
for k in range(4):
    z = traj[k][2]                     # NC=400 zero
    sm = (0.5 - z.real) + 1j * z.imag  # Angzarr mirror sigma -> 1/2 - sigma
    gm = g_at(np.array([sm]), 400)[0]
    gz = g_at(np.array([z]), 400)[0]
    # functional-equation style check: |g(s*)| vs |g(s)|
    print(f'seat {k}: z=({z.real:+.5f},{z.imag:.3f}) |g|={abs(gz):.2e}   '
          f'mirror ({sm.real:+.5f},{sm.imag:.3f}) |g|={abs(gm):.2e}   '
          f'ratio {abs(gm)/max(abs(gz),1e-30):.1e}')
print(f'\ndone [{time.time() - t0:.0f}s]')
