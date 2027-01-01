#!/usr/bin/env python3
# THE-PAIRING-EXCHANGE — where does the det-FE's f live at
# eigenbranch level? K3 (THE-SEAT-OWNER) found the seat-owning
# branch internally pairing-even to ~4e-3. If landing branches
# are even, f lives in branch-exchange/movers.
#
#   E1  per-branch displacement spec(s) -> spec(s*):
#       distribution — how many movers, how deep the even core?
#   E2  who carries f: decompose log f over matched branches;
#       top-k share of |log f|
#   E3  transform test: is spec(s*) a global image of spec(s)?
#       (identity / conj / 1-conj matching costs)
#   E4  is internal evenness generic for LANDING branches?
#       the branch nearest 1 at each (s, s*) pair — evenness of
#       the current leader at several heights
import numpy as np, mpmath as mp
mp.mp.dps = 50

M = 60
nodes = np.concatenate([[0.0],
        0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)
cw = 1.0 / np.array(
    [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W / DX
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

def Lmat(s, NC=2000):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def match_cost(A, B):
    """greedy nearest matching cost, mean + max"""
    B = list(B); tot = 0; mx = 0
    for a in A:
        j = int(np.argmin([abs(a - b) for b in B]))
        tot += abs(a - B[j]); mx = max(mx, abs(a - B[j]))
        B.pop(j)
    return tot / len(A), mx

def matched_pairs(A, B):
    """greedy: pair each a in A with nearest remaining b in B"""
    B = list(B); pairs = []
    for a in A:
        j = int(np.argmin([abs(a - b) for b in B]))
        pairs.append((a, B[j])); B.pop(j)
    return pairs

print("=" * 70)
print("E1/E2 — per-branch displacement + who carries log f")
for (sg, t) in [(0.20, 9.0), (0.20, 11.0), (0.22, 13.0)]:
    s = sg + 1j * t; ss = (0.5 - sg) + 1j * t
    La, Lb = Lmat(s), Lmat(ss)
    wa, wb = np.linalg.eigvals(La), np.linalg.eigvals(Lb)
    det_a = np.linalg.det(np.eye(nn) - La)
    det_b = np.linalg.det(np.eye(nn) - Lb)
    f_meas = det_b / det_a if abs(det_a) else np.nan
    f_meas2 = det_a / det_b
    pairs = matched_pairs(wa, wb)
    disp = np.array([abs(a - b) for a, b in pairs])
    # per-branch contribution to log f = log(1-a) - log(1-b)
    contrib = np.array([np.log(1 - a) - np.log(1 - b)
                        for a, b in pairs])
    order = np.argsort(-np.abs(contrib))
    tot = np.abs(contrib).sum()
    top5 = np.abs(contrib[order[:5]]).sum()
    top10 = np.abs(contrib[order[:10]]).sum()
    print(f"\n  s={s:.3f}  f = {f_meas2:+.3f}  |f|={abs(f_meas2):.3f}")
    print(f"    displacement: median {np.median(disp):.3e}  "
          f"mean {disp.mean():.3e}  max {disp.max():.3e}")
    print(f"    even core (<1e-2): {(disp<1e-2).sum()}/{nn}   "
          f"movers (>0.1): {(disp>0.1).sum()}")
    print(f"    log f carried: top5 {top5/tot*100:.0f}%  "
          f"top10 {top10/tot*100:.0f}%  (of |contrib| sum)")
    for k in order[:4]:
        a, b = pairs[k]
        print(f"      |contrib| {abs(contrib[k]):.2e}:  "
              f"{a:+.3f} -> {b:+.3f}")

print()
print("=" * 70)
print("E3 — is spec(s*) a global transform of spec(s)?")
s = 0.20 + 1j * 9.0; ss = 0.30 + 1j * 9.0
wa, wb = np.linalg.eigvals(Lmat(s)), np.linalg.eigvals(Lmat(ss))
for name, g in [("identity", lambda z: z),
                ("conjugate", np.conj),
                ("1-conj", lambda z: 1 - np.conj(z)),
                ("1-z", lambda z: 1 - z)]:
    mc, mx = match_cost(wb, g(wa))
    print(f"  spec(s*) vs {name:10s}(spec(s)): "
          f"mean {mc:.3e}  max {mx:.3e}")

print()
print("=" * 70)
print("E4 — is the LANDING branch always internally even?")
for t in [8.0, 12.0, 16.0]:
    s = 0.25 + 1j * t
    wa = np.linalg.eigvals(Lmat(s))
    # the current leader: eigenvalue nearest 1 at sigma=0.25
    lam = wa[np.argmin(np.abs(wa - 1))]
    # follow it to s* side: sigma 0.25 -> 0.30 and -> 0.20
    for sgn, sgs in [("+", np.arange(0.25, 0.31, 0.01)),
                     ("-", np.arange(0.25, 0.19, -0.01))]:
        for sg in sgs:
            w = np.linalg.eigvals(Lmat(sg + 1j * t))
            lam2 = w[np.argmin(np.abs(w - lam))]
            lam = lam2
        print(f"  t={t:5.1f} sigma->0.3{sgn}: |lam(s*)-lam(s)| "
              f"final = {abs(lam - wa[np.argmin(np.abs(wa-1))]):.3e}")
