# SCATTER-Q — identify Q via the parity split and the Maass channel.
#
# If R.L is the Gauss-map transfer operator (GKW fingerprint, SPECTRAL-ZEROS
# §6), then classically:
#   det(1 - L(s)) . det(1 + L(s)) = det(1 - L(s)^2)        (the -1^2 factorization)
#   det(1 - L) zeros: rho/2 (zeta channel) + EVEN Maass on Re=1/2 + s=1
#   det(1 + L) zeros: ODD Maass on Re=1/2
#   Q = det(1-L)/zeta(2s) should carry the s=1 zero and the Maass channel.
#
# PSL(2,Z) Maass spectral parameters r (lambda = 1/4 + r^2):
#   odd : 9.533695, 12.173008, 14.358510, 16.644260, 17.738563, 20.106696
#   even: 13.779751, 16.138073, 18.180917, 19.423481

import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
mp.mp.dps = 30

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

NC = 1600
def Lm(s):
    w = W_i[:, :NC] ** (-2.0 * s)
    return (np.einsum('in,inj->ij', w, R_max[:, :NC, :])
            + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0))
EYE = np.eye(nn)
def dm(s): L = Lm(s); return np.linalg.det(EYE - L)
def dp(s): L = Lm(s); return np.linalg.det(EYE + L)
def d2(s): L = Lm(s); return np.linalg.det(EYE - L @ L)

R_ODD  = [9.533695, 12.173008, 14.358510, 16.644260, 17.738563, 20.106696]
R_EVEN = [13.779751, 16.138073, 18.180917, 19.423481]
R_OFF  = [10.0, 11.0, 15.0, 19.0]

print("== Maass channel scan, s = 1/2 + ir ==")
print(f"{'r':>9} {'parity':>5} {'|det(1-L)|':>12} {'|det(1+L)|':>12}")
for r in R_ODD + R_EVEN + R_OFF:
    par = 'odd' if r in R_ODD else ('even' if r in R_EVEN else 'off')
    a, b = abs(dm(0.5 + 1j*r)), abs(dp(0.5 + 1j*r))
    print(f"{r:9.4f} {par:>5} {a:12.4e} {b:12.4e}")

print("\n== -1^2 identity: det(1-L)det(1+L) ?= det(1-L^2) ==")
for s in [0.4, 0.45, 0.35+3j, 0.4+6j]:
    a = dm(s)*dp(s); b = d2(s)
    print(f"s={s}: product={a:+.4e}  det(1-L^2)={b:+.4e}  ratio={a/b if abs(b)>0 else float('nan'):+.6f}")

print("\n== Q on Re=1/2: does Q carry the Maass zeros? ==")
for r in [9.533695, 13.779751, 17.738563, 10.0, 15.0]:
    s = 0.5 + 1j*r
    q = dm(s) / complex(mp.zeta(2*s))
    print(f"r={r:9.4f}  |Q|={abs(q):.4e}")
