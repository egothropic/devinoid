# H-FRONTIER-4 — the last named residues: k(s) and G(s)
#
# Ghost-corrected channel FEs (H-FRONTIER stone, findings 8-10):
#   det_meas(1-L_s) = (1-lam1(s)) Z_+(s)   det_meas(1+L_s) = (1+lam1(s)) Z_-(s)
# so
#   h-_corr(s) = Z_-(1-s)/Z_-(s) = [dp(1-s)/(1+lam1(1-s))]/[dp(s)/(1+lam1(s))]
#   h+_corr(s) = Z_+(1-s)/Z_+(s) = [dm(1-s)/(1-lam1(1-s))]/[dm(s)/(1-lam1(s))]
# and h+_corr . h-_corr = Z_PSL(1-s)/Z_PSL(s) = base . e^{-Q}  (flat 1.00000).
#
# Results (NC=1600, dps=50):
#   h-_corr = tan(pi s/2) . k(s)  with  k(s) = exp(kappa(u)), u = s - 1/2,
#   kappa an ODD power series  -0.2234 u + 0.1485 u^3 + 0.0543 u^5 + ...
#   (fit residual 1.5e-6 over sigma in [0.02,0.7]; extrapolates outside the
#   fit window at ~4e-5).  Infinite odd series = Vigneras's integral-form
#   elliptic exponent (Z_e2 = [1+tan]^{1/2} . e^{d_2/4}): h- carries the
#   squared order-2 elliptic ratio and k is its exponential part.
#   h+_corr = base(s) . exp(a I1 + b I2 + c I3),  (a,b,c) = (-1.630, -0.853, +1.924),
#   residual 5.5e-6, no constant term  ==  base . e^{-Q} / h-  (since the
#   product is base . e^{-Q} exactly).  The sole unnamed residue is kappa's
#   coefficient sequence -> Venkov's printed Z_± FE or higher precision.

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

def dm(s): return np.prod(1-np.linalg.eigvals(Lm(s)))
def dp(s): return np.prod(1+np.linalg.eigvals(Lm(s)))
def ghost(s):
    return min(np.linalg.eigvals(Lm(s)).real, key=lambda x: abs(x-0.68))

def I3set(sg):
    u = sg-0.5
    return [float(mp.quad(lambda v: v*mp.tan(mp.pi*v), [0,u])),
            float(mp.quad(lambda v: 1/mp.cos(mp.pi*v), [0,u])),
            float(mp.quad(lambda v: mp.cos(mp.pi*v/3)/mp.cos(mp.pi*v), [0,u]))]

def base(sig):
    return complex(mp.zeta(2-2*sig)/mp.zeta(2*sig)
                   *mp.gamma(2-2*sig)/mp.gamma(2*sig)
                   *(2*mp.pi)**(2*sig-1))

if __name__ == '__main__':
    sigs = [0.02,0.05,0.10,0.15,0.20,0.25,0.30,0.35,0.40,0.45,0.55,0.6,0.65,0.7]
    us, lks, hps = [], [], []
    for sg in sigs:
        g_s, g_m = ghost(sg), ghost(1-sg)
        hm = (dp(1-sg)/(1+g_m))/(dp(sg)/(1+g_s))
        us.append(sg-0.5); lks.append(np.log(hm.real/float(mp.tan(mp.pi*sg/2))))
        hps.append((dm(1-sg)/(1-g_m))/(dm(sg)/(1-g_s)))
    us = np.array(us); lks = np.array(lks)
    fit = us < 0
    for deg in [(1,3),(1,3,5)]:
        A = np.stack([us[fit]**d for d in deg],1)
        sol,_,_,_ = np.linalg.lstsq(A, lks[fit], rcond=None)
        full = np.stack([us**d for d in deg],1)
        print('k  deg%s: coefs=%s  resmax=%.2e'
              % (deg, np.round(sol,5), np.abs(full@sol-lks).max()))
    A = np.array([I3set(sg)+[1.0] for sg in sigs[:9]])
    yv = np.array([np.log(abs(hp/base(sg).real))
                   for hp,sg in zip(hps[:9],sigs[:9])])
    sol,_,_,_ = np.linalg.lstsq(A, yv, rcond=None)
    print('h+ (a,b,c,d)=%s  resmax=%.2e' % (np.round(sol,4), np.abs(A@sol-yv).max()))

    # -- kappa coefficient extraction + atom analysis --
    # ghost picker: the plateau branch (|x-0.65| in [0.55,0.75]),
    # NOT |x-0.68| -- the latter swaps branches at the s=0.080
    # diabolic crossing (COLD-GROK-4).
    def ghost_branch(sg):
        w = np.linalg.eigvals(Lm(sg)).real
        cand = [x for x in w if 0.55 < x < 0.75]
        return min(cand, key=lambda x: abs(x-0.65))
    def kappa(sg):
        g_s, g_m = ghost_branch(sg), ghost_branch(1-sg)
        hm = (dp(1-sg)/(1+g_m))/(dp(sg)/(1+g_s))
        return np.log(hm.real/float(mp.tan(mp.pi*sg/2)))
    sgs = np.array([s for s in np.arange(0.04,0.50,0.02)
                    if abs(s-0.06)>1e-9 and abs(s-0.08)>1e-9])
    us = sgs-0.5; kk = np.array([kappa(s) for s in sgs])
    m = np.abs(us) <= 0.30
    for deg in [(1,3,5),(1,3,5,7)]:
        A = np.stack([us[m]**d for d in deg],1)
        sol,_,_,_ = np.linalg.lstsq(A, kk[m], rcond=None)
        print('kappa deg%s: %s res=%.2e'
              % (deg, np.round(sol,5), np.abs(A@sol-kk[m]).max()))
    # g(u) = kappa'(u)/(2u): pole residue + leading cot-atom
    c = np.array([-0.22335, 0.14886, 0.05018, 0.01335])
    g = np.array([c[0]/2, 3*c[1]/2, 5*c[2]/2, 7*c[3]/2])
    al2 = -3*g[1]/g[0]
    print('g pole residue %.5f (~-1/9), leading cot atom:'
          ' alpha^2 = %.4f (~6), a = %.5f (~-sqrt6/9)'
          % (g[0], al2, g[0]*np.sqrt(al2)))
