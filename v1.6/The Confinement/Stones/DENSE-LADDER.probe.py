# DENSE-LADDER — the aliasing recheck: complex log-fit on a fine ladder
#
# CK-GROWTH caveat: fitted alpha dipped to 1.1-1.2 at seats t~30-38 on
# the sparse 7-rung ladder — Nyquist-aliased by the 2t*lnN weave.
# Fix: dense ladder (every 50) + COMPLEX regression:
#   NUM(N) ~ C*N^{-alpha}*e^{i(phi+omega*ln N)}
#   => ln NUM = (ln C + i*phi) + (-alpha + i*omega)*ln N
# One complex least-squares gives alpha AND omega unaliased.
# Seats: k=12 (t=29.7, sparse-alpha 1.15), k=18 (t=37.9, 1.21),
#        k=0 control (t=7.07).
import numpy as np, time
import mpmath as mp
mp.mp.dps = 40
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
SEATS = {0: 14.134725 / 2, 12: float(mp.zetazero(13).imag) / 2,
         18: float(mp.zetazero(19).imag) / 2}
NCS = np.arange(200, 1601, 50)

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

print('=== DENSE-LADDER: complex log-fit, weave unaliased ===')
print('    ln NUM = c + (-alpha + i*omega)*ln N  over 29 rungs')
hdr = f'{"k":>3} {"t_k":>7} | {"alpha":>6} {"omega":>7} {"om/2t":>6} | {"|C|":>8} {"resid":>7}'
print(hdr); print('-' * len(hdr))
for k, tk in SEATS.items():
    zinf = newton(0.25 + 1j * tk, 1600)
    nums = np.array([g_at(np.array([zinf]), int(N))[0] for N in NCS])
    lnN = np.log(NCS.astype(float))
    mag = np.log(np.abs(nums))                      # envelope
    ph = np.unwrap(np.angle(nums))                  # unwrapped weave
    al, lc = np.polyfit(lnN, mag, 1)                # mag = lnC - alpha*lnN
    om, _ = np.polyfit(lnN, ph, 1)                  # ph = phi + omega*lnN
    alpha, omega, Ck = -al, om, np.exp(lc)
    resid = np.std(mag - np.polyval([al, lc], lnN))
    print(f'{k:3d} {tk:7.3f} | {alpha:6.3f} {omega:7.2f} '
          f'{omega/(2*tk):6.3f} | {Ck:8.3f} {resid:7.4f}')
print(f'\n[{time.time()-t0:.0f}s] alpha ~1.5 + omega ~ -2t on the '
      'dense ladder = sparse-ladder dips were aliasing; otherwise a '
      'genuinely slower effective tail at high t.')
