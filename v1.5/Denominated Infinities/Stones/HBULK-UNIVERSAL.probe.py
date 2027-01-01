import mpmath as mp, sys
mp.mp.dps = 50
M = 60; NN = 61; NMAX = 500
z = [mp.mpf(0)] + [(1+mp.cos(mp.pi*(j-mp.mpf('0.5'))/M))/2 for j in range(1,NN)]
cw = []
for j in range(NN):
    p = mp.mpf(1)
    for k in range(NN):
        if k != j: p *= (z[j]-z[k])
    cw.append(1/p)
d0 = []; s0 = mp.mpf(0)
for j in range(1,NN):
    d0.append((cw[j]/cw[0])/(z[0]-z[j])); s0 += d0[-1]
d0.insert(0, -s0)
e0 = [mp.mpf(1)]+[mp.mpf(0)]*M

# bulkR table: Rt[i][n][j], n in 1..NMAX  (mpf, real)
Rt = []
for i in range(NN):
    rows = []
    for n in range(1, NMAX+1):
        y = 1/(z[i]+n)
        Ar = [cw[j]/(y-z[j]) for j in range(NN)]
        S = sum(Ar)
        rows.append([Ar[j]/S - e0[j] - y*d0[j] for j in range(NN)])
    Rt.append(rows)
print('bulkR table done', flush=True)

def mats(s):
    B = mp.matrix(NN,NN); Bp = mp.matrix(NN,NN)
    s2 = 2*s
    W = [mp.mpf(0)]*NN; Wp = [mp.mpf(0)]*NN
    for i in range(NN):
        rows = Rt[i]
        acc = [mp.mpc(0)]*NN; accp = [mp.mpc(0)]*NN
        for n in range(1, NMAX+1):
            x = z[i]+n
            w = x**(-s2); wp = -2*mp.log(x)*w
            R = rows[n-1]
            for j in range(NN):
                acc[j] += w*R[j]; accp[j] += wp*R[j]
        for j in range(NN):
            B[i,j] = acc[j]; Bp[i,j] = accp[j]
    return B, Bp

for s in [mp.mpf('0.25'), mp.mpc('0.25','7.067'), mp.mpc('0.1','2'), mp.mpc('0.45','54'), mp.mpc('0.05','54')]:
    B, Bp = mats(s)
    A = mp.eye(NN) - B
    S = A**-1
    nS = max(sum(abs(S[i,j]) for j in range(NN)) for i in range(NN))
    nB = max(sum(abs(B[i,j]) for j in range(NN)) for i in range(NN))
    nBp = max(sum(abs(Bp[i,j]) for j in range(NN)) for i in range(NN))
    d = mp.det(A)
    print(f's={mp.nstr(s,10)}: |det|={mp.nstr(abs(d),4)} ||S||={mp.nstr(nS,4)} ||B||={mp.nstr(nB,4)} ||Bp||={mp.nstr(nBp,4)} rho_est={mp.nstr(1/(nS*nBp),8)}', flush=True)

print()
print('=== log-det derivative |tr(S Bp)| = |detp/det| along verticals ===')
for s in [mp.mpf('0.25') + 1j*mp.mpf(t) for t in [0, 2, 4, 7, 10, 14, 20, 30]] + \
         [mp.mpf('0.1') + 1j*mp.mpf(t) for t in [2, 10, 30, 54]]:
    B, Bp = mats(s)
    A = mp.eye(NN) - B
    S = A**-1
    tr = sum((S*Bp)[k,k] for k in range(NN))
    d = mp.det(A)
    print(f's={mp.nstr(s,8)}: |det|={mp.nstr(abs(d),5)} |tr(SBp)|={mp.nstr(abs(tr),5)} |dlog|={mp.nstr(abs(tr),5)}', flush=True)
