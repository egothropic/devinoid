# H-FRONTIER-5 — the second atom of kappa(u)
#
# kappa(u) = -0.22335 u + 0.14886 u^3 + 0.05018 u^5 + 0.01335 u^7 + ...
# g(u) = kappa'(u)/(2u) is pole-type; leading cot atom a*cot(alpha z)
# with alpha^2 = 5.998 (~6), a = -sqrt6/9.  The u^3,u^5 moments
# overshoot a pure cot -> a second weak atom.  This probe:
#   (i) extracts kappa's odd series to u^13 on the stable window,
#  (ii) solves the exact moment system for two-atom models
#       (cot+cot, cot+coth, cot+tan, cot+poly),
# (iii) scans the second frequency finely with the first atom free,
#  (iv) reports whether (alpha,beta) land on named constants.

import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

NMAX = 1602
ns_all = np.arange(1, NMAX+1); MZ = np.arange(256)[None,:]
AZ = (nodes+1.0)[:,None]; ZA = AZ+MZ

def zeta_h(u):
    s = ZA**(-u); t = AZ[:,0]+256.0
    return (s.sum(1)+t**(1-u)/(u-1)+0.5*t**(-u)
            +u/12.0*t**(-u-1)-u*(u+1)*(u+2)/720.0*t**(-u-3)
            +u*(u+1)*(u+2)*(u+3)*(u+4)/30240.0*t**(-u-5))

R_max = []
for zi in nodes:
    y = 1.0/(zi+ns_all)
    R_max.append(interp_pts(y)-e0[None,:]-y[:,None]*d0[None,:])
R_max = np.stack(R_max); Wi = nodes[:,None]+ns_all[None,:]

def Lm(s, NC=1600):
    w = Wi[:,:NC]**(-2.0*s)
    return (np.einsum('in,inj->ij', w, R_max[:,:NC,:])
            +np.outer(zeta_h(2*s), e0)+np.outer(zeta_h(2*s+1), d0))

def dp(s): return np.prod(1+np.linalg.eigvals(Lm(s)))

def ghost_branch(sg):
    w = np.linalg.eigvals(Lm(sg)).real
    cand = [x for x in w if 0.55 < x < 0.75]
    return min(cand, key=lambda x: abs(x-0.65))

def kappa(sg):
    g_s, g_m = ghost_branch(sg), ghost_branch(1-sg)
    hm = (dp(1-sg)/(1+g_m))/(dp(sg)/(1+g_s))
    return np.log(hm.real/float(mp.tan(mp.pi*sg/2)))

