# PAIR-INVARIANT — the dual-root observables: tr M, det M, disc, lambda+-.
# The refuted bounds were projection-level (Re/Im of M11 alone). The
# dual-root structure says the object is the PAIR — hunt for a bound or
# sign law in the pair invariants: |det M|, Im det M, arg disc, |lambda+-1|.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
def pair(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1)); b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    tr = Mm[0,0] + Mm[1,1]; dt = np.linalg.det(Mm); disc = tr*tr - 4*dt
    ev = np.linalg.eigvals(Mm); lp = ev[np.argmax(np.abs(ev))]
    return tr, dt, disc, lp
t0 = time.time()
print(f'{"s":>10s} {"|detM|":>8s} {"Im detM":>9s} {"arg disc":>9s} {"|lam+-1|":>9s} {"arg detM":>9s}')
rows = []
for sgm in [0.15, 0.22, 0.25, 0.28, 0.35]:
    for tt in [7.07, 10.5, 12.5, 15.2, 9.0, 13.0, 18.0]:
        tr, dt, disc, lp = pair(sgm + 1j*tt)
        rows.append((sgm, tt, abs(dt), dt.imag, np.angle(disc), abs(lp-1), np.angle(dt)))
for r in rows:
    print(f'{r[0]:.2f}+{r[1]:5.2f}i {r[2]:8.4f} {r[3]:+9.4f} {r[4]:+9.4f} {r[5]:9.4f} {r[6]:+9.4f}')
print('--- aggregate sign/bound scan over sigma grid ---')
import collections
agg = collections.defaultdict(lambda: [1e9,-1e9,1e9,-1e9])
for sgm in np.arange(0.08, 0.43, 0.05):
    for tt in np.arange(2, 30, 1.0):
        tr, dt, disc, lp = pair(sgm + 1j*tt)
        key = round(sgm,2)
        agg[key][0]=min(agg[key][0], dt.imag); agg[key][1]=max(agg[key][1], dt.imag)
        agg[key][2]=min(agg[key][2], abs(dt)); agg[key][3]=max(agg[key][3], abs(dt))
for k in sorted(agg):
    a = agg[k]; print(f'  sigma={k}: Im detM in [{a[0]:+.3f},{a[1]:+.3f}]   |detM| in [{a[2]:.3f},{a[3]:.3f}]')
print(f'done [{time.time()-t0:.0f}s]')
