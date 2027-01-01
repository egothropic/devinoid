# SIGN-FORCE — the last chiral mechanism: which part of ∂σM11
# forces Im<0 on the mirror side?
# ∂σM11 = e0·Res·(∂σB)·Res·a   [KERNEL-derivative term]
#       + e0·Res·(∂σa)         [COLUMN-derivative term]
# ∂σB = −2(W∘ln)·R;  ∂σa_i = −2·Σ ln(z+1+n)(z+1+n)^{−2s} = −2ζ'(2s)-like
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def mats(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    lnW = np.log(nodes[:, None] + ns_[None, :])
    dB = np.einsum('in,inj->ij', -2.0*W*lnW, R_all)   # ∂σB
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    da = np.array([complex(mp.zeta(2*s, zi + 1, derivative=1)*2.0) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return Res, a, da, dB

print(f'{"t":>5} {"σ":>6} | {"∂σM11":>18} {"kern-term":>18} {"col-term":>18} | Im signs')
for tk in [16.5, 29.5, 38.5, 53.5]:
    for sg in [0.15, 0.25, 0.35]:
        s = sg + 1j*tk
        Res, a, da, dB = mats(s)
        Kt = e0 @ Res @ dB @ Res @ a
        Ct = e0 @ Res @ da
        dm = Kt + Ct
        print(f'{tk:5.1f} {sg:6.2f} | {dm.real:+9.4f}{dm.imag:+9.4f}j '
              f'{Kt.real:+9.4f}{Kt.imag:+9.4f}j {Ct.real:+9.4f}{Ct.imag:+9.4f}j | '
              f'Im: {"K" if abs(Kt.imag)>abs(Ct.imag) else "c"}-dom '
              f'K{"+" if Kt.imag>0 else "−"} C{"+" if Ct.imag>0 else "−"}',
              flush=True)
print('done')