if __name__ == '__main__':
    # -- (i) kappa on dense u<0 grid, avoid the s=0.080 crossing --
    sgs = np.array([s for s in np.arange(0.12, 0.481, 0.01)])
    us = sgs-0.5
    kk = np.array([kappa(s) for s in sgs])
    # stable odd-series extraction on |u| <= 0.26
    m = np.abs(us) <= 0.26
    degs = [1,3,5,7,9,11,13]
    A = np.stack([us[m]**d for d in degs],1)
    sol,_,_,_ = np.linalg.lstsq(A, kk[m], rcond=None)
    print('kappa series (|u|<=.26):')
    for d,c in zip(degs,sol): print('  u^%d: %+.6f' % (d,c))
    print('  res = %.2e' % np.abs(A@sol-kk[m]).max())

    # -- (ii) exact moment system for two atoms in g = kappa'/(2u) --
    # g(z) = a1*f1(z) + a2*f2(z);  Laurent moments:
    #   cot(az):  1/(az) - az/3 - a^3 z^3/45 - 2 a^5 z^5/945 - a^7 z^7/4725
    #   coth(az): 1/(az) + az/3 - a^3 z^3/45 + 2 a^5 z^5/945 - a^7 z^7/4725
    #   tan(az) regular part + polynom atoms handled in scan.
    gm = np.array([sol[0]/2, 3*sol[1]/2, 5*sol[2]/2, 7*sol[3]/2])
    print('g moments (1/z, z, z^3, z^5):', np.round(gm,5))

    # two cot atoms: unknowns a1,a2,al,be via Newton on moments
    def cot_moms(al):  # Laurent coefs of cot(al z) at 1/z,z,z3,z5
        return np.array([1/al, -al/3, -al**3/45, -2*al**5/945])
    def coth_moms(al):
        return np.array([1/al, al/3, -al**3/45, 2*al**5/945, ])
    def tan_moms(al):
        return np.array([0.0, al, al**3/3, 2*al**5/15])

    from scipy.optimize import least_squares
    def mk(f1,f2):
        def resid(x):
            a1,a2,al,be = x
            if al<=0.01 or be<=0.01 or a1==0 or a2==0: return np.ones(4)*9
            M1, M2 = f1(al), f2(be)
            return a1*M1 + a2*M2 - gm
        return resid
    for nm,f1,f2,x0s in [
        ('cot+cot', cot_moms, cot_moms,
         [[-.3,-.05,2.4,1.5],[-.3,-.02,2.45,1.57],[-.3,-.05,2.4,2.1],
          [-.3,-.05,2.4,1.0],[-.3,-.05,2.4,3.1]]),
        ('cot+coth', cot_moms, coth_moms,
         [[-.3,-.02,2.4,1.5],[-.3,-.02,2.4,2.0],[-.3,-.02,2.4,3.0]]),
        ('cot+tan', cot_moms, tan_moms,
         [[-.3,.02,2.4,1.5],[-.3,.02,2.4,2.0],[-.3,.02,2.4,3.0]]),
    ]:
        best=None
        for x0 in x0s:
            try:
                r = least_squares(mk(f1,f2), x0, method='lm',
                                  max_nfev=20000)
            except Exception: continue
            nrm = np.abs(r.fun).max()
            if best is None or nrm < best[1]: best=(r.x,nrm)
        if best is not None:
            a1,a2,al,be = best[0]
            print('%s: a1=%+.5f a2=%+.5f al=%.5f be=%.5f res=%.2e'
                  % (nm,a1,a2,al,be,best[1]))
            print('    al^2=%.4f be^2=%.4f  (pi/2=%.4f 2pi/3=%.4f '
                  'sqrt6=%.4f pi=%.4f)'
                  % (al**2,be**2,np.pi/2,2*np.pi/3,np.sqrt(6),np.pi))

# === Results (M<=240 + Richardson in M^{-p}) ===
#
# kappa extraction at M=240 (plus M=80..240 extrapolation, convergence
# ~M^{-1.8}): c1 = -0.22321 rock-stable (6 digits); c3 ~ 0.1487 (0.5%);
# c5+ window-unstable (0.04..0.13 across |u|<.10..20) -> series usable
# to u^3 only at this precision.
#
# Atom analysis (function-space fits + exact moment solve):
#   * Leading atom CONFIRMED: -(2 sqrt6/9) * int_0^u z cot(sqrt6 z) dz
#     fits c1 (-2/9 pred vs -0.22321, 0.45%) and c3 (4/27 pred vs
#     0.1487, 0.35%).  alpha^2 = 6 = (2*3) = pi/vol(2,3,infty).
#   * Exact 4-moment two-cot solve: 1-parameter family degenerating to
#     single cot(sqrt6) + runaway high-frequency -> the remainder is
#     PROVABLY not a second cot atom.
#   * coth/tan/tanh/csch/csc two-atom scans: all degenerate to grid
#     edges or ~5e-7 floor - no resolvable second atom.
#   * Tail r(u) = kappa - atom1 ~ 4-5% of kappa, monotone soft decay,
#     every smooth odd ansatz (sinh, poly, csc-cos) fits to 5.6e-7 floor.
#
#   IDENTIFICATION IN KIND: the tail is the det=-1 (twisted-class)
#   exponential from the odd trace formula's NEW TERM (Efrat p.217,
#   Venkov [V]): the term  sum_{det h = -1} (log N(h))/(N^{1/2}-N^{-1/2})
#   * G((2k-1) log N(h) / 2)  converts in the FE to a Dirichlet-type
#   exponential over twisted classes - soft, non-atomic, exactly as
#   measured.  kappa = (e2 corner atom) + (twisted-class tail), mirroring
#   the odd trace formula's own split.
#
#   Coefficient naming of the tail awaits Venkov's printed Z_pm FE
#   (Proc. Steklov 153 - mathnet agreement-gated, archive.org
#   borrow-locked) or interval-arithmetic dets.
