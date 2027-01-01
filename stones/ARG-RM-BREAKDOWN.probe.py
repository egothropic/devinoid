# ARG-RM-BREAKDOWN — where does the excess phase accumulate past t=60?
# Scan local slope of arg r_M and min|dM| on both edges, t in [55,80].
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

T0, T1, steps = 55.0, 80.0, 400
ts = np.linspace(T0, T1, steps + 1)
phi = np.zeros(steps+1); dv = np.zeros(steps+1)
prev=None; acc=0.0
t0=time.time()
for k,tt in enumerate(ts):
    v = rM(tt); a = np.angle(v); dv[k]=abs(v)
    if prev is not None:
        d=a-prev
        if d>np.pi: d-=2*np.pi
        if d<-np.pi: d+=2*np.pi
        acc+=d
    phi[k]=acc; prev=a
# local slope profile
h = ts[1]-ts[0]
print('=== local arg-slope (rad per t-unit), window of 10 ===')
for ck in np.arange(56, 80, 2):
    k=int((ck-T0)/(T1-T0)*steps)
    lo,hi=max(k-5,0),min(k+5,steps)
    slope=(phi[hi]-phi[lo])/((hi-lo)*h)
    rvm=-2*np.log(ck/(np.pi*np.e))
    flag='  <== EXCESS' if slope < 1.5*rvm else ''
    print(f'  t={ck:5.1f}: slope={slope:+7.2f}  (RvM {rvm:+.2f}){flag}')
# near-zeros of dM on each edge
print('\n=== |dM| minima scan on edges ===')
for sgm in [0.05, 0.45]:
    vals = [(tt, abs(dM(sgm+1j*tt))) for tt in np.linspace(55,80,100)]
    vals.sort(key=lambda z: z[1])
    print(f'  sigma={sgm}: 3 smallest |dM|: ' +
          ', '.join(f't={tt:.2f} |dM|={v:.3e}' for tt,v in vals[:3]))
print(f'done [{time.time()-t0:.0f}s]')
