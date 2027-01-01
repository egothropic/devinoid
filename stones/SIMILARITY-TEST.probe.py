# SIMILARITY-TEST — is B(s*) a near-similarity of B(s)?
#   B'(ij) = Σ_n W_in·G_in·R_inj , G_in=(z_i+n)^{4u}
# If B' ≈ D·B·D^-1 (diag D), then λ-spec invariant and the kiss
# deviation is pure eigenvector dressing -> derivable.
# Tests: (1) elementwise ratio log-rank-1 fit  x_i - x_j  (similarity form)
#        (2) fitted D vs theory D_i = exp(4u·<ln(z_i+n)>_{row-weighted})
#        (3) spectrum & eigenvector check B' vs DBD^-1
import numpy as np, mpmath as mp
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
Z = nodes[:, None] + ns_[None, :]          # z_i + n

def build_B(s):
    W = Z ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all), W

def top_eigs(B, k=5):
    w, v = np.linalg.eig(B)
    o = np.argsort(-np.abs(w))
    return w[o][:k], v[:, o][:, :k]

for tk in (16.5, 29.5, 53.5):
    for u in (0.05, 0.10):
        s1 = (0.25+u) + 1j*tk; s2 = (0.25-u) + 1j*tk
        B, W = build_B(s1); B2, W2 = build_B(s2)
        # (1) elementwise ratio on significant entries
        mask = (np.abs(B) > 1e-6) & (np.abs(B2) > 1e-6)
        Rm = np.full(B.shape, np.nan, dtype=complex)
        Rm[mask] = B2[mask] / B[mask]
        Lg = np.where(mask, np.log(np.abs(Rm, where=mask)), np.nan)
        Lg = np.log(np.abs(Rm[mask])).reshape(-1)
        Ph = np.angle(Rm[mask])
        # build matrices for fit
        ii, jj = np.where(mask)
        lr = np.log(np.abs(Rm[mask]))
        # similarity fit: lr_ij = x_i - x_j + e ; solve via alternating means
        x = np.zeros(nn)
        for _ in range(50):
            # x_i = mean_j(lr_ij + x_j); then center
            for i in range(nn):
                m = ii == i
                if m.any(): x[i] = np.mean(lr[m] + x[jj[m]])
            x -= x.mean()
            for j in range(nn):
                m = jj == j
                if m.any(): pass
        # simpler closed form: x_i = (rowmean_i - colmean_i)/2 + c
        rmean = np.zeros(nn); cmean = np.zeros(nn); cnt_r=np.zeros(nn); cnt_c=np.zeros(nn)
        np.add.at(rmean, ii, lr); np.add.at(cnt_r, ii, 1)
        np.add.at(cmean, jj, lr); np.add.at(cnt_c, jj, 1)
        rmean = np.divide(rmean, cnt_r, out=np.zeros(nn), where=cnt_r>0)
        cmean = np.divide(cmean, cnt_c, out=np.zeros(nn), where=cnt_c>0)
        xs = (rmean - cmean) / 2.0
        resid = lr - (xs[ii] - xs[jj])
        resid_rms = np.sqrt(np.mean(resid**2))
        # unconstrained rank-1: lr = a_i + b_j
        a = rmean.copy(); b = cmean - cmean.mean()
        resid2 = lr - (a[ii] + b[jj]); resid2 -= resid2.mean()
        resid2_rms = np.sqrt(np.mean(resid2**2))
        # (2) theory D: row-weighted mean of ln G = 4u*ln(z_i+n)
        lnG = 4*u*np.log(Z)                      # (i,n)
        wgt = np.abs(W[:, :, None] * R_all).sum(axis=2)   # |W_in*R_in·| summed over j -> (i,n)
        p = wgt / wgt.sum(axis=1, keepdims=True)
        lnD_theory = (p * lnG).sum(axis=1)       # per-row mean ln G
        corr = np.corrcoef(xs, lnD_theory)[0,1]
        # (3) spectrum: B' vs D B D^-1
        D = np.exp(xs)
        Bs = np.diag(D) @ B @ np.diag(1.0/D)
        eB,_ = top_eigs(B); eB2,_ = top_eigs(B2); eBs,_ = top_eigs(Bs)
        print(f'\n=== t={tk} u={u} ===')
        print(f' mask cells={mask.sum()}/{B.size}  phase std(arg R)={np.std(Ph):.4f} rad')
        print(f' similarity-fit resid rms={resid_rms:.4f}  (unconstr rank1 rms={resid2_rms:.4f})')
        print(f' corr(fitted lnD, theory 4u<ln(z+n)>) = {corr:.3f}')
        print(f' λtop B  : {np.round(eB[:3],4)}')
        print(f' λtop B2 : {np.round(eB2[:3],4)}')
        print(f' λtop DBD: {np.round(eBs[:3],4)}')
        print(f' |λ0| rel dev B2-vs-B = {abs(eB2[0])/abs(eB0 if (eB0:=eB[0]) else 1):.4f}x ; Bs-vs-B2 = {abs(eBs[0])/abs(eB2[0]):.4f}x')
        print(f' λ0 residual |B2-Bs| on λ0 = {abs(eB2[0]-eBs[0]):.4f}')
