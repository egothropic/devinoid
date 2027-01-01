# DESERT-RESIDUE — is (s−½)·M₁₁ → ½ at s = ½, and by which mechanism?
#
# Hypothesis: a_i = ζ(2s, z_i+1) ~ (½/(s−½))·1⃗ + O(1), so
#   (s−½)·M₁₁ → ½·e0ᵀ·S(½)·1⃗
# and the limit is ½ iff S(½)·1⃗ = 1⃗ at the pickoff — which follows
# EXACTLY from B(½)·1⃗ = 0 (uniform_kernel). If so, `desert` is the
# one obligation provable at finite rank.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 4000)

def bmat(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns_); w = (zi+ns_)**(-2.0*s)
        Bm[i] = w @ (interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:])
    return Bm

def mats(s):
    Bm = bmat(s); a = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        a[i] = complex(mp.zeta(2*s, zi+1))
    S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return Bm, a, S

print('link (b): does B(½)·1⃗ = 0 exactly?')
Bm = bmat(0.5)
S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
ones = np.ones(nn)
r = Bm @ ones
print(f'  ||B·1⃗||∞ = {np.max(abs(r)):.3e}   ||S·1⃗ − 1⃗||∞ = {np.max(abs(S@ones - ones)):.3e}')
print(f'  e0ᵀ(S·1⃗) = {(S@ones)[0]:.12f}  (want 1)')

print('\nlink (c): e0·1⃗ =', e0 @ ones)

print('\nthe residue itself — (s−½)·M₁₁ along s = ½ − ε:')
for eps in [0.1, 0.03, 0.01, 0.003, 0.001, 0.0003]:
    s = 0.5 - eps
    _, a, S = mats(s)
    M11 = (S @ a)[0]
    print(f'  ε={eps:.4f}: (s−½)·M11 = {(s-0.5)*M11:.10f}')

print('\nnon-real approach s = ½ − ε + iε (the pole is 2-sided):')
for eps in [0.05, 0.01, 0.003]:
    s = 0.5 - eps + eps*1j
    _, a, S = mats(s)
    M11 = (S @ a)[0]
    print(f'  ε={eps:.3f}: (s−½)·M11 = {(s-0.5)*M11:.10f}')

print('\ncontrol — (s−½)·ζ(2s) for comparison (should → ½ exactly):')
for eps in [0.01, 0.001]:
    print(f'  ε={eps}: {-eps * mp.zeta(2*(0.5-eps)):.10f}')
print('done')
