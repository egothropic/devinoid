# CANCEL-MECH — is the kernel/column cancellation algebraic per-order?
# Res = Σ_k B^k (Neumann). If e0·B_−^k·a_− / e0·B_+^k·a_+ ≈ const in k,
# the cancellation is structural — the mirror rescales every resolvent
# order by the same factor, and the kiss is the weight-position residue.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def B(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all)
def acol(s):
    return np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])

TS = [16.5, 29.5, 53.5]
for tk in TS:
    u = 0.10
    sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
    Bp, Bm = B(sp), B(sm)
    ap, am = acol(sp), acol(sm)
    print(f'\n=== t={tk}, u={u}: per-order mirror ratio r_k = e0·B_−^k·a_− / e0·B_+^k·a_+ ===')
    vp, vm = ap.copy(), am.copy()
    tot_p, tot_m = 0, 0
    for k in range(10):
        Tp = e0 @ vp; Tm = e0 @ vm
        tot_p += Tp; tot_m += Tm
        r = Tm/Tp if Tp != 0 else float('nan')
        print(f'  k={k}: T_+={Tp:+.6f}  T_−={Tm:+.6f}  r_k={r:+.5f}', flush=True)
        vp = Bp @ vp; vm = Bm @ vm
    print(f'  Σ (finite resolvent approx): r_Σ = {tot_m/tot_p:+.5f}')
print('done')
