#!/usr/bin/env python3
# THE-RADIUS-LAW — is the milestone radius curve FAMILY-UNIVERSAL?
#
# THE-COMPLETION-LOCUS measured: every spectral height has a
# phase milestone on every sigma-line (the schedule is
# sigma-robust); the milestone's radius r_t(sigma) descends
# through 1 at the family's home line (seats sigma*=0.25,
# cuspidals sigma*=0.50).
#
# The decisive question (does the forall collapse?): if the
# radius law is separable — r_t(sigma) = g(sigma)/g(sigma*) —
# then within a family there is ONE radius curve and ONE
# crossing constant.  The 'line' is then literally a single
# number the family's engine-sector owns; the closure-constant
# is a property of the generator, not of each zero.
#
# Test: collect every phase milestone on 8 sigma-lines, cluster
# by spectral height, build the radius matrix R[h, sigma], and
# check (a) rank-1-ness (separable), (b) within-family spread
# of r at each sigma (universal curve?), (c) milestone-height
# drift t(sigma).
import numpy as np, mpmath as mp, json, time
mp.mp.dps = 50

exec(open('THE-COMPLETION-LOCUS.probe.py').read()
     .split("if __name__")[0])   # Lmat, seed_branches, advance,
                                # refine_event, constants

SIGMAS = [0.25, 0.32, 0.40, 0.45, 0.50]
T0, T1, DT, NC = 8.5, 22.5, 0.06, 350

def collect_events(sigma):
    """all phase milestones on the line sigma+it: [(t*, lam*)]."""
    ts = np.arange(T0, T1 + 1e-9, DT)
    branches = seed_branches(sigma + 1j * ts[0], NC)
    raw = []
    t_prev = ts[0]
    for t in ts[1:]:
        news = advance(branches, sigma + 1j * t, NC)
        for k, (b, (lam_new, vec_new)) in enumerate(
                zip(branches, news)):
            if b['lam'].imag == 0:
                continue
            if np.sign(lam_new.imag) != np.sign(b['lam'].imag):
                raw.append((t_prev, t, k, b['lam'], lam_new))
            b['lam'], b['vec'] = lam_new, vec_new
        t_prev = t
    out, seen = [], set()
    for ta, tb, k, la, lb in raw:
        te, le = refine_event(sigma, ta, tb, la, lb, NC)
        key = (round(te, 2), int(np.sign(le.real)))
        if abs(le) < LAM_FLOOR or key in seen:
            continue
        seen.add(key)
        out.append((te, le))
    return out

if __name__ == '__main__':
    t_start = time.time()
    data = {}
    for sg in SIGMAS:
        ev = collect_events(sg)
        data[sg] = [(te, le.real) for te, le in ev]
        print(f'sigma={sg}: {len(ev)} milestones '
              f'({time.time()-t_start:.0f}s)', flush=True)
    json.dump({str(k): v for k, v in data.items()},
              open('THE-RADIUS-LAW.events.json', 'w'))

    # ---- cluster milestones by (sign, height) across sigmas ----
    evs = [(sg, te, lam) for sg, lst in data.items()
           for te, lam in lst]
    evs.sort(key=lambda x: (int(np.sign(x[2])), x[1]))
    clusters = []
    for sg, te, lam in evs:
        sgn = int(np.sign(lam))
        if clusters and sgn == clusters[-1][0] and \
                te - clusters[-1][2] < 0.3:
            clusters[-1][1].append((sg, te, lam))
            clusters[-1][2] = max(clusters[-1][2], te)
        else:
            clusters.append([sgn, [(sg, te, lam)], te])
    miles = [c for c in clusters if len(c[1]) >= 4]
    print(f'\n{len(miles)} milestones present on >=4 lines\n')

    # ---- per-milestone radius series r(sigma) ----
    print(f'{"height":>8} {"sgn":>3} ' +
          ' '.join(f'{sg:5.2f}' for sg in SIGMAS))
    rows = []
    for sgn, lst, _ in miles:
        by_sg = {sg: (te, abs(lam)) for sg, te, lam in lst}
        t_med = np.median([te for _, te, _ in lst])
        r = [by_sg[sg][1] if sg in by_sg else np.nan
             for sg in SIGMAS]
        # home line: sigma where r closest to 1
        home = SIGMAS[int(np.nanargmin(
            [abs(x - 1) for x in r]))]
        rows.append((sgn, t_med, r, home))
        print(f'{t_med:8.3f} {sgn:+3d} ' +
              ' '.join((f'{x:5.2f}' if np.isfinite(x)
                        else '  -  ') for x in r) +
              f'  home={home}')

    # ---- family-universality: within-family spread per sigma ----
    print('\n--- within-family spread of r(sigma) ---')
    for fam, home_sg in [('seat(*=.25)', 0.25),
                         ('plus(*=.50)', 0.50),
                         ('minus(*=.50)', 0.50)]:
        if fam == 'seat(*=.25)':
            grp = [r for sgn, _, r, h in rows
                   if h == 0.25 and sgn > 0]
        elif fam == 'plus(*=.50)':
            grp = [r for sgn, _, r, h in rows
                   if h == 0.50 and sgn > 0]
        else:
            grp = [r for sgn, _, r, h in rows
                   if h == 0.50 and sgn < 0]
        if len(grp) < 2:
            continue
        G = np.array(grp)
        spr = np.nanmax(G, 0) - np.nanmin(G, 0)
        print(f'{fam}: n={len(grp)}  spread per sigma = ' +
              ' '.join(f'{x:.3f}' for x in spr))

    # ---- separability: rank-1 check on r-matrix ----
    print('\n--- separability (log-domain rank-1) ---')
    allr = np.array([r for _, _, r, _ in rows])
    ok = np.all(np.isfinite(allr) & (allr > 0), 1)
    L = np.log(allr[ok])
    U, S, Vt = np.linalg.svd(L - L.mean(0), full_matrices=False)
    print('singular values of centered log-R:', np.round(S, 3))
    print('top-sv fraction:', round(S[0] ** 2 / (S ** 2).sum(), 4))
    print(f'\ntotal {time.time()-t_start:.0f}s')
