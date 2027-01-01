# THE-STRIP-SWEEP — the counterexample hunt + the R-identification
# (1) |det| dip census on OFF-axis sigma lines, t in [5,55]:
#     any interior minimum off sigma=1/4 is a candidate det-zero
#     not at a zeta-half — the one object that breaks
#     det = zeta(2s)*R with nonvanishing R.
# (2) positive control: the sigma=1/4 line, same range —
#     all dips must coincide with gamma_k/2.
# (3) R-identification: F = det*zeta(2s+1)/(zeta(2s)*(2s-1))
#     — does the second cusp enter as a factor? (F flat?)
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()

def scan(sig, NC=800, t0_=5.0, t1=55.0, dt=0.1):
    ts = np.arange(t0_, t1+1e-9, dt)
    vs = np.array([abs(det_at(sig+1j*t, NC)) for t in ts])
    return ts, vs

print('=== off-axis hunt: sigma != 1/4, t in [5,55], NC=800 ===')
for sig in [0.05, 0.10, 0.15, 0.20, 0.30, 0.35, 0.40, 0.45]:
    ts, vs = scan(sig)
    flags = []
    for i in range(1, len(ts)-1):
        if vs[i] < 0.5*max(vs[i-1], vs[i+1]) and vs[i] < min(vs[i-1], vs[i+1]):
            flags.append((ts[i], vs[i]))
    print(f'sigma={sig:.2f}: min|det|={vs.min():.3e} @t={ts[vs.argmin()]:.1f}'
          f'  dips<0.5x: {len(flags)}' +
          (f'  {[(round(t,1),f"{v:.1e}") for t,v in flags[:6]]}' if flags else ''),
          flush=True)

print('\n=== positive control: sigma=0.25 ===')
ts, vs = scan(0.25)
dips = []
for i in range(1, len(ts)-1):
    if vs[i] < 0.5*max(vs[i-1], vs[i+1]) and vs[i] < min(vs[i-1], vs[i+1]):
        dips.append(ts[i])
gam = [float(mp.im(mp.zetazero(k)))/2 for k in range(1, 40)]
matched = sum(1 for t in dips if any(abs(t-g) < 0.15 for g in gam))
print(f'{len(dips)} dips on-axis, {matched} match a zeta-half')
print('unmatched:', [round(t,2) for t in dips
      if not any(abs(t-g) < 0.15 for g in gam)])

print('\n=== R-identification: F = det*zeta(2s+1)/(zeta(2s)*(2s-1)) ===')
NC = 1500
Fs, Rs = [], []
for sg in [0.10, 0.20, 0.30, 0.40]:
    for t in [6, 10, 14, 18, 22]:
        s = complex(sg, t)
        d = det_at(s, NC)
        z2 = complex(mp.zeta(2*s)); z21 = complex(mp.zeta(2*s+1))
        R = d/z2
        F = d*z21/(z2*(2*s-1))
        Rs.append(abs(R)); Fs.append(abs(F))
Rs, Fs = np.array(Rs), np.array(Fs)
for nm, a in [('R', Rs), ('F', Fs)]:
    print(f'{nm}: min={a.min():.3f} max={a.max():.3f} '
          f'cv={a.std()/a.mean():.3f}')
print(f'\ndone [{time.time()-t0:.0f}s]')
