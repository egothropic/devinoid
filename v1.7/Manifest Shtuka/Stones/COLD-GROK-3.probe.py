# COLD-GROK-3 — is the ghost the d0 (derivative-functional) direction?
# and does it carry its own zeta/entropy structure?
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
NMAX=1602; ns_all=np.arange(1,NMAX+1); MZ=np.arange(256)[None,:]
AZ=(nodes+1.0)[:,None]; ZA=AZ+MZ
def zeta_h(u):
    s=ZA**(-u); t=AZ[:,0]+256.0
    return (s.sum(1)+t**(1-u)/(u-1)+0.5*t**(-u)
            +u/12.0*t**(-u-1)-u*(u+1)*(u+2)/720.0*t**(-u-3)
            +u*(u+1)*(u+2)*(u+3)*(u+4)/30240.0*t**(-u-5))
R_max=[]
for i,zi in enumerate(nodes):
    y=1.0/(zi+ns_all)
    R_max.append(interp_pts(y)-e0[None,:]-y[:,None]*d0[None,:])
R_max=np.stack(R_max); Wi=nodes[:,None]+ns_all[None,:]
def Lm(s,NC=1600):
    w=Wi[:,:NC]**(-2.0*s)
    return (np.einsum('in,inj->ij',w,R_max[:,:NC,:])
            +np.outer(zeta_h(2*s),e0)+np.outer(zeta_h(2*s+1),d0))

print("== A. is v_ghost the d0 direction? ==")
w,V=np.linalg.eig(Lm(1.0)); i=np.argsort(-w.real)
for k in range(3):
    v=V[:,i[k]].real; v=v/np.linalg.norm(v)
    print(f"  slot{k}: lam={w[i[k]].real:+.6f}  cos(v,d0)={np.dot(v,d0)/np.linalg.norm(d0):+.4f}"
          f"  cos(v,e0)={v[0]:+.4f}  |d0|={np.linalg.norm(d0):.1f}")
# also: (L d0)/d0 ratio at dominant node
Ld = Lm(1.0) @ (d0/np.linalg.norm(d0))
j = np.argmax(np.abs(d0))
print(f"  (L·d0/|d0|)_j / (d0/|d0|)_j at argmax j={j}: {Ld[j]/(d0[j]/np.linalg.norm(d0)):.6f}")

print("== B. boundary-block localization: submatrix spectral radius ==")
o=np.argsort(nodes)
for eps in [0.02,0.05,0.1,0.2,0.5,1.0]:
    idx=np.where(nodes<eps)[0]
    Sub=Lm(1.0)[np.ix_(idx,idx)]
    ev=np.linalg.eigvals(Sub)
    print(f"  x<{eps}: {len(idx)} nodes, sr={ev[np.argmax(ev.real)].real:.6f}")

print("== C. ghost 'entropy' — pressure slope d/ds log lam1 ==")
for s in [0.8,1.0,1.2,2.0]:
    h=0.02
    wa=np.sort(np.linalg.eigvals(Lm(s-h)).real)[::-1]
    wb=np.sort(np.linalg.eigvals(Lm(s+h)).real)[::-1]
    # ghost is slot 1 below s*, slot 0 above
    k = 1 if s<1.18 else 0
    g1,g2 = wa[k],wb[k]
    print(f"  s={s}: lam1'={((g2-g1)/(2*h)):+.5f}  (log lam1)'={((np.log(g2)-np.log(g1))/(2*h)):+.5f}"
          f"   vs entropy -2.373")

print("== D. zeta-structure fits for lam1(s) ==")
print("    s   lam1     lam1*Z(2s)   lam1*Z(2s+1)  lam1/Z(2s-1)  lam1/(1-2^-2s)...")
for s in [1.0,1.5,2.0,3.0,4.0]:
    wa=np.sort(np.linalg.eigvals(Lm(s)).real)[::-1]
    g=wa[0] if s>1.18 else wa[1]
    z2,z3=float(mp.zeta(2*s)),float(mp.zeta(2*s+1))
    zm = float(mp.zeta(2*s-1)) if abs(2*s-2)>1e-9 else float('nan')
    print(f"  {s}: {g:.6f}  {g*z2:.4f}     {g*z3:.4f}      {g/zm if zm==zm else float('nan'):.4f}       {g/(1-2**(-2*s)):.4f}")

print("== E. v at orbit points 1/n — comb profile ==")
_,V_=np.linalg.eig(Lm(1.0)); i_=np.argsort(-np.linalg.eigvals(Lm(1.0)).real)
w2,V2=np.linalg.eig(Lm(1.0)); i2=np.argsort(-w2.real)
vg=V2[:,i2[1]].real
ip = interp_pts(1.0/np.arange(1,31))
u = ip@vg
print("   n : v(1/n)")
for n in range(1,31):
    print(f"  {n:3d}: {u[n-1]:+.4f}")
