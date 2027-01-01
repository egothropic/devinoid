# B-SPECTRUM — is spec(B) mirror-invariant?
# If λ_top(B(σ*)) = λ_top(B(σ)) the resolvent inherits invariance and
# the pairing defect lives only in the orbit weights, not the spectrum.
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
    return np.einsum('in,inj->ij', W, R_all)

for tk, u in [(29.5, 0.10), (53.5, 0.10), (29.5, 0.04), (38.5, 0.15)]:
    sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
    ep = np.linalg.eigvals(Bmat(sp)); em = np.linalg.eigvals(Bmat(sm))
    ep = sorted(ep, key=lambda e: -abs(e)); em = sorted(em, key=lambda e: -abs(e))
    print(f'\nt={tk} u={u}: top eigenvalues of B')
    for i in range(5):
        r = em[i]/ep[i]
        print(f'  λ{i}: +side {ep[i]:+.5f}   −side {em[i]:+.5f}   ratio {r:+.4f}')
    # spectral radius mirror ratio
    print(f'  ρ(B) ratio |em0|/|ep0| = {abs(em[0])/abs(ep[0]):.6f}')
print('done')
