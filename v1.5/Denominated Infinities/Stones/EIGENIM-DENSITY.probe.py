#!/usr/bin/env python3
# EIGENIM-DENSITY — unbiased census of {Im tr = 0} ∩ {Im det = 0}:
# how many eigen-Im events per seat region? Do the doubles share structure?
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
    return np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
def trdet(sg, tg):
    Mm = evalM(complex(sg, tg))
    tr = Mm[0,0]+Mm[1,1]; det = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    return tr, det
def field(sg, tg):
    tr, det = trdet(sg, tg)
    return abs(tr.imag) + abs(det.imag)
def newton2(sg, tg, iters=14, h=3e-4):
    for _ in range(iters):
        tr, det = trdet(sg, tg)
        f0 = np.array([tr.imag, det.imag])
        if max(abs(f0)) < 1e-10: break
        trs, dets = trdet(sg+h, tg); trt, dett = trdet(sg, tg+h)
        J = np.column_stack([np.array([trs.imag, dets.imag])-f0, np.array([trt.imag, dett.imag])-f0])/h
        try: d = np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: break
        sg -= d[0]; tg -= d[1]
        if abs(d[0])+abs(d[1]) < 1e-12: break
        if not (0.10 < sg < 0.44 and 5 < tg < 70): return sg, tg, 1.0
    tr, det = trdet(sg, tg)
    return sg, tg, abs(tr.imag)+abs(det.imag)

sgs = np.arange(0.20, 0.361, 0.02)
tgs = np.arange(6.0, 65.0, 0.25)
print(f"scan {len(sgs)}x{len(tgs)} field |Im tr|+|Im det|", flush=True)
import os
if os.path.exists('EIGENIM-DENSITY.vals.npy'):
    G = np.load('EIGENIM-DENSITY.vals.npy'); print("loaded saved field")
else:
    G = np.zeros((len(sgs), len(tgs))); t0 = time.time()
    for i, s_ in enumerate(sgs):
        for j, t_ in enumerate(tgs):
            G[i, j] = field(s_, t_)
        print(f"  sigma={s_:.2f} done ({time.time()-t0:.0f}s)", flush=True)
    np.save('EIGENIM-DENSITY.vals.npy', G)
t0 = time.time()

# local minima
cands = []
for i in range(1, len(sgs)-1):
    for j in range(1, len(tgs)-1):
        v = G[i, j]
        if v <= G[i-1:i+2, j-1:j+2].min() + 1e-15:
            cands.append((v, sgs[i], tgs[j]))
cands.sort()
print(f"\n{len(cands)} local minima: lowest={cands[0][0]:.4f} median={cands[len(cands)//2][0]:.4f} highest={cands[-1][0]:.4f}" if cands else "0 minima")
print("refining all local minima below median field value + top 60")
cut = cands[len(cands)//2][0] if cands else 0
refine_list = [c for c in cands if c[0] <= cut][:60]
events = []
for v, s_, t_ in refine_list:
    rs, rt, resid = newton2(s_, t_)
    if resid < 1e-7:
        tr, det = trdet(rs, rt)
        D = tr*tr - 4*det
        if not any(abs(rs-es)+abs(rt-et) < 5e-2 for es, et, _ in events):
            events.append((rs, rt, D))
print(f"\n=== {len(events)} distinct real-coefficient events ===")
for rs, rt, D in sorted(events, key=lambda e: e[1]):
    kind = "eigen-Im (real roots)" if D.real > 0 else "CONJUGATE-PAIR"
    print(f"  ({rs:.4f},{rt:8.4f})  Delta={D.real:+.4f}  {kind}")

print("\n=== per-seat-region census ===")
seats = np.array([7.067,10.511,12.505,15.212,16.468,18.793,20.459,21.664,24.002,
                  24.887,26.485,28.223,29.673,30.416,32.556,33.540,34.773,36.034,
                  37.852,38.573,39.668,41.455,42.368,43.712,44.402,46.247,47.327,
                  47.935,49.415,50.812,52.015,53.201,54.453,55.293,56.251,57.119,
                  58.050,59.240,60.188,61.168,62.367])
counts = {}
for rs, rt, D in events:
    j = np.argmin(np.abs(seats - rt))
    counts.setdefault(j+1, []).append((round(rs,4), round(rt,3), round(abs(rt-seats[j]),3)))
for k in sorted(counts):
    print(f"  seat {k:2d} (t={seats[k-1]:.3f}): {len(counts[k])} event(s) {counts[k]}")
print(f"\ntotal {time.time()-t0:.0f}s")
