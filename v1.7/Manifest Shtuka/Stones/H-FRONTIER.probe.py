# H-FRONTIER — name the FE cofactor h, and re-census the ghost.
#
# Measured so far (even-channel probe, banked):
#   det(1-L(1-s))/det(1-L(s)) = phi(s)*h(s),   phi = xi(2s-1)/xi(2s)
#   h real-axis ~ sigma+1/2 (residual -> 4e-4 at center), NC-stable.
# If det(1-L) ~ Z_+/xi(2s-1) then h = Z_+(1-s)/Z_+(s) = the INVERSE
# of Efrat's classical FE factor for the even Selberg zeta.  Naming
# h names the functional equation, measured.
#
# A. h on the real axis + involution test h(s)h(1-s) ?= 1
# B. log h fit:  log h(s) = c1 u + c3 u^3 + c5 u^5,  u = s-1/2
#    (involution forces odd-in-u; c1 and the cubic residue name it)
# C. candidate battery: exp / linear-shift / zeta-shifted /
#    gamma-ratio / trig — plus R vs the classical scattering det
#    phi_sc = sqrt(pi) Gamma(s-1/2)/Gamma(s) zeta(2s-1)/zeta(2s)
#    (note xi-ratio = phi_sc * (s-1)/s exactly)
# D. off-axis |h|, arg h structure
# E. ghost eigenvalue lambda_1 ~ +0.6797: s-dependence + eigenvector
#    fingerprint vs the boundary columns a_s, b_s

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

NC = 1600
def Lm(s):
    w = W_i[:, :NC] ** (-2.0 * s)
    return (np.einsum('in,inj->ij', w, R_max[:, :NC, :])
            + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0))
def dm(s): return np.linalg.det(EYE - Lm(s))
def xi(u): return 0.5*u*(u-1)*mp.pi**(-u/2)*mp.gamma(u/2)*mp.zeta(u)
def phi(s): return complex(xi(2*s-1)/xi(2*s))            # completed-zeta ratio
def phi_sc(s): return complex(mp.sqrt(mp.pi)*mp.gamma(s-mp.mpf('0.5'))
                            /mp.gamma(s)*mp.zeta(2*s-1)/mp.zeta(2*s))
def hh(s): return dm(1-s)/dm(s)/phi(s)

print("== A. h on the real axis + involution test ==")
print(f"{'sig':>6} {'|det(1-L)|':>11} {'h':>10} {'h-(s+.5)':>10} {'h*h(1-s)':>10}")
for sig in [0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.48,
            0.55,0.6,0.65,0.7,0.75,0.8,0.85,0.9,0.95]:
    h = hh(sig); prod = h*hh(1-sig)
    print(f"{sig:6.2f} {abs(dm(sig)):11.4e} {h.real:10.4f} {h.real-sig-0.5:10.4f} {prod.real:10.4f}")

print("\n== B. log h = c1 u + c3 u^3 + c5 u^5 (least squares, u = s-1/2) ==")
us, lhs = [], []
for sig in np.arange(0.1, 0.91, 0.05):
    us.append(sig - 0.5); lhs.append(np.log(hh(sig).real))
us = np.array(us); lhs = np.array(lhs)
A = np.stack([us, us**3, us**5], 1)
c = np.linalg.lstsq(A, lhs, rcond=None)[0]
print(f"   c1={c[0]:+.4f} c3={c[1]:+.4f} c5={c[2]:+.4f}")
print(f"   refs: 1 (s+1/2 slope), 0.5 (e^(u/2)), pi/4={mp.pi/4:.4f}, "
      f"ln2={mp.log(2):.4f}, pi/2={mp.pi/2:.4f}")
res = lhs - A@c
print(f"   max residual = {np.abs(res).max():.4e}")

print("\n== C. candidate battery, h ?= candidate (residual at each sigma) ==")
cands = {
    's+1/2':            lambda s: s+0.5,
    '(2s+1)/(3-2s)':    lambda s: (2*s+1)/(3-2*s),
    'sqrt((2s+1)/(3-2s))': lambda s: mp.sqrt((2*s+1)/(3-2*s)),
    'e^{(2s-1)/2}':     lambda s: mp.exp((2*s-1)/2),
    'e^{2s-1}':         lambda s: mp.exp(2*s-1),
    'z(2s+1)/z(3-2s)':  lambda s: mp.zeta(2*s+1)/mp.zeta(3-2*s),
    '(3-2s)z(3-2s)/((2s+1)z(2s+1))': lambda s: (3-2*s)*mp.zeta(3-2*s)/((2*s+1)*mp.zeta(2*s+1)),
    'G(s+1/4)/G(5/4-s)':lambda s: mp.gamma(s+mp.mpf('0.25'))/mp.gamma(mp.mpf('1.25')-s),
    'tan(pi(2s-1)/4)+1':lambda s: mp.tan(mp.pi*(2*s-1)/4)+1,
    '1/(3-2s)^2':       lambda s: 1/(3-2*s)**2,
}
sigs = [0.1, 0.2, 0.3, 0.4]
hdr = f"{'candidate':>28}" + "".join(f" | s={s:.1f}" for s in sigs)
print(hdr); hvals = {s: hh(s).real for s in sigs}
for name, f in cands.items():
    row = "".join(f" | {hvals[s]/float(f(s)):+.4f}" for s in sigs)
    print(f"{name:>28}{row}")
print("(entries are h/candidate — 1.0000 would name h)")
print(f"\n   R/phi_sc (det-ratio vs classical scattering):")
for s in sigs:
    r = (dm(1-s)/dm(s))/phi_sc(s)
    print(f"   s={s}: R/phi_sc = {r:+.4f}")

print("\n== D. off-axis h ==")
print(f"{'s':>14} {'|h|':>10} {'arg h/pi':>9} {'|h|/|s+.5|':>11}")
for s in [0.3+2j, 0.3+5j, 0.4+4j, 0.35+4j, 0.25+7j, 0.6+3j, 0.7+4j]:
    h = hh(s)
    print(f"{s!r:>14} {abs(h):10.4f} {np.angle(h)/np.pi:9.4f} {abs(h)/abs(s+0.5):11.4f}")

print("\n== E. ghost lambda_1: s-dependence + eigenvector fingerprint ==")
for s in [0.8, 0.9, 1.0, 1.1, 1.3, 1.6]:
    L = Lm(s)
    wv, V = np.linalg.eig(L)
    i = np.argsort(-wv.real)[1]          # 2nd-largest (below leading ~1)
    lam = wv[i]; v = V[:, i].real
    a = zeta_h(2*s); b = zeta_h(2*s+1)
    ca = abs(np.dot(v/v.max(), a/a.max())); cb = abs(np.dot(v/v.max(), b/b.max()))
    print(f"s={s}: lam1={lam:+.6f}  d0.v={d0@v:+.2f}  corr~a={ca:.3f} corr~b={cb:.3f}")
print(f"   refs: ln2={mp.log(2):.6f}  z(2)-1={mp.zeta(2)-1:.6f}  "
      f"1-1/e={1-mp.e**-1:.6f}  z(3)-1={mp.zeta(3)-1:.6f}")
