# KISS-FLIP2 — recheck the sign law at the ACTUAL dip minima.
# t=8 σm=0.1875 gave a POSITIVE kiss with Re M11−½ = −0.23 at center —
# is the exception real, or does Re M11 flip sign at the true dip σ?
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def m11(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])

TEST = [(7.5,0.3325),(8.0,0.1875),(11.0,0.3695),(13.0,0.4126),
        (22.0,0.4427),(25.0,0.1626),(57.0,0.0657),(29.5,0.1682)]
print(f'{"t":>5} {"σm":>6} | {"σ_dip":>7} {"dip":>9} {"sign":>5} {"ReM11−½@dip":>11} {"law?":>5}')
for tk, sm in TEST:
    grid = np.linspace(sm-0.025, sm+0.025, 101)
    best = (9e9, None, None)
    for sg in grid:
        for e in np.linalg.eigvals(m11(sg+1j*tk)):
            if abs(e.imag) < best[0]: best = (abs(e.imag), e, sg)
    dip, mu, sgd = best
    rem = m11(sgd+1j*tk)[0,0].real - 0.5
    ok = 'YES' if np.sign(mu.imag) == np.sign(rem) else 'FAIL'
    print(f'{tk:5.1f} {sm:6.4f} | {sgd:7.4f} {dip:9.6f} {np.sign(mu.imag):+5.0f} '
          f'{rem:+11.5f} {ok:>5}', flush=True)
print('done')
