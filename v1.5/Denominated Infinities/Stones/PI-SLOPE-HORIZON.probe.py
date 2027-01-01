# PI-SLOPE-HORIZON — is the truncation exponent pi/2?
# Triangulation (operator): NC->inf (instrument-horizon), the
# carry-cocycle seam (2pi deck group), and the slope of pi
# (the archimedean Gamma slope e^{-pi t/2}) are one slope at
# three levels. Measurable form: if |det_NC - det_inf| ~ C*NC^-a
# then the NC-doubling step-ratio -> 2^a. Claim: a = pi/2
# (step-ratio 2^{pi/2} = 2.9707, dead center of the banked
# 2.47-3.47 range). Extract a at deeper NC than the original
# bridge run (which stopped at 4000).
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
NCs = [500, 1000, 2000, 4000, 8000]
PI = float(mp.pi)
print(f'candidates: 2^(pi/2)={2**(PI/2):.4f}  pi={PI:.4f}  '
      f'e={float(mp.e):.4f}  2^1.5={2**1.5:.4f}')
for s in [0.30+10j, 0.15+18j, 0.40+21j, 0.25+7.0667j]:
    vals = np.array([det_at(s, nc) for nc in NCs])
    steps = np.abs(np.diff(vals))
    rates = steps[:-1] / steps[1:]
    # alpha via endpoint fit: |det_NC - det_8000| ~ C NC^-a
    err = np.abs(vals[:-1] - vals[-1])
    a_fit = -np.polyfit(np.log(NCs[:-1]), np.log(err), 1)[0]
    print(f'\ns={s}  |det|_8000={abs(vals[-1]):.5f}')
    print('  steps  : ' + '  '.join(f'{x:.3e}' for x in steps))
    print('  ratios : ' + '  '.join(f'{r:.4f}' for r in rates))
    print(f'  alpha(log-log endpoint fit) = {a_fit:.4f}   '
          f'pi/2 = {PI/2:.4f}   log2(pi) = {np.log2(PI):.4f}'
          + f'  [{time.time()-t0:.0f}s]', flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
