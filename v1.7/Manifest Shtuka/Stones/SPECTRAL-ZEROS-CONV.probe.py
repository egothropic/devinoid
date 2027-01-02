# SPECTRAL-ZEROS-CONV — does det(I−L)'s zero set CONVERGE to ρ/2
# as NC→∞, and does Q = det(I−L)/ζ(2s) converge to a fixed
# nonvanishing function?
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
def detIL(s, NC):
    return np.linalg.det(EYE - L_at(s, NC))
def zeta2(s):
    return complex(mp.zeta(2 * mp.mpc(s.real, s.imag)))
def refine_det(s0, NC, h=2e-4, it=40):
    s = s0
    for _ in range(it):
        f0 = detIL(s, NC)
        fp = (detIL(s + h, NC) - detIL(s - h, NC)) / (2 * h)
        if abs(fp) < 1e-18 or abs(f0) < 1e-14:
            break
        s -= f0 / fp
    return s

TZ = np.array([14.134725, 21.022040, 25.010858, 30.424876,
               32.935062, 37.586176])
SEATS = 0.25 + 0.5j * TZ
print('=== NC convergence of det(I−L) zeros (|Δ| to ρ/2) ===')
print('seat    NC=200      NC=400      NC=800      NC=1600     exponent est')
for k, sz in enumerate(SEATS):
    ds = []
    for NC in [200, 400, 800, 1600]:
        z = refine_det(sz, NC)
        ds.append(abs(z - sz))
    p = np.polyfit(np.log([200, 400, 800, 1600]), np.log(ds), 1)[0]
    print(f'k={k}    {ds[0]:.2e}    {ds[1]:.2e}    {ds[2]:.2e}    '
          f'{ds[3]:.2e}    N^{{{p:.2f}}}')

print('\n=== Q = det(I−L)/ζ(2s) across NC (converging function?) ===')
for y in [5.0, 10.0, 15.0]:
    s = 0.25 + 1j * y
    z2 = zeta2(s)
    line = f't={y:5.1f}: '
    for NC in [200, 400, 800, 1600]:
        q = detIL(s, NC) / z2
        line += f'{NC}:{q.real:+.4f}{q.imag:+.4f}i  '
    print(line)

print('\n=== det(I−B) values on axis (bulk factor shape) ===')
for y in [5.0, 10.0, 20.0, 30.0]:
    s = 0.25 + 1j * y
    db = np.linalg.det(EYE - B_at(s, 800))
    print(f't={y:5.1f}  det(I−B)={db.real:+.4f}{db.imag:+.4f}i  |dB|={abs(db):.4f}')
print(f'\n[{time.time()-t0:.0f}s]')
