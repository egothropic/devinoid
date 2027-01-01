# EDGE-ARG — decompose the argument-principle winding of det(I2-M) by edge.
# If the vertical edges carry the winding and their arg is dominated by a
# named term, the counting close-out opens: N_total(boundary arg, derivable)
# = N_line (seats) => no off-line zeros.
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
    return np.linalg.det(np.eye(2) - Mm), Mm[0,0]
def edge_arg(pts):  # continuous arg accumulation along a point list
    tot = 0.0; prev = np.angle(pts[0])
    for p in pts[1:]:
        a = np.angle(p); d = a - prev
        if d > np.pi: d -= 2*np.pi
        if d < -np.pi: d += 2*np.pi
        tot += d; prev = a
    return tot
t0 = time.time()
SL, SR, TB, BB = 0.05, 0.45, 30.0, 2.0
steps = 600
print(f'rectangle sigma in [{SL},{SR}], t in [{TB},{TB}]  steps={steps}')
# left vertical (t down->up), right vertical (up->down), bottom, top
lv = [dM(SL + 1j*(TB + (TB-BB)*k/steps))[0] for k in range(steps+1)]
rv = [dM(SR + 1j*(TB - (TB-BB)*k/steps))[0] for k in range(steps+1)]
bt = [dM(SL + (SR-SL)*k/steps + 1j*BB)[0] for k in range(steps+1)]
tp = [dM(SR - (SR-SL)*k/steps + 1j*TB)[0] for k in range(steps+1)]
aL, aR, aB, aT = edge_arg(lv), edge_arg(rv), edge_arg(bt), edge_arg(tp)
tot = aL + aR + aB + aT
print(f'  left  vertical (t 2->30):   darg = {aL:+.3f}')
print(f'  right vertical (t 30->2):   darg = {aR:+.3f}')
print(f'  bottom edge (s .05->.45):   darg = {aB:+.3f}')
print(f'  top edge    (s .45->.05):   darg = {aT:+.3f}')
print(f'  TOTAL winding/2pi = {tot/(2*np.pi):+.3f}   (expect -13 for t in [2,30]: 13 seats)')
# M11 asymptotics on each vertical edge: |M11| and arg drift
for name, sgm, ts in [('left edge', SL, [5,15,28]), ('right edge', SR, [5,15,28]), ('line', 0.25, [5,15,28])]:
    for tt in ts:
        dd, m11 = dM(sgm + 1j*tt)
        print(f'   {name} t={tt}: |dM|={abs(dd):.3e} arg(dM)={np.angle(dd):+.3f}  M11={m11.real:+.3f}{m11.imag:+.3f}j')
print(f'done [{time.time()-t0:.0f}s]')
