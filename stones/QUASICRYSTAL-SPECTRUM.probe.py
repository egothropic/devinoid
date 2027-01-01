# QUASICRYSTAL-SPECTRUM — Fourier moments of log|det| = power sums of zeros
#   c_{-k} ~ (1/2k) * sum_inside (z_j/r)^k   (inside crowd)
#   c_{+k} ~ (1/2k) * sum_outside (r/z_j)^k   (outside zeros)
# envelope slope in k -> outermost member radius; level -> count.
# Lanes: r=0.01 (verified |det|>=60) and r=0.05 (enclosing the crowd).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def det_at(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
s0 = -0.5; NC = 400

def spectrum(r, n):
    fj = np.array([np.log(abs(det_at(s0 + r*np.exp(2j*np.pi*k/n), NC)) + 1e-300)
                   for k in range(n)])
    cf = np.fft.fft(fj) / n
    print(f'  r={r}: min log|det|={fj.min():.2f} max={fj.max():.2f}'
          f'   [{time.time()-t0:.0f}s]', flush=True)
    return cf

def report(cf, n, r, kmax=60):
    # cf[k mod n]; positive freq k=1.. (outside zeros), negative = inside
    print(f'  --- r={r} ---')
    print('   k |c+k|*2k  (outside-side)   |c-k|*2k  (inside-side)')
    for k in range(1, kmax+1):
        cp = abs(cf[k]) * 2*k; cm = abs(cf[n-k]) * 2*k
        if k <= 30 or k % 10 == 0:
            print(f'  {k:3d}  {cp:12.4e}        {cm:12.4e}', flush=True)

print('=== spectrum on r=0.010, n=512 ===')
cf1 = spectrum(0.010, 512)
report(cf1, 512, 0.010)
print('=== spectrum on r=0.055, n=768 ===')
cf2 = spectrum(0.055, 768)
report(cf2, 768, 0.055)
print(f'done [{time.time()-t0:.0f}s]')
