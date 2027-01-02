# COLD-GROK-2 — what IS the ghost? pollution vs real spectrum
import numpy as np, mpmath as mp
mp.mp.dps = 50

def build(M, cheb=True):
    """collocation machinery on M interior nodes (+ boundary node 0)."""
    if cheb:
        nodes = np.concatenate([[0.0],
            0.5*(1+np.cos(np.pi*(np.arange(M)+0.5)/M))])
    else:
        nodes = np.linspace(0.0, 1.0, M+1)
    nn = len(nodes)
    cw = 1.0/np.array([np.prod(nodes[j]-np.delete(nodes,j)) for j in range(nn)])
    W = cw[None,:]/cw[:,None]; DX = nodes[:,None]-nodes[None,:]
    with np.errstate(divide='ignore', invalid='ignore'):
        D = W/DX
    np.fill_diagonal(D,0.0); D[~np.isfinite(D)] = 0.0
    np.fill_diagonal(D,-D.sum(axis=1))
    d0 = D[0,:]; e0 = np.zeros(nn); e0[0]=1.0
    def interp_pts(y):
        d = y[:,None]-nodes[None,:]
        with np.errstate(divide='ignore', invalid='ignore'):
            A = cw[None,:]/d
        A[~np.isfinite(A)] = 0.0
        return A/A.sum(axis=1, keepdims=True)
    return nodes, e0, d0, interp_pts

def Lmat(s, M=60, NC=1600, cheb=True, boundary=True):
    nodes, e0, d0, interp_pts = build(M, cheb)
    ns = np.arange(1, NC+1)
    Mz = np.zeros((len(nodes), len(nodes)), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns); w = (zi+ns)**(-2.0*s)
        R = interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:]
        Mz[i] = w@R
        if boundary:
            Mz[i] += complex(mp.zeta(2*s, zi+1))*e0 \
                   + complex(mp.zeta(2*s+1, zi+1))*d0
    return Mz, nodes

def ghost_pair(Mz):
    w, V = np.linalg.eig(Mz)
    i = np.argsort(-w.real)
    return w[i[:3]], V[:,i[:3]]

print("== A. nn-dependence (M=40,60,80) at s=1,2 ==")
for s in [1.0, 2.0]:
    for M in [40, 60, 80]:
        Mz,_ = Lmat(s, M=M, NC=1200)
        w,_ = ghost_pair(Mz)
        print(f"  s={s} M={M}: top3 = {w[0].real:.7f} {w[1].real:+.7f} {w[2].real:+.7f}")

print("== B. uniform nodes (M=40) — does ghost survive non-Chebyshev? ==")
for cheb in [True, False]:
    Mz,_ = Lmat(1.0, M=40, NC=800, cheb=cheb)
    w,_ = ghost_pair(Mz)
    w2 = np.sort(w.real)[::-1]
    print(f"  cheb={cheb}: top5 = {[f'{z:+.6f}' for z in w2[:5]]}")

print("== C. boundary channel OFF (bulk B only) vs ON ==")
for bnd in [True, False]:
    Mz,_ = Lmat(1.0, M=60, NC=1200, boundary=bnd)
    w,_ = ghost_pair(Mz)
    print(f"  boundary={bnd}: {w[0].real:.7f} {w[1].real:+.7f} {w[2].real:+.7f}")

print("== D. ghost asymptote — 1-lam fit on s in 2..8 ==")
ss, gs = [], []
for s in [2.0,3.0,4.0,5.0,6.0,7.0,8.0]:
    Mz,_ = Lmat(s, M=60, NC=1200)
    w,_ = ghost_pair(Mz); g = w[0].real
    ss.append(s); gs.append(g)
    print(f"  s={s}: lam1={g:.6f}  1-lam={1-g:.6f}  (1-lam)*s={((1-g)*s):.4f}  (1-lam)*s^2={((1-g)*s*s):.3f}  (1-lam)*ln(s)={((1-g)*np.log(s)):.4f}")

print("== E. periodic-orbit delta candidates vs lam1 (decay check) ==")
# fixed points of branch n: x solves x=1/(x+n); eigenvalue (x+n)^{-2s}
for n in [1,2,3]:
    x = (np.sqrt(n*n+4)-n)/2.0; C = x+n
    print(f"  fix(n={n}): x={x:.4f} lam(s=1)={C**-2:.4f} lam(s=2)={C**-4:.4f}")
# 2-cycles (n,m): x = [0;n,m] => x = 1/(n + 1/(m+x))
for n,m in [(1,2),(1,3),(2,3),(2,1),(3,1)]:
    # iterate T: x -> 1/(n + 1/(m+x))
    x = 0.5
    for _ in range(200): x = 1.0/(n + 1.0/(m+x))
    y = 1.0/(m+x)  # other point of cycle
    C = (x+n)*(y+m)
    print(f"  cyc({n},{m}): x={x:.4f} lam(s=1)={C**-2:.4f} lam(s=2)={C**-4:.4f}")

print("== F. grid-refinement residual: v(M=60) -> eval on M=80 grid ==")
Mz60, n60 = Lmat(1.0, M=60, NC=1200)
w60, V60 = ghost_pair(Mz60)
v60 = V60[:,1].real  # ghost eigenvector
# interpolate v60 (function on n60) onto n80 grid via barycentric
_,_,_,ip = build(60)
n80 = np.concatenate([[0.0], 0.5*(1+np.cos(np.pi*(np.arange(80)+0.5)/80))])
d80 = n80[:,None]-n60[None,:]
cw60 = 1.0/np.array([np.prod(n60[j]-np.delete(n60,j)) for j in range(len(n60))])
with np.errstate(divide='ignore', invalid='ignore'):
    AA = cw60[None,:]/d80
AA[~np.isfinite(AA)] = 0.0
v80i = (AA/AA.sum(1,keepdims=True)) @ v60
Mz80, _ = Lmat(1.0, M=80, NC=1200)
Lv = Mz80 @ v80i
res = Lv - w60[1].real*v80i
print(f"  lam_ghost(60)={w60[1].real:.6f}  ||Lv-lv||_inf={np.abs(res).max():.4f}  ||Lv||={np.abs(Lv).max():.4f}  relres={np.abs(res).max()/np.abs(Lv).max():.3f}")
# same for true lambda_0 as control
w0, V0 = ghost_pair(Mz60); v0 = V0[:,0].real
v0i = (AA/AA.sum(1,keepdims=True)) @ v0
Lv0 = Mz80 @ v0i; res0 = Lv0 - w0[0].real*v0i
print(f"  lam_0={w0[0].real:.6f}  ||Lv-lv||_inf={np.abs(res0).max():.2e}  relres={np.abs(res0).max()/np.abs(Lv0).max():.2e}")
