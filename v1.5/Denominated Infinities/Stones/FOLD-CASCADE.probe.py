# FOLD-CASCADE — is the nn-term cancellation a FOLD c_i ~ -c_{60-i}?
# If the σ-mirror acts inside the register as index reversal i↔60-i,
# every pair nearly anti-balances and C = residual of a global fold.
# Test per-pair ratios c_{60-i}/c_i, their spread, and the center i=30.
import numpy as np, mpmath as mp
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
Z = nodes[:, None] + ns_[None, :]

def contribs(s):
    W = Z ** (-2.0 * s)
    B = np.einsum('in,inj->ij', W, R_all)
    w, vl = np.linalg.eig(B.T); wr, vr = np.linalg.eig(B)
    k = np.argmax(np.abs(wr)); v0 = vr[:, k]
    o = np.argsort(-np.abs(w)); wl = vl[:, o[0]]; wl = wl / (wl @ v0)
    L = W * np.log(Z)
    Rv = np.einsum('inj,j->in', R_all, v0)
    return wl * np.einsum('in,in->i', L, Rv)

for tk, sg in [(14.134725, 0.25), (25.010858, 0.25), (18.0, 0.25), (40.918719, 0.30)]:
    c = contribs(sg + 1j*tk)
    print(f'\n=== t={tk} σ={sg} — fold-pair ratios c_{{60-i}}/c_i ===')
    for i in range(0, 31, 3):
        j = nn-1-i
        r = c[j]/c[i] if abs(c[i])>0 else np.nan
        print(f'  pair ({i:2d},{j:2d}): ratio = {r:+.6f}   |ci|={abs(c[i]):.1f} |cj|={abs(c[j]):.1f}', flush=True)
    print(f'  center i=30 term: {c[30]:+.4f}  vs C={c.sum():+.4f}')
    # full-array stats
    rr = np.array([c[nn-1-i]/c[i] for i in range(31) if abs(c[i])>1e-9])
    print(f'  pair-ratio mean={np.mean(rr.real):+.4f}±{np.std(rr.real):.4f}  imag={np.mean(rr.imag):+.4f}±{np.std(rr.imag):.4f}')
