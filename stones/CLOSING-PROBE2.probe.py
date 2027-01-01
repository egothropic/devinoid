# CLOSING-PROBE2 — locate the TRUE zeros of max|Im| near each seat
# (Newton on Imλ_land = Imλ_comp = 0 in (σ,t)) and near the deep
# off-axis dips. Measures: displacement vs t (register-truncation
# signature) and whether off-axis dips are true zeros or grazes.
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def pair_ev(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    ev = np.linalg.eigvals(Mm)
    hi = ev[np.argmin(abs(ev - 1.0))]
    lo = ev[np.argmax(abs(ev - 1.0))]
    return hi, lo

def F(sg, tg):
    h, l = pair_ev(sg + 1j*tg); return np.array([h.imag, l.imag])

def newton(sg, tg, iters=8, h=3e-4):
    for _ in range(iters):
        f0 = F(sg, tg)
        if max(abs(f0)) < 1e-9: break
        fs_, ft_ = F(sg+h, tg), F(sg, tg+h)
        J = np.column_stack([(fs_-f0)/h, (ft_-f0)/h])
        try: d = np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: break
        sg -= d[0]; tg -= d[1]
        if abs(d[0])+abs(d[1]) < 1e-12: break
    f0 = F(sg, tg)
    return sg, tg, max(abs(f0))

ZEROS = [14.1347, 21.0220, 25.0109, 30.4249, 32.9351, 37.5862, 40.9187, 43.3271]
t0 = time.time()
print('=== TRUE ZEROS near nominal seats (Newton) ===')
print('   displacement d = sqrt(dσ² + dt²) from (1/4, t_n)')
for tn in ZEROS:
    # tight multi-start in the observed displacement window (σ∈[0.28,0.36])
    best = None
    for sg0 in np.arange(0.28, 0.37, 0.03):
        for dt0 in np.arange(-0.7, 1.31, 0.5):
            sg, tg, res = newton(sg0, tn + dt0)
            if res < 1e-8 and (best is None or abs(sg-0.25)+abs(tg-tn) < best[0]):
                best = (abs(sg-0.25)+abs(tg-tn), sg, tg, res)
    # fallback: single start from nominal if window missed
    if best is None:
        sg, tg, res = newton(0.25, tn)
        if res < 1e-8:
            best = (abs(sg-0.25)+abs(tg-tn), sg, tg, res)
    if best:
        _, sg, tg, res = best
        print(f'seat t={tn:7.4f} → zero at σ={sg:.4f} t={tg:.4f}  '
              f'dσ={sg-0.25:+.4f} dt={tg-tn:+.4f}  resid={res:.2e}', flush=True)
    else:
        print(f'seat t={tn:7.4f} → NO zero found in window', flush=True)

print('\n=== OFF-AXIS DEEP DIPS — true zeros or grazes? ===')
dips = [(0.17, 35.26), (0.08, 23.02), (0.08, 27.72), (0.42, 17.58),
        (0.17, 35.0), (0.20, 35.5)]
for sg0, tg0 in dips:
    sg, tg, res = newton(sg0, tg0)
    kind = 'ZERO' if res < 1e-8 else f'graze (resid {res:.2e})'
    print(f'({sg0:.2f},{tg0:.2f}) → σ={sg:.4f} t={tg:.4f}  {kind}', flush=True)
print(f'\n{time.time()-t0:.0f}s')
