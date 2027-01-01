# L0-CHANNEL — does the top eigenchannel sit where G≈1?
# G_{in} = (z_i+n)^{4u}: deviation from 1 grows with z_i+n.
# If λ0's left/right eigenvectors concentrate on small (z+n),
# the rescaling can't move λ0 — insensitivity is derivable.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def Bmat(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all), W

tk, u = 38.5, 0.10
sp = (0.25+u)+1j*tk; sm = (0.25-u)+1j*tk
Bp, Wp = Bmat(sp); Bm, Wm = Bmat(sm)

# right eigenvector of B for λ0, left eigenvector (of B^T)
evals, evecs = np.linalg.eig(Bp)
k = int(np.argmax(np.abs(evals)))
l0 = evals[k]; v0 = evecs[:, k]
evT, evw = np.linalg.eig(Bp.T)
kT = int(np.argmax(np.abs(evT))); w0 = evw[:, kT]
w0 = w0 / (w0 @ v0)   # normalize w·v = 1

print(f'λ0 = {l0:.4f}')
# v0 lives on the Chebyshev-node space (size nn), w0 same. The G weight
# (z_i+n)^{4u} varies over i AND n — the eigenchannel's G-sensitivity:
# first-order: δλ0 = w0·δB·v0 with δB = (W∘(G−1))·R
G = (nodes[:, None] + ns_[None, :]) ** (4.0*u)
dB = np.einsum('in,inj->ij', Wp*(G-1), R_all)
dl0 = w0 @ dB @ v0
print(f'first-order δλ0 = {dl0:+.5f}   vs measured λ0(m)−λ0(p):')
em = np.linalg.eigvals(Bm); l0m = max(em, key=abs)
print(f'  measured = {l0m - l0:+.5f}   |λ0|={abs(l0):.2f}  rel dev={abs(l0m-l0)/abs(l0):.4f}')

# where does the eigenchannel weight? |v0·w0| profile over i
vw = v0 * w0
prof = np.abs(vw); prof /= prof.sum()
print('\neigenchannel weight |v0·w0| over node index i (z_i+1 = nodes+1):')
for i in range(0, nn, 5):
    print(f'  i={i:2d} z+1={nodes[i]+1:6.1f}: weight={prof[i]:.4f}')
print(f'  top-5 nodes carry {prof[:5].sum():.3f} of the weight')
# effective G on the channel
Geff = (G-1)
# expected ln-weight seen by channel ≈ Σ_i prof_i · <ln(z_i+n)>
lnG = np.log(nodes[:,None]+ns_[None,:])
ln_eff = sum(prof[i] * np.mean(lnG[i]) for i in range(nn))
print(f'  channel-mean ln(z+n) = {ln_eff:.3f}   => G−1 ≈ {4*u*ln_eff:.4f} '
      f'(exp(4u·ln)−1 = {np.exp(4*u*ln_eff)-1:.4f})')
print('done')
