# CLOSING-PROBE3 — classify each found reality-zero: is λ_land ≈ +1
# (a displaced seat-analog) or a generic both-real event (λ real but
# off +1)? Also report M11 there — is the criterion's seat co-located?
import numpy as np, mpmath as mp, time
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def evalM(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    ev = np.linalg.eigvals(Mm)
    hi = ev[np.argmin(abs(ev - 1.0))]
    lo = ev[np.argmax(abs(ev - 1.0))]
    return Mm, hi, lo

FOUND = [(0.3258, 15.3310), (0.3086, 20.5771), (0.2674, 25.0257),
         (0.2355, 30.5578), (0.3133, 32.6422), (0.3261, 37.9229),
         (0.3086, 41.5355), (0.3128, 43.7979), (0.2295, 48.0655),
         (0.2776, 49.5084), (0.2828, 52.8253), (0.2498, 56.0689),
         (0.2793, 59.4863)]
ZEROS = [14.1347, 21.0220, 25.0109, 30.4249, 32.9351, 37.5862, 40.9187,
         43.3271, 48.0052, 49.7738, 52.9703, 56.4462, 59.3470]
t0 = time.time()
print('zero → λ_land, λ_comp, M11   (seat-analog iff λ_land ≈ +1)')
for (sg, tg), tn in zip(FOUND, ZEROS):
    Mm, hi, lo = evalM(sg + 1j*tg)
    print(f'({sg:.4f},{tg:7.4f}) near t={tn:7.4f}:  λ_land={hi:+.4f}  '
          f'λ_comp={lo:+.4f}  M11={Mm[0,0]:+.4f}', flush=True)
print(f'\n{time.time()-t0:.0f}s')
