# COMPANION-T — the second voter: y' = Im λcmp at mirror points vs t.
# If |y'| decays with t, the Re-drive explains high-t kiss unanimity.
# Also: Re λcmp on the mirror side — does the companion keep its
# own side of Re=1/2? (crossing side sat just ABOVE 1/2)
import numpy as np, mpmath as mp, time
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
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    return np.linalg.eigvals(Mm)

# mirror points of all far crossings from census
PTS = [(7.5,0.3325),(8.0,0.1875),(11.0,0.3695),(13.0,0.4126),
       (19.0,0.2831),(20.5,0.0725),(21.0,0.0910),(22.0,0.4427),
       (22.5,0.3700),(24.0,0.0573),(25.0,0.1774),(25.0,0.1626),
       (25.5,0.3797),(25.5,0.3176),(27.0,0.3957),(27.0,0.3526),
       (28.5,0.3115),(28.5,0.2926),(29.5,0.1682),(30.0,0.1156),
       (30.0,0.0928),(30.5,0.2753),(34.0,0.2866),(35.0,0.3494),
       (35.0,0.3326),(36.5,0.4369),(36.5,0.4025),(38.0,0.1968),
       (38.0,0.1936),(38.5,0.1998),(39.0,0.3232),(39.0,0.3028),
       (42.5,0.2040),(44.0,0.1642),(44.0,0.1529),(44.5,0.2774),
       (44.5,0.0675),(47.5,0.1987),(47.5,0.1928),(48.0,0.2756),
       (48.5,0.4307),(48.5,0.4127),(50.5,0.1387),(51.0,0.3043),
       (51.0,0.2875),(53.0,0.2971),(53.0,0.2877),(53.5,0.1422),
       (55.5,0.1350),(57.0,0.0657),(57.5,0.2833),(58.0,0.1392),
       (58.5,0.3890),(58.5,0.3778),(59.5,0.2086),(60.5,0.1822),
       (61.0,0.0500)]
print(f'{"t":>5} {"σm":>6} | {"Re λcmp":>9} {"Im λcmp (y′)":>12} {"|y′|·t":>9} {"|y′|·t²":>9}')
rows=[]
for tk, sm in PTS:
    ev = eigs(sm+1j*tk)
    i2 = sorted(ev, key=lambda e: abs(e.imag))
    lc = i2[1]
    rows.append((tk, lc.real, lc.imag))
    print(f'{tk:5.1f} {sm:6.4f} | {lc.real:+9.5f} {lc.imag:+12.6f} '
          f'{abs(lc.imag)*tk:9.4f} {abs(lc.imag)*tk**2:9.2f}', flush=True)
ys = np.array([r[2] for r in rows]); ts = np.array([r[0] for r in rows])
print(f'\n|y′| vs t: corr(log t, log|y′|) = {np.corrcoef(np.log(ts), np.log(np.abs(ys)))[0,1]:.3f}')
a,b = np.polyfit(np.log(ts), np.log(np.abs(ys)), 1)
print(f'log-log fit: |y′| ≈ {np.exp(b):.4f}·t^{a:.2f}')
print(f'y′ sign histogram: neg {np.sum(ys<0)}, pos {np.sum(ys>0)}')
rs = np.array([r[1] for r in rows])
print(f'Re λcmp mirror-side: mean {rs.mean():.4f}, range [{rs.min():.4f},{rs.max():.4f}] — all <0.5: {np.all(rs<0.5)}')
print('done')
