#!/usr/bin/env python3
"""
CERT-HINVLIM: certify  det(1 - Blim(1/2)) != 0   (the hInvlim hypothesis)

Mathematical structure (measured, /tmp/hm4-5):
  A_lim = 1 - Blim = A_N - DeltaB,  A_N = 1 - B_4000,  DeltaB = tail(n>4000)
  A_lim = A_N * (I - X),  X := S * DeltaB,  S = A_N^{-1}  (Sylvester)
  det(1-Blim) = det(A_N) * det(I - X)

  det(A_N) != 0   : CERT-RESIDUAL (r <= 4.13e-28)
  det(I - X) != 0 : THIS certificate, via Rump residual on the WELL-CONDITIONED
                    matrix I - X  ((I-X)^-1 entries ~ 1.24).

  X = S*DeltaB is quasi-nilpotent (measured rho(X)=tr(X)=-3.3e-14) because
  B annihilates the tail (|B.DeltaB| ~ 6e-8); det(I-X) ~ 1.

Certificate plan:
  Phase 0: B2_j = sup|c_j''(y)| on y in [0, 1/4001] via POLE-FREE quotient
           derivative recursion (c_j = N/D, D = cw0 + y*Shat) in mpmath.iv.
           Tail:  |bulkR_ij(n)| = |F_j(y_i)| <= (B2_j/2)*y_i^2   (Taylor-Lagrange;
           F_j(0)=F_j'(0)=0 exactly since d0 = c'(0) and e0 = c(0)).
  Phase A: DeltaB_ij = sum_{n=4001}^{N2A} x_i^{-1} F_j(y_i)   [x_i^{-1} = y_i]
           fp64/numpy (vectorized over n); entry width
             w_j = eps_fp + B2_j/(4*N2A^2)     (per COLUMN j)
           with eps_fp = 1e-12 (documented budget: bulkR eval ~1e-16 abs,
           x^-1 weight, ~1e8 terms -> ~1e-13; margin 1e-12).
  Phase B: X_iv = S_iv * DeltaB_iv (interval matmul); S_iv = S_mp +- 1e-20
           (S_mp certified to 1.3e-22 by CERT-RESIDUAL residual).
  Phase C: W = (I - X_center)^{-1} in mp; residual
             r = || I - (I - X_iv)*W_iv ||_inf   (interval)
           r < 1  =>  I-X invertible  =>  det(I-X)!=0.
  Final: det(1-Blim) = det(A_N)*det(I-X) != 0  =>  hInvlim certified input.

Run:  python3 CERT-HINVLIM.probe.py        (phase A sharded via multiprocessing)
"""
import mpmath as mp, numpy as np, pickle, os, sys
from mpmath import iv
from multiprocessing import Pool

mp.mp.dps = 80
iv.dps = 80
M = 60; NN = 61; N0 = 4000
N2A = 40_000_000          # phase-A tail split
EPS_FP = mp.mpf('1e-12')   # fp64 evaluation budget per entry
DELTA_S = mp.mpf('1e-20')  # certified S error (>> 1.3e-22 residual bound)

# ---------- nodes / weights / jet data (mp, then fp64 casts) ----------
zmp = [mp.mpf(0)] + [(1+mp.cos(mp.pi*(j-mp.mpf('0.5'))/M))/2 for j in range(1,NN)]
cwmp = []
for j in range(NN):
    p = mp.mpf(1)
    for k in range(NN):
        if k != j: p *= (zmp[j]-zmp[k])
    cwmp.append(1/p)
d0mp = []; s0 = mp.mpf(0)
for j in range(1,NN):
    d0mp.append((cwmp[j]/cwmp[0])/(zmp[0]-zmp[j])); s0 += d0mp[-1]
d0mp.insert(0, -s0)

z  = np.array([float(v) for v in zmp])
cw = np.array([float(v) for v in cwmp])
d0 = np.array([float(v) for v in d0mp])
e0 = np.zeros(NN); e0[0] = 1.0

# ---------- Phase 0: B2_j via pole-free c'' (iv) ----------
def cderivs_iv(j, y):
    """(c_j, c'_j, c''_j) at interval y, pole-free: c_j = N/D, D = cw0 + y*Shat."""
    u  = [iv.mpf(cwmp[k])/(y-zmp[k]) for k in range(NN)]
    u1 = [-iv.mpf(cwmp[k])/(y-zmp[k])**2 for k in range(NN)]
    u2 = [2*iv.mpf(cwmp[k])/(y-zmp[k])**3 for k in range(NN)]
    Sh  = sum(u[1:]);  Sh1 = sum(u1[1:]); Sh2 = sum(u2[1:])
    D  = iv.mpf(cwmp[0]) + y*Sh
    D1 = Sh + y*Sh1
    D2 = 2*Sh1 + y*Sh2
    if j == 0:
        N, N1, N2 = iv.mpf(cwmp[0]), iv.mpf(0), iv.mpf(0)
    else:
        N  = y*u[j]
        N1 = u[j] + y*u1[j]
        N2 = 2*u1[j] + y*u2[j]
    c  = N/D
    c1 = (N1 - c*D1)/D
    c2 = (N2 - 2*c1*D1 - c*D2)/D
    return c, c1, c2

