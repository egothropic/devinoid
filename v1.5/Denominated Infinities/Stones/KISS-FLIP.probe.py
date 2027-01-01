# KISS-FLIP — test the level-set mechanism's prediction: kisses on
# the RIGHT flank should be Im>0 when the mirror lands in a + pocket.
# Candidates: t=7.5 σm=0.3325 (+pocket), t=15 σm~0.3+, t=25 σm~0.3+,
#             t=57 σm=0.0657 (cold → should stay Im<0).
import numpy as np, mpmath as mp, time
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
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    return Mm

# (t, σ_mirror, crossing σ that mirrors here, expected warm/cold)
TEST = [(7.5,0.3325,0.1675,'warm → Im>0'),(8.0,0.1875,0.3125,'cold → Im<0'),
        (11.0,0.3695,0.1305,'?'),(13.0,0.4126,0.0874,'?'),
        (15.0,0.32,0.18,'warm-ish → Im>0?'),(22.0,0.4427,0.0573,'?'),
        (25.0,0.3374,0.1626,'warm → Im>0?'),(57.0,0.0657,0.4343,'cold → Im<0'),
        (29.5,0.1682,0.3318,'cold → Im<0')]
print(f'{"t":>5} {"σm":>6} {"expect":>16} | {"min|Im|":>9} {"sign(Im)":>8} {"Re M11−½":>9}')
for tk, sm, sc, ex in TEST:
    grid = np.linspace(sm-0.02, sm+0.02, 41)
    best = (9e9, None)
    for sg in grid:
        for e in np.linalg.eigvals(m11(sg+1j*tk)):
            if abs(e.imag) < best[0]: best = (abs(e.imag), e)
    rem = m11(sm+1j*tk)[0,0].real - 0.5
    print(f'{tk:5.1f} {sm:6.4f} {ex:>16} | {best[0]:9.6f} {np.sign(best[1].imag):+8.0f} '
          f'{rem:+9.5f}', flush=True)
print('done')
