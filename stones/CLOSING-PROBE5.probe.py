# CLOSING-PROBE5 — the merge law and the island precision.
# For each ζ height: (a) the seat island (M11 = 1/2, Newton on
# Re M11−½ = Im M11 = 0), (b) the reality-zero (Im λ_land =
# Im λ_comp = 0), (c) Im λ_comp at the seat vs −1/t prediction,
# (d) dist(seat, reality)·t — the merge rate.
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

def newton2(fun, sg, tg, iters=10, h=3e-4):
    for _ in range(iters):
        f0 = np.array(fun(sg, tg))
        if max(abs(f0)) < 1e-10: break
        fs_ = np.array(fun(sg+h, tg)); ft_ = np.array(fun(sg, tg+h))
        J = np.column_stack([(fs_-f0)/h, (ft_-f0)/h])
        try: d = np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: break
        sg -= d[0]; tg -= d[1]
        if abs(d[0])+abs(d[1]) < 1e-12: break
        if not (0.02 < sg < 0.46 and 5 < tg < 70): return sg, tg, 1.0
    f0 = np.array(fun(sg, tg))
    return sg, tg, max(abs(f0))

def seatF(sg, tg):
    m = evalM(sg + 1j*tg)[0][0,0]
    return (m.real - 0.5, m.imag)
def realF(sg, tg):
    h_, l_ = evalM(sg + 1j*tg)[1:3]
    return (h_.imag, l_.imag)

ZEROS = [14.1347, 21.0220, 25.0109, 30.4249, 32.9351, 37.5862, 40.9187,
         43.3271, 48.0052, 49.7738, 52.9703, 56.4462, 59.3470, 60.8318]
RSTART = {14.1347:(0.33,15.3), 21.0220:(0.31,20.6), 25.0109:(0.27,25.0),
          30.4249:(0.24,30.6), 32.9351:(0.31,32.6), 37.5862:(0.33,37.9),
          40.9187:(0.31,41.5), 43.3271:(0.31,43.8), 48.0052:(0.23,48.1),
          49.7738:(0.28,49.5), 52.9703:(0.28,52.8), 56.4462:(0.25,56.1),
          59.3470:(0.28,59.5), 60.8318:(0.28,61.0)}
t0 = time.time()
print(' n | σ_seat      t_seat  |  σ_real      t_real  | Imλ_comp| −1/t  |'
      '  dist    dist·t')
data = []
for i, tn in enumerate(ZEROS):
    ss_, st_, rs = newton2(seatF, 0.25, tn)
    rs_, rt_, rr = newton2(realF, *RSTART[tn])
    if rs > 1e-7 or rr > 1e-7:
        print(f'{i+1:2d} | seat/resid={rs:.1e} real/resid={rr:.1e} — skipped',
              flush=True); continue
    _, hi, lo = evalM(ss_ + 1j*st_)
    dist = np.hypot(ss_ - rs_, st_ - rt_)
    data.append((tn, ss_, st_, rs_, rt_, lo.imag, dist))
    print(f'{i+1:2d} | {ss_:.4f}  {st_:8.4f} | {rs_:.4f}  {rt_:8.4f} |'
          f' {lo.imag:+.5f}| {-1/tn:+.5f}| {dist:.4f}  {dist*tn:7.3f}', flush=True)

print('\n=== merge law: dist·t and dσ·t vs t ===')
for tn, ss_, st_, rs_, rt_, li, dist in data:
    print(f't={tn:7.4f}:  dist·t={dist*tn:7.3f}   dσ·t={(ss_-rs_)*tn:+7.3f}'
          f'   dt·t={(st_-rt_)*tn:+7.3f}', flush=True)
tt = np.array([d[0] for d in data]); dd = np.array([d[6] for d in data])
if len(tt) > 2:
    slope = np.polyfit(np.log(tt), np.log(dd), 1)[0]
    print(f'\nlog-log slope dist vs t: {slope:+.3f}  (−1 ⟹ pure 1/t merge)')
print(f'\n{time.time()-t0:.0f}s')