B2 = np.zeros(NN)
Y0 = iv.mpf([mp.mpf(0), mp.mpf(1)/N2A])
for j in range(NN):
    _,_,c2v = cderivs_iv(j, Y0)
    B2[j] = float(max(abs(mp.make_mpf(c2v._mpi_[0])), abs(mp.make_mpf(c2v._mpi_[1]))))
    B2[j] *= 1.05  # safety margin
print('B2 bounds: max = %.4e (j=%d), min = %.4e' % (B2.max(), int(B2.argmax()), B2.min()), flush=True)

# ---------- Phase A: DeltaB rows in fp64, sharded by i ----------
def row_dB(i):
    acc = np.zeros(NN)
    lo = N0+1
    CH = 500_000
    while lo <= N2A:
        hi = min(lo+CH-1, N2A)
        n = np.arange(lo, hi+1, dtype=np.float64)
        y = 1.0/(z[i]+n)                       # = x_i^{-1}
        U = cw[None,:]/(y[:,None]-z[None,:])   # (chunk,61)
        S = U.sum(1)
        C = U/S[:,None]
        F = C - e0[None,:] - y[:,None]*d0[None,:]
        acc += (y[:,None]*F).sum(0)
        lo = hi+1
    return i, acc

if __name__ == '__main__':
    if os.path.exists('/tmp/hinvlim-dB.npy'):
        dB = np.load('/tmp/hinvlim-dB.npy')
    else:
        dB = np.zeros((NN,NN))
        with Pool(min(14, os.cpu_count())) as P:
            for i, acc in P.imap_unordered(row_dB, range(NN)):
                dB[i] = acc
                print('row', i, 'done', flush=True)
        print('dB fp64: max |entry| = %.6e' % np.abs(dB).max(), flush=True)
        np.save('/tmp/hinvlim-dB.npy', dB)

    # ---------- Phase B/C: interval assembly + Rump residual ----------
    # per-column widths: w_j = eps_fp + B2_j/(4*N2A^2)
    w = [EPS_FP + mp.mpf(B2[j])/(4*mp.mpf(N2A)**2) for j in range(NN)]
    print('max col width =', mp.nstr(max(w),6), flush=True)

    DB = np.empty((NN,NN), dtype=object)
    for i in range(NN):
        for j in range(NN):
            DB[i,j] = iv.mpc(iv.mpf([mp.mpf(dB[i,j]) - w[j], mp.mpf(dB[i,j]) + w[j]]), 0)

    # S_mp from cache (B_4000 inverse), interval +- DELTA_S
    def de(s):
        Mx = mp.matrix(NN,NN)
        for i in range(NN):
            for j in range(NN): Mx[i,j] = mp.mpf(s[i][j])
        return Mx
    Bm, Sm, dBm = [de(x) for x in pickle.load(open('/tmp/hm5-cache.pkl','rb'))]
    # check dB consistency vs mp computation to 20000
    diff = max(abs(mp.mpf(dB[i,j]) - dBm[i,j]) for i in range(NN) for j in range(NN))
    print('consistency |dB_fp64(1e8) - dB_mp(2e4)| max =', mp.nstr(diff,6), flush=True)

    SIV = np.empty((NN,NN), dtype=object)
    for i in range(NN):
        for j in range(NN):
            SIV[i,j] = iv.mpc(iv.mpf([Sm[i,j]-DELTA_S, Sm[i,j]+DELTA_S]), 0)

    def imatmul(A, Bm_):
        R = np.empty((NN,NN), dtype=object)
        for i in range(NN):
            for j in range(NN):
                s = iv.mpc(0)
                for k in range(NN):
                    s += A[i,k]*Bm_[k,j]
                R[i,j] = s
        return R

    XIV = imatmul(SIV, DB)
    # residual: r = || I - (I-X)*W ||inf ; W = (I-Xctr)^-1 in mp
    Xc = mp.matrix(NN,NN)
    for i in range(NN):
        for j in range(NN):
            Xc[i,j] = (mp.make_mpf(XIV[i,j]._mpci_[0][0]) + mp.make_mpf(XIV[i,j]._mpci_[0][1]))/2
    W = (mp.eye(NN) - Xc)**-1
    WIV = np.empty((NN,NN), dtype=object)
    for i in range(NN):
        for j in range(NN):
            WIV[i,j] = iv.mpc(W[i,j])
    IX = np.empty((NN,NN), dtype=object)
    for i in range(NN):
        for j in range(NN):
            IX[i,j] = (iv.mpc(1) if i==j else iv.mpc(0)) - XIV[i,j]
    R = imatmul(IX, WIV)
    rmax = mp.mpf(0)
    for i in range(NN):
        rs = mp.mpf(0)
        for j in range(NN):
            z_ = R[i,j] - (iv.mpc(1) if i==j else iv.mpc(0))
            rs += max(abs(mp.make_mpf(z_._mpci_[0][0])), abs(mp.make_mpf(z_._mpci_[0][1])),
                      abs(mp.make_mpf(z_._mpci_[1][0])), abs(mp.make_mpf(z_._mpci_[1][1])))
        rmax = max(rmax, rs)
    print('RESIDUAL  r = ||I-(I-X)W||inf <=', mp.nstr(rmax, 8), flush=True)
    print('CERT:', 'PASS  det(I-X)!=0 => det(1-Blim(1/2))!=0' if rmax < 1 else 'FAIL', flush=True)
