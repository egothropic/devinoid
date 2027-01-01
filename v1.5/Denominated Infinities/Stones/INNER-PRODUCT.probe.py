# INNER-PRODUCT — verify δλ0 = 4u·C(t) + O(u²) where
#   C = w0 · (W ∘ ln(z+n)) · R · v0    (the G-derivative channel)
# Then: C's phase = the chiral direction Δ(t); C computable exactly,
# no condition-number blowup if the combination is regular.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def Bmat(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all), W

def top_eig(B):
    ev, ec = np.linalg.eig(B)
    k = int(np.argmax(np.abs(ev)))
    evT, ew = np.linalg.eig(B.T)
    kT = int(np.argmax(np.abs(evT)))
    w = ew[:, kT]; w = w/(w @ ec[:, k])
    return ev[k], ec[:, k], w

print('=== C(t) = w0·(W∘ln(z+n))·R·v0 — the channel inner product ===')
print(f'{"t":>5} | {"C":>22} {"|C|":>8} {"arg C (Δ)":>9}')
CS = {}
for tk in [16.5, 29.5, 38.5, 53.5]:
    s = 0.35 + 1j*tk   # evaluate at σ=0.35 (mid far range)
    Bp, Wp = Bmat(s)
    l0, v0, w0 = top_eig(Bp)
    lnG = np.log(nodes[:,None]+ns_[None,:])
    L = np.einsum('in,inj->ij', Wp*lnG, R_all)   # the ln-weighted kernel
    C = w0 @ L @ v0
    CS[tk] = C
    print(f'{tk:5.1f} | {C.real:+16.5f}{C.imag:+16.5f}j {abs(C):8.4f} '
          f'{np.degrees(np.angle(C)):+9.1f}')

print('\n=== scaling: δλ0/(4u) → C as u→0 ? ===')
for tk in [29.5, 38.5]:
    s = 0.35 + 1j*tk
    Bp, Wp = Bmat(s)
    l0, v0, w0 = top_eig(Bp)
    for u in [0.15, 0.10, 0.05, 0.02]:
        sm = s - u  # σ−u side
        Bm, _ = Bmat(sm)
        l0m, _, _ = top_eig(Bm)
        dl = (l0m - l0)/ (4*u)
        print(f'  t={tk} u={u}: δλ0/4u = {dl:+.4f}   C={CS[tk]:+.4f}  '
              f'ratio={dl/CS[tk]:+.4f}')
print('done')
