# MIRROR-PAIR — the full eigenvalue pair at crossing vs mirror.
# If pairing is a root-map: {λc, λcmp} ↦ {μ, μcmp} with
# μcmp = 1−λcmp? conj? or the pair swaps?
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eigs(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.eigvals(Mm)

CR = [(29.5,0.3320),(38.5,0.3033),(42.5,0.2940),(53.5,0.3578),
      (57.0,0.4311),(59.5,0.2951)]
print(f'{"t":>5} | {"λc":>17} {"λcmp":>18} | {"μc":>17} {"μcmp":>18} | {"μcmp−λ̄cmp":>10} {"μcmp+λcmp−1":>11}')
for tk, sc in CR:
    sm = 0.5 - sc
    ec = sorted(eigs(sc+1j*tk), key=lambda e: abs(e.imag))
    lc, lcmp = ec[0], ec[1]
    em = sorted(eigs(sm+1j*tk), key=lambda e: abs(e.imag))
    mc, mcmp = em[0], em[1]
    print(f'{tk:5.1f} | {lc.real:+.6f}{lc.imag:+.6f}j {lcmp.real:+.6f}{lcmp.imag:+.6f}j | '
          f'{mc.real:+.6f}{mc.imag:+.6f}j {mcmp.real:+.6f}{mcmp.imag:+.6f}j | '
          f'{abs(mcmp-np.conj(lcmp)):10.6f} {abs(mcmp+lcmp-1):11.6f}')
    print(f'      tr_c={lc+lcmp:.6f} tr_m={mc+mcmp:.6f}  det_c={lc*lcmp:.6f} det_m={mc*mcmp:.6f}')
print('done')
