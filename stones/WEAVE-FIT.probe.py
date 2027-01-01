# WEAVE-FIT — the fourth constant.  Each seat-zero's NC-trajectory
# should be a LOG-SPIRAL into the axis:
#
#   dz_k(N) = z_k(N) - z_k(inf)  ~  A_k * N^{-3/2} * e^{i(w ln N + phi)}
#
# because the accreting cell n weighs n^{-2s} = n^{-2sigma} *
# e^{-2it ln n}: the tail rotates in ln N at frequency ~ 2t_k.
# Fit per seat:  slope of ln|dz| vs ln N  -> alpha  (want -3/2)
#                slope of arg dz vs ln N  -> omega  (want ~ 2 t_k)
#                amplitude A_k = exp(intercept) -> A_k/t_k (~ 2/pi?)
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1600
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
print(f'R built [{time.time() - t0:.0f}s]', flush=True)

RHOS = np.array([14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
                 37.586178, 40.918719, 43.327073, 48.005150, 49.773832])
SEATS = RHOS / 2.0

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=40):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

# dense ladder: Dln = 0.0432 < pi/(2*t_max) for all seats (Nyquist 72.7)
NCL = np.unique(np.round(np.exp(np.linspace(np.log(250), np.log(1600), 44))).astype(int))
print('NC ladder:', NCL[:8], '...', NCL[-3:], flush=True)

print(f'\n{"seat":>4} {"t_k":>7} {"alpha":>7} {"omega":>7} {"2t_k":>6} '
      f'{"A_k":>9} {"A_k/t_k":>8} {"A/(t/2pi)":>9}')
for k, tk in enumerate(SEATS[:10]):
    z0 = 0.25 + 1j * tk
    zinf = newton(z0, NMAX)
    zs = []
    zprev = z0
    for c in NCL[:-1]:
        zprev = newton(zprev, c, it=25)
        zs.append(zprev)
    zs = np.array(zs)
    Ns = NCL[:-1].astype(float)
    dz = zs - zinf
    mdz = np.abs(dz)
    ok = mdz > mdz.max() * 1e-3          # mask spiral nodes
    lN = np.log(Ns[ok])
    a_fit, lnA = np.polyfit(lN, np.log(mdz[ok]), 1)          # alpha, ln A
    w_fit, ph = np.polyfit(lN, np.unwrap(np.angle(dz))[ok], 1)  # omega
    A = np.exp(lnA)
    print(f'{k:4d} {tk:7.3f} {a_fit:7.2f} {w_fit:7.2f} {2*tk:6.2f} '
          f'{A:9.2e} {A/tk:8.4f} {A/(2*tk/np.pi):9.4f}', flush=True)
print(f'\ndone [{time.time() - t0:.0f}s]')
