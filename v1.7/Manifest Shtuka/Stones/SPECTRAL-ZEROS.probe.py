# SPECTRAL-ZEROS — is det(I−L(s)) = 0 ⟺ ζ(2s) = 0 ?
#
# The sole uncertified field of DevinoidObligations: the bridge
# from the operator's spectrum to ζ. Three measurements:
#   1. zeros of det(I−L(s)) in the strip 0 < Re s < 1/2 — do they
#      land on halved ζ-zeros ρ/2, and are there EXTRAS?
#   2. det(I−B(s)) (bulk only) — nonvanishing in the strip? (then
#      every det(I−L) zero is a boundary-channel seat)
#   3. the ratio det(I−L(s))/ζ(2s) — nonvanishing? its structure
#      is the residual classical statement.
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
def detIB(s, NC):
    return np.linalg.det(EYE - B_at(s, NC))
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

# ζ-zeros ρ_k = 1/2 + i t_k (t_k to ~78) — expected seats at s = ρ/2
TZ = np.array([14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
               37.586176, 40.918719, 43.327073, 48.005150, 49.773832,
               52.970321, 56.446248, 59.347044, 60.831779, 65.112544,
               67.079810, 69.546402, 72.067158, 75.704691, 77.144840])
SEATS = 0.25 + 0.5j * TZ        # ρ_k/2 — expected det(I−L) zeros

NC = 800
print(f'=== 1. det(I−L) zeros vs ρ/2 — NC={NC} ===')
print('k      expected ρ/2            found det-zero          |Δ|        |det|')
matched, extras = [], []
for k, sz in enumerate(SEATS[:12]):
    z = refine_det(sz, NC)
    dz = abs(z - sz)
    matched.append(dz < 0.05)
    print(f'{k:2d}  {sz.real:.4f}{sz.imag:+.4f}i -> '
          f'{z.real:.5f}{z.imag:+.5f}i   {dz:.2e}   {abs(detIL(z,NC)):.1e}')

print('\n=== 2. extras? scan |det(I−L)| grid, minima off the seat list ===')
rs = np.linspace(0.05, 0.45, 25)
ys = np.linspace(0.5, 39.0, 200)
G = np.zeros((len(ys), len(rs)))
for j, y in enumerate(ys):
    for i, r in enumerate(rs):
        G[j, i] = abs(detIL(complex(r, y), NC))
# local minima along t-columns
extra = []
for i, r in enumerate(rs):
    col = G[:, i]
    for j in range(2, len(ys) - 2):
        if col[j] < col[j - 1] and col[j] < col[j + 1] and col[j] < 0.02 * np.median(col):
            z0 = complex(r, ys[j])
            z = refine_det(z0, NC)
            if abs(detIL(z, NC)) < 1e-6 and 0 < z.real < 0.5 and 0 < z.imag < 39.5:
                dseat = min(abs(z - s) for s in SEATS)
                if dseat > 0.02 and all(abs(z - e) > 0.02 for e in extra):
                    extra.append(z)
print(f'extra zeros found: {len(extra)}')
for z in extra[:10]:
    print(f'  {z.real:.5f}{z.imag:+.5f}i   |det|={abs(detIL(z,NC)):.1e}')

print('\n=== 3. det(I−B) nonvanishing in strip (bulk_ne_zero) ===')
minib = min(abs(detIB(complex(r, y), NC))
            for r in np.linspace(0.05, 0.45, 9)
            for y in np.linspace(2, 39, 40))
print(f'min |det(I−B)| over 9x40 strip grid: {minib:.3e}')

print('\n=== 4. ratio det(I−L)/ζ(2s) on the axis ===')
for y in [3, 5, 7, 9, 11, 13, 15, 17, 20]:
    s = 0.25 + 1j * y
    d = detIL(s, NC); z2 = zeta2(s)
    q = d / z2 if abs(z2) > 1e-12 else np.nan
    print(f't={y:5.1f}  |det|={abs(d):.3e}  |ζ(2s)|={abs(z2):.3e}  '
          f'ratio={q if np.isfinite(q) else np.nan}')
print(f'\n[{time.time()-t0:.0f}s]')
