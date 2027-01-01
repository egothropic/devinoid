# SECOND-PHASE — unmask NUM's beat partner
#
# DENSE-LADDER: |NUM| oscillates => >= 2 tail terms with near-equal
# phase velocities. Normalize the primary spiral out:
#   r(N) = NUM(N) * N^{3/2} * e^{+i*2t*ln N}
# Single term => r ~ const. Deviation = the partner:
#   r(N) = A + B*N^{-k}*e^{i*(dth*ln N + psi)}
# Measured: |r|'s drift (kappa), arg(r)'s drift (dth = theta - 2t).
# The partner's ABSOLUTE phase velocity = 2t + dth.
# Candidates: m_k fold-in / QED O-term (same velocity - can't beat!) /
# EM-resummation error (non-oscillating - beats at full 2t) /
# reflection/conjugate term (velocity -2t => relative -4t).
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
SEATS = [7.0674, 10.5110, 15.2124]
NCS = np.arange(200, 1450, 25)

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=80):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

print('=== SECOND-PHASE: r(N) = NUM.N^{3/2}.e^{i.2t.lnN} ===')
print('    const r = single spiral; drifting arg(r) = partner beat')
hdr = f'{"k":>3} {"t":>6} | {"<|r|>":>6} {"|r|decay":>7} {"darg/dlnN":>9} | {"read":>22}'
print(hdr); print('-' * len(hdr))
for k, tk in enumerate(SEATS):
    zinf = newton(0.25 + 1j * tk, 1600)
    nums = np.array([g_at(np.array([zinf]), int(N))[0] for N in NCS])
    lnN = np.log(NCS.astype(float))
    r = nums * NCS ** 1.5 * np.exp(2j * tk * lnN)
    # drift of |r|: fit log|r| vs lnN over upper half (partner decays)
    hi = NCS >= 700
    if np.any(np.abs(r[hi]) > 0):
        kl_, _ = np.polyfit(lnN[hi], np.log(np.abs(r[hi])), 1)
    else:
        kl_ = 0.0
    ph = np.unwrap(np.angle(r))
    dth, _ = np.polyfit(lnN, ph, 1)
    read = (f'partner vel {2*tk+dth:.2f}')
    print(f'{k:3d} {tk:6.2f} | {np.mean(np.abs(r)):6.3f} '
          f'{-kl_:7.3f} {dth:9.3f} | {read:>22}')
print(f'\n[{time.time()-t0:.0f}s] darg ~ 0 => partner shares 2t weave '
      '(QED-family); ~ -4t => conjugate partner; ~ -2t => '
      'non-oscillating partner (EM/error floor); other => new family.')
