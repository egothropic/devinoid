# THE-BRIDGE-SEAT — will the borrowed bridge seat itself?
# The classical loan (Chang-Mayer: continuum det = Selberg zeta)
# splits into two internally-measurable halves:
#   1  truncation->continuum: does det_NC(s) converge pointwise?
#      If yes the continuum object exists and its zeros are
#      limits of measured zeros.
#   2  zeros-correspondence: already internally certified
#      (R = det/zeta(2s) nonvanishing in-window + 25/25 dips)
#   3  identity of G and R — is the pairing inherited zeta-FE
#      or the det's own? is the cofactor R a named factor?
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
def chi(u):
    return complex(mp.power(mp.pi, u-mp.mpf('0.5')) *
                   mp.gamma((1-u)/2)/mp.gamma(u/2))
t0 = time.time()

print('=== 1. det_NC pointwise convergence — rate ===')
for s in [0.30+10j, 0.15+18j, 0.40+21j]:
    vals = [det_at(s,nc) for nc in [250,500,1000,2000,4000]]
    steps = [abs(vals[i]-vals[i-1]) for i in range(1,5)]
    rates = [steps[i]/steps[i+1] for i in range(3)]
    print(f's={s}: |det|_4000={abs(vals[-1]):.5f} '
          f'step-ratios ' + ' '.join(f'{r:.2f}' for r in rates)
          + f' [{time.time()-t0:.0f}s]', flush=True)

print('\n=== 2. G vs inherited zeta-FE; cofactor pairing ===')
for sg, t in [(0.20,10.0),(0.22,18.0),(0.15,20.0)]:
    s = sg+1j*t; ss = (0.5-sg)+1j*t; u = 2*s
    z = complex(mp.zeta(u))
    G_zeta = np.conj(chi(u)*z)/z
    G_meas = det_at(ss,1500)/det_at(s,1500)
    R_a = det_at(s,1500)/z; R_b = det_at(ss,1500)/complex(mp.zeta(2*ss))
    print(f's={s}: G_meas={G_meas:.4f} G_zetaFE={G_zeta:.4f} '
          f'R(s*)/R(s)={R_b/R_a:.4f}', flush=True)

print('\n=== 3. identify R — flatten tests ===')
NC=1500
grid = [(sg,t) for sg in [0.10,0.20,0.30,0.40]
        for t in [8.0,12.0,16.0,20.0]]
cands = {
  'R raw':            lambda s: det_at(s,NC)/complex(mp.zeta(2*s)),
  'R/(2s-1)':         lambda s: det_at(s,NC)/complex(mp.zeta(2*s))/(2*s-1),
  'R*zeta(2s+1)/(2s-1)':lambda s: det_at(s,NC)/complex(mp.zeta(2*s))
                       *complex(mp.zeta(2*s+1))/(2*s-1),
  'R/(s-1/2)':        lambda s: det_at(s,NC)/complex(mp.zeta(2*s))/(s-0.5),
  'R/pi^(-s)Gam(s)':  lambda s: det_at(s,NC)/complex(mp.zeta(2*s))
                       /complex(mp.pi**(-s)*mp.gamma(s)),
}
for name, f in cands.items():
    vs = np.array([abs(f(sg+1j*t)) for sg,t in grid])
    print(f'  {name:22s} median={np.median(vs):.3e} '
          f'cv={vs.std()/vs.mean():.3f}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
