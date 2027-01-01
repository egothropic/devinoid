# PAIRING-M11 — the crux: M11's behavior under s -> (1/2-sigma)+it.
# L = B + a*e0^T + b*d0^T  =>  det(I-L) = det(I-B) * det(I2 - M),
# M_ij = r_i^T (I-B)^{-1} c_j.  Seats iff M11 = 1/2.
# Probes: pairing symmetry of M11; is Im M11 = 0 on sigma=1/4?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
def Mmat(s):
    # bulk matrix B and channel columns a,b at boundary-depth-2
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.inv(np.eye(nn) - Bm)
    return np.array([[e0 @ Res @ a, e0 @ Res @ b],
                     [d0 @ Res @ a, d0 @ Res @ b]]), Bm, a, b
t0 = time.time()
print('=== factorization check: det(I-M) ?= (M11 - 1/2)/s ===')
Mm, Bm, a, b = Mmat(0.3 + 8.0j)
lhs = np.linalg.det(np.eye(2) - Mm); rhs = (Mm[0,0] - 0.5) / (0.3 + 8.0j)
print(f'  det(I-M)={lhs:.6e}   (M11-1/2)/s={rhs:.6e}   ratio={lhs/rhs:.4f}')
print('=== M11 pairing: M11(s*) vs M11(s) ===')
for sgm, t in [(0.20, 8.0), (0.15, 10.0), (0.18, 12.0)]:
    M1, _, _, _ = Mmat(sgm + 1j*t); M2, _, _, _ = Mmat((0.5 - sgm) + 1j*t)
    v1, v2 = M1[0,0], M2[0,0]
    print(f'  s={sgm}+{t}i: M11={v1:+.4f}{v1.imag:+.4f}j   s*={0.5-sgm}+{t}i: M11={v2:+.4f}{v2.imag:+.4f}j')
    print(f'     ratio={v2/v1:+.4f}  conjratio={v2/np.conj(v1):+.4f}  [{(time.time()-t0):.0f}s]')
print('=== M11 on the line sigma=1/4: is Im M11 = 0? ===')
for t in [4.0, 6.0, 8.0, 10.0, 12.0]:
    Mm, _, _, _ = Mmat(0.25 + 1j*t)
    v = Mm[0,0]
    print(f'  t={t:4.1f}: M11={v:+.5f}{v.imag:+.5f}j   |M11|={abs(v):.5f}  arg={np.angle(v):+.4f}', flush=True)
print('=== M11 off-line compare: |M11|, arg ===')
for sgm, t in [(0.20, 8.0), (0.30, 8.0), (0.20, 16.0), (0.30, 16.0)]:
    Mm, _, _, _ = Mmat(sgm + 1j*t)
    v = Mm[0,0]
    print(f'  {sgm}+{t}i: M11={v:+.4f}{v.imag:+.4f}j   |M11|={abs(v):.4f}  arg={np.angle(v):+.4f}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
