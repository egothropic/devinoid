# CLOSING-PROBE4 — the truncation test: does the reality-zero
# displacement dσ(M) shrink as the register refines? Census at M=60
# vs M=80 on a seat spread. If dσ ~ M^{-k}, the displaced lattice is
# the register's signature and the continuum limit sits on the crease.
import numpy as np, mpmath as mp, time
mp.mp.dps = 30

def build(M):
    nodes = np.concatenate([[0.0],
            0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
    nn = len(nodes)
    cw = 1.0 / np.array(
        [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
    Wb = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        D = Wb / DX
    np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
    np.fill_diagonal(D, -D.sum(axis=1))
    d0 = D[0, :]
    e0 = np.zeros(nn); e0[0] = 1.0
    def interp_pts(y):
        d = y[:, None] - nodes[None, :]
        with np.errstate(divide='ignore', invalid='ignore'):
            A = cw[None, :] / d
        A[~np.isfinite(A)] = 0.0
        return A / A.sum(axis=1, keepdims=True)
    ns_ = np.arange(1, 1000); N = len(ns_)
    R_all = np.zeros((nn, N, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
    def pair_ev(s):
        Wm = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
        Bm = np.einsum('in,inj->ij', Wm, R_all)
        a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
        b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
        Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
        Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
        ev = np.linalg.eigvals(Mm)
        hi = ev[np.argmin(abs(ev - 1.0))]
        lo = ev[np.argmax(abs(ev - 1.0))]
        return hi, lo
    return pair_ev

def newton(pair_ev, sg, tg, iters=8, h=3e-4):
    for _ in range(iters):
        f0 = np.array([x.imag for x in pair_ev(sg + 1j*tg)])
        if max(abs(f0)) < 1e-9: break
        fs_ = np.array([x.imag for x in pair_ev((sg+h) + 1j*tg)])
        ft_ = np.array([x.imag for x in pair_ev(sg + 1j*(tg+h))])
        J = np.column_stack([(fs_-f0)/h, (ft_-f0)/h])
        try: d = np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: break
        sg -= d[0]; tg -= d[1]
        if abs(d[0])+abs(d[1]) < 1e-12: break
        if not (0.05 < sg < 0.45 and 5 < tg < 70): return sg, tg, 1.0
    f0 = np.array([x.imag for x in pair_ev(sg + 1j*tg)])
    return sg, tg, max(abs(f0))

SEATS = [14.1347, 25.0109, 37.5862, 48.0052, 59.3470]
STARTS = {14.1347: [(0.33, 15.3)], 25.0109: [(0.27, 25.0)],
          37.5862: [(0.33, 37.9)], 48.0052: [(0.23, 48.1)],
          59.3470: [(0.28, 59.5)]}
t0 = time.time()
res = {}
for Mv in [60, 80]:
    print(f'--- M={Mv} register ---', flush=True)
    pair_ev = build(Mv)
    for tn in SEATS:
        best = None
        for sg0, tg0 in STARTS[tn] + [(0.30, tn), (0.27, tn+0.3)]:
            sg, tg, r = newton(pair_ev, sg0, tg0)
            if r < 1e-8 and (best is None or abs(sg-0.25)+abs(tg-tn) < best[0]):
                best = (abs(sg-0.25)+abs(tg-tn), sg, tg, r)
        if best:
            _, sg, tg, r = best
            res.setdefault(tn, {})[Mv] = (sg, tg)
            print(f't={tn:7.4f} → σ={sg:.4f} t={tg:.4f}  '
                  f'dσ={sg-0.25:+.4f} dt={tg-tn:+.4f}', flush=True)
        else:
            print(f't={tn:7.4f} → no zero found', flush=True)
print('\n=== displacement M=60 vs M=80 ===')
for tn in SEATS:
    if tn in res and 60 in res[tn] and 80 in res[tn]:
        d60 = res[tn][60][0]-0.25; d80 = res[tn][80][0]-0.25
        print(f't={tn:7.4f}:  dσ(60)={d60:+.4f}  dσ(80)={d80:+.4f}  '
              f'ratio={d80/d60 if d60 else float("nan"):.3f}', flush=True)
print(f'\n{time.time()-t0:.0f}s')
