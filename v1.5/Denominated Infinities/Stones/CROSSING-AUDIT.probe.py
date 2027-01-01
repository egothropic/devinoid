# CROSSING-AUDIT — true crossing vs branch-switch artifact
# For each §27 crossing (t, σc): evaluate BOTH eigenvalues at σc−δ, σc, σc+δ.
# TRUE crossing: one branch's Im passes continuously through 0.
# SWITCH artifact: near1 jumps branches; each branch keeps its Im sign.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eig2(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.eigvals(Mm)

CR = [(24.0,0.2483),(55.5,0.2378),(56.0,0.2352),(26.5,0.2491),(12.5,0.2516),
      (48.0,0.2244),(36.0,0.2626),(41.5,0.2738),(33.5,0.2604),(49.5,0.2717),
      (59.5,0.2914),(44.5,0.2226),(32.5,0.2447),(38.5,0.3002),(10.5,0.2519),
      (53.5,0.3578),(30.5,0.2247),(58.0,0.3608),(20.5,0.2563),(42.5,0.2960),
      (16.5,0.2419),(50.5,0.3613),(25.0,0.2531),(57.0,0.4343),(29.5,0.3318)]
D = 0.002
print(f'{"t":>5} {"σc":>7} | {"Im brA (σc−δ,σc+δ)":>26} {"Im brB":>26}   verdict')
true = 0; art = 0
for tk, sc in CR:
    evm = eig2((sc-D) + 1j*tk); ev0 = eig2(sc + 1j*tk); evp = eig2((sc+D) + 1j*tk)
    # match branches by continuity (nearest eigenvalue across the three points)
    def pair_order(e0_, e1_):
        d = min(abs(e0_[0]-e1_[0])+abs(e0_[1]-e1_[1]),
                abs(e0_[0]-e1_[1])+abs(e0_[1]-e1_[0]))
        return d
    # order ev0, evp to match evm's ordering
    def match(ref, other):
        a, b = ref
        c, d = other
        if abs(a-c)+abs(b-d) <= abs(a-d)+abs(b-c): return (c,d)
        return (d,c)
    o0 = match(evm, ev0); op = match(evm, evp)
    imA = (evm[0].imag, op[0].imag); imB = (evm[1].imag, op[1].imag)
    cA = imA[0]*imA[1] < 0; cB = imB[0]*imB[1] < 0
    # also: |Im| must get small at σc for a true crossing
    small = min(abs(o0[0].imag), abs(o0[1].imag))
    v = 'TRUE' if (cA or cB) and small < 0.05 else ('GRAZE' if small < 0.02 else 'SWITCH-ARTIFACT')
    if v == 'TRUE': true += 1
    elif v == 'SWITCH-ARTIFACT': art += 1
    print(f'{tk:5.1f} {sc:7.4f} | ({imA[0]:+9.5f},{imA[1]:+9.5f})'
          f'   ({imB[0]:+9.5f},{imB[1]:+9.5f})   {v}', flush=True)
print(f'\nTRUE crossings: {true}, switch-artifacts: {art}, grazes: {len(CR)-true-art}')
