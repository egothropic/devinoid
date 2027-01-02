# COLD-GROK — who is the cold phase's ground state?
#
# A. Crossing convergence: s*(NC) — does the level-crossing of the
#    ghost vs the true lambda_0 converge to a named point (the seat
#    s=1? 6/5?) or sit stably at ~1.18?
# B. lambda_1(s): the plateau value at s=1 (0.6797 vs e/4=0.679570,
#    ln2, 1-1/e...) and the large-s asymptote (~0.75 vs 3/4) —
#    is Cold-Grok a named function?
# C. Eigenvector profile: where does its mass live on the nodes —
#    near x=0 (the Farey-indifferent direction, the freezing
#    mechanism) or the far boundary?  Rank-2 channel content:
#    overlaps with e0/d0 (boundary data) vs bulk smoothness.
# D. Eigenvector tracking across the crossing — confirm the two
#    eigenvalues actually swap (the top slot's eigenvector goes
#    ghost-like past s*).

import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
mp.mp.dps = 30

NMAX = 1602
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))
R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)
def Lm(s, NC=1600):
    w = W_i[:, :NC] ** (-2.0 * s)
    return (np.einsum('in,inj->ij', w, R_max[:, :NC, :])
            + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0))

def top2(s, NC):
    wv, V = np.linalg.eig(Lm(s, NC))
    i = np.argsort(-wv.real)
    return wv[i[:2]].real, V[:, i[:2]].real

print("== A. crossing s* vs NC ==")
for NC in [200, 400, 800, 1600]:
    sstar, gmin = None, 1e9
    for s in np.arange(1.05, 1.30, 0.005):
        wv, _ = top2(s, NC)
        g = wv[0]-wv[1]
        if g < gmin: gmin, sstar = g, s
    print(f"NC={NC:5d}: s*={sstar:.3f}  min-gap={gmin:.4f}")

print("\n== B. lambda_1(s): plateau value + asymptote + named constants ==")
print(f"{'s':>5} {'lam_ghost':>11}")
for s in [0.9, 1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 6.0]:
    wv, _ = top2(s, 1600)
    lam = wv[1] if s < 1.18 else wv[0]      # ghost is 2nd below s*, top above
    print(f"{s:5.1f} {lam:11.6f}")
print(f"   refs: e/4={mp.e/4:.6f}  ln2={mp.log(2):.6f}  zeta(2)-1={mp.zeta(2)-1:.6f}"
      f"  1-1/e={1-mp.e**-1:.6f}  3/4=0.75  2/3={mp.mpf(2)/3:.6f}")
# NC-check of the s=1 value against e/4
print("   NC-convergence of lambda_ghost(1):")
for NC in [400, 800, 1600]:
    wv, _ = top2(1.0, NC)
    print(f"   NC={NC}: lam={wv[1]:+.7f}  lam-e/4={wv[1]-float(mp.e/4):+.2e}")

print("\n== C. eigenvector profile — mass distribution on the nodes ==")
wv, V = top2(1.0, 1600)
v = V[:, 1]                                # the ghost
vn = v/np.abs(v).max()
mass = np.abs(vn)**2
order = np.argsort(nodes)
print("   node x : |v|^2 profile (10 deciles of sorted nodes):")
dec = np.array_split(order, 10)
for j, grp in enumerate(dec):
    print(f"   x in [{nodes[grp].min():.3f},{nodes[grp].max():.3f}]: mass={mass[grp].sum():.4f}")
# boundary content: e0 = value-at-0 direction, d0 = slope-at-0 direction
print(f"   e0.v = {e0@v:+.3f}   d0.v = {d0@v:+.2f}   |v|={np.linalg.norm(v):.3f}")
print(f"   smoothness: |v[i+1]-v[i]| mean={np.abs(np.diff(vn)).mean():.4f}  "
      f"max={np.abs(np.diff(vn)).max():.4f}")
# is v ~ a power of (1+x)?  or related to boundary columns?
g = 1/(1+nodes)
for name, f in [('1/(1+x)', g), ('(1+x)^-2', g**2), ('x', nodes), ('x^2', nodes**2),
                ('a-col(2)', zeta_h(2.0)), ('b-col(3)', zeta_h(3.0))]:
    c = np.corrcoef(v, f)[0,1]
    print(f"   corr(v, {name}) = {c:+.4f}")

print("\n== D. swap check — eigenvector identity across s* ==")
wv1, V1 = top2(1.0, 1600); wv2, V2 = top2(1.4, 1600)
for a in range(2):
    for b in range(2):
        ov = abs(np.dot(V1[:,a]/np.linalg.norm(V1[:,a]),
                        V2[:,b]/np.linalg.norm(V2[:,b])))
        print(f"   overlap v(s=1,{a+1}) . v(s=1.4,{b+1}) = {ov:.3f}")
