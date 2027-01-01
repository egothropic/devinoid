# NUMERATOR-DERIVED — can the spiral's amplitude numerator be
# COMPUTED from the object's atoms rather than FIT from the spiral?
#
# The eve clause:  z_k(N) − z_k(∞) ~ A_k·N^{−3/2}·e^{−i(2t_k ln N+φ)}
#   linearized:  z(N) − z∞ ≈ −g_N(z∞)/g'(z∞)
#   ⇒ the numerator  NUM_k(N) = g_N(z_k(∞))  is directly evaluable
#   — no fitting.  Predictions:
#   P1: |NUM_k(N)| ~ C_k·N^{−3/2},  C_k = A_k·|g'_k| ≈ 0.13·t_k
#   P2: arg NUM_k(N) rotates at  −2t_k·ln N   (TAIL-ARITHMETIC Cor.A)
#   P3: a_k = (3/2)·C_k  is the per-seat atom-coefficient of the
#       tail law  δg_N ≈ a_k·(2/3)·N^{−3/2}  — is a_k structured?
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
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)
SEATS = np.array([14.134725, 21.022040, 25.010858, 30.424876,
                  32.935062, 37.586178, 40.918719, 43.327073,
                  48.005150, 49.773832]) / 2.0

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

LAD = np.unique(np.round(np.exp(np.linspace(np.log(150), np.log(1400), 14))).astype(int))
print('=== NUMERATOR-DERIVED: g_N(z_inf) computed, not fit ===')
print('ladder:', list(LAD))
hdr = f'{"k":>3} {"t_k":>7} | {"C_k":>7} {"alpha":>6} {"C/t":>6} | {"w-fit":>7} {"-2t":>7} | {"a_k":>7} {"a/t":>6}'
print(hdr); print('-' * len(hdr))
for k, tk in enumerate(SEATS):
    zinf = newton(0.25 + 1j * tk, 1600)
    NUM = np.array([g_at(np.array([zinf]), int(n))[0] for n in LAD])
    lnN = np.log(LAD)
    # magnitude fit  |NUM| ~ C·N^{-a}
    ok = np.abs(NUM) > 0
    cf = np.polyfit(lnN[ok], np.log(np.abs(NUM[ok])), 1)
    alpha, Ck = -cf[0], np.exp(cf[1])
    # phase fit  arg NUM ~ w·ln N + b   (unwrap against predicted sign)
    ph = np.unwrap(np.angle(NUM))
    wf = np.polyfit(lnN, ph, 1)
    wfit = wf[0]
    ak = Ck * 1.5
    print(f'{k:3d} {tk:7.3f} | {Ck:7.4f} {alpha:6.2f} {Ck/tk:6.4f} | '
          f'{wfit:7.3f} {-2*tk:7.3f} | {ak:7.4f} {ak/tk:6.4f}')
print(f'\n[{time.time()-t0:.0f}s] if C_k/t_k ~ 0.13 and w ≈ −2t: the numerator')
print('is COMPUTED, and the eve clause owes only |g′_k| uniformity.')
