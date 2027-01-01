# THE-UNIQUE-ZERO — is each seat branch's |lam|=1 crossing UNIQUE in sigma?
# If ln|lam(sigma,t*)| = kappa(0.25-sigma) holds below the stratum,
# the branch completes at exactly one abscissa -> the family's sigma*
# is a single shared constant, and the residual is one number.
import numpy as np, mpmath as mp, time, json
mp.mp.dps = 30
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split("if __name__")[0])

# seat milestones from banked events: (t*, kappa)
SEATS = [(10.479,1.5736),(12.478,1.2765),(15.115,2.3216),
         (16.438,1.3689),(18.756,2.0285),(20.390,1.6924),(21.420,1.4427)]
SIGMAS = [0.25, 0.20, 0.15, 0.10, 0.05]
NC = 250

def eig_top(s, n=6):
    L = np.array(Lmat(s, NC), dtype=complex)
    w, v = np.linalg.eig(L)
    idx = np.argsort(-np.abs(w))[:n]
    return w[idx], v[:, idx]

def track(s_prev, s_new, lam_prev, vec_prev):
    """match branch by eigenvector overlap + eigenvalue continuity."""
    w, v = eig_top(s_new, len(lam_prev))
    out = []
    used = set()
    for lp, vp in zip(lam_prev, vec_prev.T):
        ov = np.abs(v.conj().T @ vp)
        ov[list(used)] = -1
        j = int(np.argmax(ov))
        used.add(j)
        out.append((w[j], v[:, j]))
    return out

t0 = time.time()
for t_st, kappa in SEATS:
    # identify the branch at sigma=0.25: eigenvalue nearest +-1 rung crossing
    w, v = eig_top(0.25 + 1j*t_st, 8)
    j = int(np.argmax(np.abs(np.abs(w)-0)*0 + (-np.abs(np.abs(w)-1))))
    j = int(np.argmin(np.abs(np.abs(w)-1)))
    lam, vec = w[j], v[:, j]
    print(f't*={t_st}: branch |lam(0.25)|={abs(lam):.4f} arg={np.angle(lam)/np.pi:.3f}pi',
          flush=True)
    row = [(0.25, lam)]
    lams, vecs = [lam], [vec]
    s_prev = 0.25
    for sg in SIGMAS[1:]:
        matched = track(s_prev, sg + 1j*t_st, np.array(lams), np.column_stack(vecs))
        lam2, vec2 = matched[0]
        row.append((sg, lam2))
        lams, vecs = [lam2], [vec2]
        s_prev = sg
    print('   ' + '  '.join(
        f'{sg}:ln|lam|={np.log(abs(l)) :+.3f} pred={kappa*(0.25-sg):+.3f}'
        for sg, l in row), flush=True)
print(f'\ntotal {time.time()-t0:.0f}s')
