# EFF-FRONTIER — the denominated slope measured ACROSS its zero.
# THE-HORIZON-SLOPE banked alpha=1+2sigma (depth-2 jets e0,d0;
# omitted y^2 tail ~ NC^{-(1+2s)}). Prediction: fitted exponent
# alpha(sigma) crosses 0 at the c2 rung s=-1/2 and reads the
# divergence ORDER past it (alpha=-1 at -1 etc). And the
# effective frontier sigma_eff(NC) = -1/2 + ln(1/eps)/(2 ln NC)
# — linear in 1/ln NC, intercept the rung.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)

def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)

t0 = time.time()
NCs = [200, 400, 800, 1600, 3200]
# sigma grid dodging the rungs -1/2, -1 exactly
sigs = np.arange(-1.18, -0.28, 0.04)
print(f'{"sigma":>7}  ' + ' '.join(f'NC={n:<8}' for n in NCs) +
      '   alpha_fit   1+2sigma')
rows = {}
for x in sigs:
    vals = np.array([det_at(complex(x), nc) for nc in NCs])
    lg = np.abs(vals) + 1e-300
    # exponent from successive step sizes: |det_NC - det_2NC| ~ NC^-a
    steps = np.abs(np.diff(vals)) + 1e-300
    a_fit = -np.polyfit(np.log(NCs[:-1]), np.log(steps), 1)[0]
    rows[x] = (vals, a_fit)
    print(f'{x:+.3f}  ' + ' '.join(f'{np.log10(l):8.2f}' for l in lg) +
          f'   {a_fit:+8.4f}  {1+2*x:+8.4f}', flush=True)

# effective frontier: deepest sigma whose last step-ratio is "settled"
# (step still shrinking): rho = step_last/step_prev < 1 => converging
print('\neffective frontier (last step still shrinking):')
for i, nc in enumerate(NCs[:-1]):
    # use steps straddling this NC where possible
    pass
for tol in [0.9, 0.7, 0.5]:
    pts = []
    for x in sigs:
        vals = np.abs(rows[x][0])
        steps = np.abs(np.diff(vals))
        ratio = steps[-1] / steps[-2]
        if ratio < tol:
            pts.append(x)
    if pts:
        print(f'  tol={tol}: deepest settled sigma = {min(pts):+.3f}   '
              f'(NC window 800->3200)')
print(f'\ndone [{time.time()-t0:.0f}s]')
