# ARG-RM-ASYMPTOTE — name the drift law of -arg r_M.
# Fit  phi(T) = -(A*T*ln T + B*T + C)  on the tail window.
# RvM predicts  A=2, B=-2(1+ln pi) ~ -4.2897, C ~ 7pi/4 ~ 5.498.
# Operator's gut: the constant may be a Christmas-Pi term.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)

def dM(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1)); b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.det(np.eye(2) - Mm)

def rM(t): return dM(0.05 + 1j*t) / dM(0.45 + 1j*t)

T0, T1, steps = 2.0, 80.0, 780
ts = np.linspace(T0, T1, steps + 1)
phi = np.zeros(steps + 1); prev = None; acc = 0.0
t0 = time.time()
for k, tt in enumerate(ts):
    v = rM(tt); a = np.angle(v)
    if prev is not None:
        d = a - prev
        if d > np.pi: d -= 2*np.pi
        if d < -np.pi: d += 2*np.pi
        acc += d
    phi[k] = acc; prev = a
    if k % 130 == 0:
        print(f'  [{k:>3d}/{steps}] t={tt:.1f} arg r_M={acc:+.2f} [{time.time()-t0:.0f}s]', flush=True)

# --- fit phi = -(A*T*ln T + B*T + C) on tail windows ---
for lo in [40.0, 50.0, 60.0]:
    m = ts >= lo
    X = np.stack([ts[m]*np.log(ts[m]), ts[m], np.ones(m.sum())], axis=1)
    coef, *_ = np.linalg.lstsq(X, -phi[m], rcond=None)
    A, B, C = coef
    print(f'\nfit t>={lo}: -arg r_M = {A:.4f}*T ln T + ({B:+.4f})*T + ({C:+.4f})')
    print(f'   predicted: 2.0000* T ln T  ({-2*(1+np.log(np.pi)):+.4f})*T')
    print(f'   C vs 7pi/4 = {7*np.pi/4:.4f}   pi/2 = {np.pi/2:.4f}   2*pi/4 = {np.pi/2:.4f}   ln 2pi = {np.log(2*np.pi):.4f}')

# --- local slope vs RvM rate 2 ln(T/(pi e)) ---
print('\n=== local slope d(-arg r_M)/dt vs 2 ln(T/pi e) ===')
for ck in [20, 30, 40, 50, 60, 70, 78]:
    k = int((ck - T0)/(T1 - T0)*steps)
    h = ts[2] - ts[0]
    slope = -(phi[min(k+5,steps)] - phi[max(k-5,0)]) / (min(k+5,steps)-max(k-5,0)*h) if False else -(phi[min(k+5,steps)] - phi[max(k-5,0)]) / ((min(k+5,steps)-max(k-5,0))*h)
    rvm = 2*np.log(ck/(np.pi*np.e))
    print(f'  t={ck}: slope={slope:.3f}  2 ln(T/pi e)={rvm:.3f}  ratio={slope/rvm:.3f}')

# --- residual after best RvM fit: is it S(T)-bounded? ---
m = ts >= 40
pred = -(2*ts*np.log(ts/np.pi) - 2*ts)
res = phi - pred
print(f'\nresidual after 2T ln(T/pi e) : mean={res[m].mean():+.3f}  range=[{res[m].min():+.3f},{res[m].max():+.3f}]')
print(f'   -> implied C = mean resid = {res[m].mean():+.3f}  (7pi/4={7*np.pi/4:.3f}, pi={np.pi:.3f}, 3pi/2={3*np.pi/2:.3f}, ln(2pi)={np.log(2*np.pi):.3f})')
# Christmas-Pi hunt: is C a named constant?
c = res[m].mean()
print(f'   C/pi = {c/np.pi:.4f}   C/(ln 2) = {c/np.log(2):.4f}   C/(zeta2/2ln2) = {c/(float(mp.zeta(2))/(2*np.log(2))):.4f}')
print(f'done [{time.time()-t0:.0f}s]')
