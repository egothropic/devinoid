# FACTOR-LOCUS — where do the zeros of each Weinstein-Aronszajn
# factor live in sigma?  det(1-L) = det(1-B) . det(I2-M),
# det(I2-M) = (M11 - 1/2)/s.  det-zeros = B-zeros (sea) U g-zeros
# (seats, g = M11 - 1/2).  The pairing s -> (1/2 - s*) forces
# off-axis zeros into mirrored pairs; axis sigma = 1/4.
#
# Question: which factor's zeros sit on the axis, which off?
#   - if the sea's B-zeros are off-axis, they exist as Angzarr
#     2-orbits and confinement = the seat factor escaping them
#   - if everything is on-axis, the measured confinement is
#     whole-spectrum, and the seat/sea split is only the count
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NC = 400
ns_all = np.arange(1, NC + 1)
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

R = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
RNC = np.stack(R)
W_i = (nodes[:, None] + ns_all[None, :])
EYE = np.eye(nn)

def pieces(sarr, want_g):
    sarr = np.asarray(sarr)
    out_dB = np.empty(len(sarr), complex)
    out_g = np.empty(len(sarr), complex) if want_g else None
    CH = 800
    for a in range(0, len(sarr), CH):
        ss = sarr[a:a + CH]
        w = W_i ** (-2.0 * ss[:, None, None])
        Bm = np.einsum('min,inj->mij', w, RNC)
        M = EYE[None] - Bm
        out_dB[a:a + CH] = np.linalg.det(M)
        if want_g:
            S = np.linalg.solve(M, EYE[None].repeat(len(ss), 0))
            av = np.stack([zeta_h(2 * s) for s in ss])
            out_g[a:a + CH] = np.einsum('j,mjk,mk->m', e0, S, av) - 0.5
    return out_dB, out_g

# coarse (sigma, t) grid -> local |f| minima
NS_, NT_ = 420, 260
SG = np.linspace(0.02, 0.48, NS_)
TG = np.linspace(1.0, 60.0, NT_)
S2 = (SG[:, None] + 1j * TG[None, :]).ravel()
dB, g = pieces(S2, want_g=True)
dB = dB.reshape(NS_, NT_); g = g.reshape(NS_, NT_)

def minima(F, rel=0.15):
    """local minima of |F| below rel * local contrast."""
    A = np.abs(F)
    out = []
    for i in range(1, NS_ - 1):
        for j in range(1, NT_ - 1):
            if (A[i, j] <= A[i - 1:i + 2, j - 1:j + 2].min()
                    and A[i, j] < rel * A[max(i - 8, 0):i + 9, j].max()):
                out.append((i, j))
    return out

def refine(f1d, s0, h=2e-3, it=40):
    """complex Newton on scalar analytic f."""
    s = s0
    for _ in range(it):
        f0 = f1d(np.array([s]))[0]
        fp = (f1d(np.array([s + h]))[0] - f1d(np.array([s - h]))[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-13:
            break
        s -= f0 / fp
    return s, abs(f1d(np.array([s]))[0])

def f_dB(ss):
    d, _ = pieces(ss, want_g=False)
    return d

def f_g(ss):
    _, gg = pieces(ss, want_g=True)
    return gg

print(f'grid {NS_}x{NT_} built [{time.time() - t0:.0f}s]', flush=True)

res = {}
for name, F, f1d in [('det(1-B)', dB, f_dB), ('g=M11-1/2', g, f_g)]:
    mins = minima(F)
    zeros = []
    for i, j in mins:
        s0 = SG[i] + 1j * TG[j]
        sz, fz = refine(f1d, s0)
        if fz < 1e-4 and 0.0 < sz.real < 0.5:
            zeros.append(sz)
    # dedupe
    zeros = sorted(zeros, key=lambda s: s.imag)
    ded = []
    for z in zeros:
        if not ded or abs(z - ded[-1]) > 0.05:
            ded.append(z)
    sig = np.array([z.real for z in ded])
    res[name] = ded
    onax = np.abs(sig - 0.25) < 0.01
    print(f'\n=== {name}: {len(ded)} zeros t<=60, NC={NC} ===')
    print(f'on-axis |sig-1/4|<0.01: {onax.sum()}/{len(ded)}')
    if len(ded):
        print(f'sigma spread: min {sig.min():.4f}  max {sig.max():.4f}  '
              f'mean {sig.mean():.4f}')
        off = [(z.real, z.imag) for z in ded if abs(z.real - 0.25) >= 0.01]
        if off:
            print(f'off-axis zeros: {[(round(a,4), round(b,2)) for a, b in off[:30]]}')
            # pairing check: each off-axis zero should mirror at 1/2 - sigma
            for a, b in off[:10]:
                mir = min(ded, key=lambda z: abs(z - ((0.5 - a) + 1j * b)))
                print(f'  ({a:.4f},{b:.2f})  mirror -> ({mir.real:.4f},{mir.imag:.2f})')

print(f'\ndone [{time.time() - t0:.0f}s]')
