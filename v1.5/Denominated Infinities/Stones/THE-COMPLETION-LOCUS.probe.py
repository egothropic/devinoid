#!/usr/bin/env python3
# THE-COMPLETION-LOCUS — the ghost reading made measurable.
#
# If a zero is a completion event (lambda = ±1), the eigenvalue's
# orbit closure has TWO discrete conditions that must coincide:
#   phase return:  arg lam ∈ pi*Z   (lam real — a milestone)
#   radius close:  |lam| = 1        (the turn actually closes)
# A zero is their coincidence:  lam = +1 (odd-sheet completion)
# or lam = −1 (the polar-flip completion — det(1+L)'s zeros are
# T^k landing on −I, the door).
#
# The clause in the engine's grammar: WHERE does the coincidence
# happen?  Track eigenbranches on sigma-lines; detect every real-
# eigenvalue event; classify:
#   +1 event    odd-sheet zero         (seat / odd Maass)
#   −1 event    even-sheet zero        (even Maass, the flip)
#   other real  PHASE-ONLY — milestone reached, orbit not closed
# Off the named lines, if phase milestones exist but never close,
# the ghost's question is measured: completion-locus confinement.
#
#   lines: 0.25 (seat) / 0.50 (pole) — named
#           0.30 / 0.40 / 0.45 — off-line
#   t in [8, 23] covers seats 2..8 and the measured cuspidals.
import numpy as np, mpmath as mp, sys, time
mp.mp.dps = 50

M = 60
nodes = np.concatenate([[0.0],
        0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)
cw = 1.0 / np.array(
    [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W_ = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W_ / DX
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

def Lmat(s, NC=500):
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

NBR = 14          # branches tracked (by |lam| at seed)
TOL_ONELIKE = 0.02
LAM_FLOOR = 0.10  # a milestone counts only for macroscopic lam —
                  # sub-floor eigenvalues jitter the real axis
                  # meaninglessly at finite NC

def seed_branches(s, NC):
    W, V = np.linalg.eig(Lmat(s, NC))
    order = np.argsort(-np.abs(W))[:NBR]
    return [{'lam': W[j], 'vec': V[:, j] / np.linalg.norm(V[:, j])}
            for j in order]

def advance(branches, s, NC):
    W, V = np.linalg.eig(Lmat(s, NC))
    Vn = V / np.linalg.norm(V, axis=0, keepdims=True)
    used = set()
    news = []
    for b in branches:
        ov = np.abs(Vn.conj().T @ b['vec'])
        rank = np.argsort(-ov)
        j = next(j for j in rank if j not in used)
        used.add(j)
        news.append((W[j], Vn[:, j]))
    return news

def refine_event(sigma, ta, tb, la, lb, NC):
    """bisect the Im-sign change; return (t*, lam*) at the
    real-eigenvalue event."""
    for _ in range(14):
        tm = 0.5 * (ta + tb)
        w = np.linalg.eigvals(Lmat(sigma + 1j * tm, NC))
        lm = w[np.argmin(np.abs(w - 0.5 * (la + lb)))]
        if np.sign(lm.imag) == np.sign(la.imag):
            ta, la = tm, lm
        else:
            tb, lb = tm, lm
    tm = 0.5 * (ta + tb)
    w = np.linalg.eigvals(Lmat(sigma + 1j * tm, NC))
    lm = w[np.argmin(np.abs(w - 0.5 * (la + lb)))]
    return tm, lm

def scan_line(sigma, t0=8.0, t1=23.0, dt=0.05, NC=500):
    print(f'=== sigma = {sigma}  t in [{t0},{t1}]  NC={NC} ===',
          flush=True)
    ts = np.arange(t0, t1 + 1e-9, dt)
    branches = seed_branches(sigma + 1j * ts[0], NC)
    events = []
    t_prev = ts[0]
    for t in ts[1:]:
        news = advance(branches, sigma + 1j * t, NC)
        for k, (b, (lam_new, vec_new)) in enumerate(
                zip(branches, news)):
            if b['lam'].imag == 0:
                continue
            if np.sign(lam_new.imag) != np.sign(b['lam'].imag):
                events.append((t_prev, t, k, b['lam'], lam_new))
            b['lam'], b['vec'] = lam_new, vec_new
        t_prev = t
    out = []
    seen = set()
    for ta, tb, k, la, lb in events:
        te, le = refine_event(sigma, ta, tb, la, lb, NC)
        key = (round(te, 2), int(np.sign(le.real)))
        if abs(le) < LAM_FLOOR or key in seen:
            continue
        seen.add(key)
        out.append((te, k, le))
        tag = ('+1-COMPLETION' if abs(le - 1) < TOL_ONELIKE
               else '-1-FLIP' if abs(le + 1) < TOL_ONELIKE
               else 'phase-only')
        print(f'  t={te:9.4f}  br{k:2d}  lam*={le.real:+.6f}'
              f'{le.imag:+.2e}j  |lam|={abs(le):.6f}  {tag}',
              flush=True)
    return out

if __name__ == '__main__':
    lines = [0.25, 0.30, 0.40, 0.45, 0.50]
    if len(sys.argv) > 1:
        lines = [float(x) for x in sys.argv[1:]]
    summary = {}
    for sg in lines:
        ev = scan_line(sg)
        n_p1 = sum(1 for _, _, l in ev if abs(l - 1) < TOL_ONELIKE)
        n_m1 = sum(1 for _, _, l in ev if abs(l + 1) < TOL_ONELIKE)
        n_ph = len(ev) - n_p1 - n_m1
        summary[sg] = (n_p1, n_m1, n_ph)
    print('\n=== completion census ===')
    print('sigma   +1-events  −1-flip  phase-only')
    for sg, (a, b, c) in summary.items():
        print(f'{sg:5.2f}   {a:9d}  {b:7d}  {c:10d}')
