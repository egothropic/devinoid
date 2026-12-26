# THE-H-PHASE — pin `a` by the argument, not the modulus
# If A ~ e^{i(a s^2 + b s)} then arg F ~ -a*t^2 + ... :
# fit arg F(t) unwrapped at fixed sigma -> t^2 coeff = -a,
# sigma-independent. Cross-check vs sigma^2 at fixed t -> +a.
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0=time.time(); NC=800

def F_of(s):
    d = det_at(s, NC)
    return d*complex(mp.zeta(2*s+1))/(complex(mp.zeta(2*s))*(2*s-1))

print('=== phase of F: unwrapped arg vs t, quadratic coefficient ===')
aests = []
for sg in [0.10, 0.20, 0.30, 0.40]:
    ts = np.arange(6, 30, 0.1)
    args = np.unwrap(np.array([np.angle(F_of(complex(sg,t))) for t in ts]))
    # fit quadratic in t
    cf = np.polyfit(ts, args, 2)
    a_est = -cf[0]
    aests.append(a_est)
    resid = np.std(args - np.polyval(cf, ts))
    print(f'sigma={sg}: -a_quad={cf[0]:+.4f} -> a={a_est:.4f}  '
          f'linear={cf[1]:+.3f} const={cf[2]:+.2f}  resid={resid:.3f}', flush=True)
print(f'\nmean a = {np.mean(aests):.4f}  std = {np.std(aests):.4f}')
print(f'2/pi^2 = {2/np.pi**2:.4f}   ln2/pi = {np.log(2)/np.pi:.4f}   1/(2h) = {1/(2*2.3731):.4f}')

print('\n=== cross-check: arg F vs sigma^2 at fixed t -> +a ===')
for t in [10, 15, 20, 25]:
    sgs = np.arange(0.08, 0.46, 0.02)
    args = np.unwrap(np.array([np.angle(F_of(complex(sg,t))) for sg in sgs]))
    cf = np.polyfit(sgs**2, args, 1)
    print(f't={t}: +a = {cf[0]:+.4f}  (slope in sigma^2)', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
