# MAASS-LOCUS — where is det(I_2+M)=0 near the even-Maass radii?
# The census dips were on the FULL det(1+L) = det(1+B).det(I_2+M);
# det(1+B) is NOT zero-free at sigma=0.5 (outside FACTOR-LOCUS strip).
# Scan |det(I_2+M)| and |det(1+L)| proxies on a window around each r.
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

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
EVEN = [9.53370, 12.17300, 14.42051]
NC = 800

def Mmat(sarr):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    a1 = np.stack([zeta_h(2 * s) for s in sarr])
    a2 = np.stack([zeta_h(2 * s + 1) for s in sarr])
    return (np.einsum('j,mjk,mk->m', e0, S, a1),
            np.einsum('j,mjk,mk->m', d0, S, a1),
            np.einsum('j,mjk,mk->m', e0, S, a2),
            np.einsum('j,mjk,mk->m', d0, S, a2))

def detB(sarr):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    return np.linalg.det(EYE[None] - Bm)

tt = np.linspace(-0.15, 0.15, 61)
for r in EVEN:
    sarr = 0.5 + 1j * (r + tt)
    m11, m12, m21, m22 = Mmat(sarr)
    dp = np.abs((1 + m11) * (1 + m22) - m12 * m21)
    db = np.abs(detB(sarr))
    j = int(np.argmin(dp))
    print(f'r={r}: min|det(I2+M)| = {dp[j]:.3e} at dt={tt[j]:+.4f} '
          f'(det1B there: {db[j]:.3e});  |det(I2+M)| at r exact: '
          f'{dp[30]:.3e}')
    # report the three smallest local minima
    idx = np.argsort(dp)[:4]
    for jj in sorted(idx):
        print(f'      dip dt={tt[jj]:+.4f}  |dIpM|={dp[jj]:.3e}  '
              f'|d1B|={db[jj]:.3e}')
