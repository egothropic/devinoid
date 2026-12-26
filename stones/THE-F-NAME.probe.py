# THE-F-NAME — what is F (the cofactor R)?
# hypothesis: det(1-L) = zeta(2s) * D_odd(s) * (archimedean) —
# R carries the ODD cuspidal spectrum: dips on Re s=1/2 at odd
# Maass parameters, NOT even ones (the sheet split).
# zeta(2s) has no zeros on Re s=1/2 (2s on Re=1) — dips there
# are purely cuspidal.
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()

ODD  = [13.77975, 17.73856, 19.42348, 21.31580]
EVEN = [9.53370, 12.17301, 14.35851, 16.13807, 18.18092, 20.10669]

NC = 800
print('=== sigma=0.5 line scan, t in [8,25], NC=800 ===')
ts = np.arange(8, 25.01, 0.05)
vs  = np.array([abs(det_at(0.5+1j*t, NC)) for t in ts])
vR  = np.array([abs(det_at(0.5+1j*t, NC)/complex(mp.zeta(1+2j*t))) for t in ts])
def dips(v):
    out = []
    for i in range(2, len(ts)-2):
        if v[i] == min(v[i-2:i+3]) and v[i] < 0.6*max(v[i-2], v[i+2]):
            out.append((ts[i], v[i]))
    return out
dd, dr = dips(vs), dips(vR)
print(f'det dips: {[(round(t,2), f"{v:.1e}") for t,v in dd]}')
print(f'R   dips: {[(round(t,2), f"{v:.1e}") for t,v in dr]}')
print(f'odd  Maass: {ODD}')
print(f'even Maass: {EVEN}')
print('det-dip to odd  match:', [(round(t,2), min(abs(t-r) for r in ODD))  for t,_ in dd])
print('det-dip to even match:', [(round(t,2), min(abs(t-r) for r in EVEN)) for t,_ in dd])

print('\n=== depth check at odd heights (zero vs notch) ===')
for r in ODD:
    v8 = abs(det_at(0.5+1j*r, 800)); v2 = abs(det_at(0.5+1j*r, 2500))
    print(f'r={r}: NC800={v8:.3e} NC2500={v2:.3e} ratio={v8/v2:.2f}', flush=True)

print('\n=== F structure: log F vs s (linear? gamma-shaped?) ===')
NC = 1500
for sg in [0.10, 0.20, 0.30]:
    row = []
    for t in [6, 10, 14, 18]:
        s = complex(sg, t)
        d = det_at(s, NC)
        F = d*complex(mp.zeta(2*s+1))/(complex(mp.zeta(2*s))*(2*s-1))
        row.append(F)
    print(f'sig={sg}: log|F|/t = ' + ' '.join(f'{np.log(abs(f))/t:.4f}' for f,t in zip(row,[6,10,14,18]))
          + '   arg(F)/pi = ' + ' '.join(f'{np.angle(f)/np.pi:.3f}' for f in row), flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
