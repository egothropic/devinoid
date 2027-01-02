# Q-IDENTIFY — what is Q = det(I−L)/ζ(2s) ?
#
# det(I−L) = Q·ζ(2s) with Q nonvanishing in-window. Identify Q:
#   1. profiles on three lines (axis Re=1/4, off Re=0.35, real
#      s∈(0.55,0.95)) — magnitude/phase structure
#   2. zeros/poles of Q in and near the strip (s=1/2 pole of ζ)
#   3. the pair/FE relation: det(I−L(pair s)) vs det(I−L(s))
#   4. candidate closed forms — const, linear, exponential,
#      det(I−B)-proportional
import numpy as np, mpmath as mp, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
mp.mp.dps = 30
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
def B_at(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    return np.einsum('in,inj->ij', w, R_max[:, :NC, :])
def L_at(s, NC):
    return (B_at(s, NC)
            + np.outer(zeta_h(2 * s), e0)
            + np.outer(zeta_h(2 * s + 1), d0))
def detIL(s, NC=1000):
    return np.linalg.det(EYE - L_at(s, NC))
def detIB(s, NC=1000):
    return np.linalg.det(EYE - B_at(s, NC))
def zeta2(s):
    return complex(mp.zeta(2 * mp.mpc(s.real, s.imag)))
def Q(s, NC=1000):
    z2 = zeta2(s)
    return detIL(s, NC) / z2 if abs(z2) > 1e-14 else np.nan

print('=== 1. Q profiles ===')
print('-- axis Re=0.25 --')
for y in [2, 4, 6, 8, 10, 12]:
    q = Q(0.25 + 1j * y)
    print(f't={y:5.1f}  Q={q.real:+.4f}{q.imag:+.4f}i  |Q|={abs(q):.4f}')
print('-- off-axis Re=0.35 --')
for y in [2, 4, 6, 8, 10, 12]:
    q = Q(0.35 + 1j * y)
    print(f't={y:5.1f}  Q={q.real:+.4f}{q.imag:+.4f}i  |Q|={abs(q):.4f}')
print('-- real s (2s real, ζ>1) --')
for x in [0.55, 0.6, 0.65, 0.7, 0.8, 0.9, 0.95]:
    q = Q(x)
    print(f's={x:4.2f}  Q={q.real:+.4f}{q.imag:+.4f}i')

print('\n=== 2. Q near s=1/2 (ζ(2s) pole -> Q zero?) ===')
for x in [0.48, 0.49, 0.501, 0.505, 0.51, 0.52]:
    q = Q(x)
    print(f's={x:5.3f}  Q={q.real:+.6f}{q.imag:+.6f}i  |Q|={abs(q):.4e}')

print('\n=== 3. pair/FE: det(I−L(pair s)) vs det(I−L(s)) ===')
for y in [5.0, 10.0]:
    s = 0.25 + 1j * y
    ps = 0.5 - np.conj(s)          # pair s
    d, dp = detIL(s), detIL(ps)
    print(f's={s.real:.2f}+{y:.0f}i  det={d.real:+.3e}{d.imag:+.3e}i')
    print(f'  pair={ps.real:.2f}{ps.imag:+.0f}i  det={dp.real:+.3e}{dp.imag:+.3e}i'
          f'   det(pair)/conj(det)={dp/np.conj(d):.4f}')
    # off-axis too
    s = 0.35 + 1j * y; ps = 0.5 - np.conj(s)
    d, dp = detIL(s), detIL(ps)
    print(f's=0.35+{y:.0f}i   det(pair)/conj(det)={dp/np.conj(d):.4f}')

print('\n=== 4. candidate fits on real s ===')
xs = np.array([0.55, 0.6, 0.65, 0.7, 0.8, 0.9, 0.95])
qs = np.array([Q(x) for x in xs])
A = np.stack([np.ones_like(xs), xs, xs ** 2, np.log(xs)], 1)
c, *_ = np.linalg.lstsq(A, np.log(np.abs(qs)), rcond=None)
print(f'log|Q| ≈ {c[0]:+.3f} {c[1]:+.3f}s {c[2]:+.3f}s² {c[3]:+.3f}ln s')
for x, q in zip(xs, qs):
    db = detIB(x)
    print(f's={x:4.2f}  |Q|={abs(q):.4f}  det(I−B)={db.real:+.3f}{db.imag:+.3f}i'
          f'  Q/det(I−B)={q/db:.4f}')
print(f'\n[{time.time()-t0:.0f}s]')
