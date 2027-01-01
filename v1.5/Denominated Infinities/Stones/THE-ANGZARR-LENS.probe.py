# THE-ANGZARR-LENS.probe.py — first light of the seam-lens
# S_N(t) = sum_{n<=N} e^{i*n!*t};  coherence modulus is n!*t mod 2pi,
# i.e. deck-fraction s = t/(2pi): burns iff s rational (z root of unity).
# Precision horizon: frac(n!*s) needs ~n! digits of s -> N <= 18 for
# ~25-digit gammas.  Run: python3 THE-ANGZARR-LENS.probe.py
import mpmath as mp
mp.mp.dps = 100
from math import factorial

def lens(t, N=18):
    return abs(sum(mp.e ** (1j * factorial(n) * t) for n in range(1, N + 1)))

def phases(t, N=18):
    return [float(mp.frac(factorial(n) * t / (2 * mp.pi))) for n in range(1, N + 1)]

gammas = [mp.mpf(g) for g in (
    '14.134725141734693790457251983562470', '21.022039638771554992628479593896902',
    '25.010857580145688763213790992562821', '30.424876125859513210311897530584091',
    '32.935061587739189690662368964074903')]

print('=== seat heights t = gamma/2  (s = gamma/(4pi)) ===')
for i, g in enumerate(gammas):
    t = g / 2
    print(f'g{i+1}/2: |S18| = {lens(t):5.2f}   tail phases: ' +
          ' '.join(f'{x:.3f}' for x in phases(t)[13:]))

print('=== controls ===')
for name, t in [('t=pi   (s=1/2, burns)', mp.pi),
                ('t=2p/3 (s=1/3, burns)', 2 * mp.pi / 3),
                ('t=1    (s irrational)', mp.mpf(1)),
                ('t=2p*phi (quadratic)', 2 * mp.pi * (1 + mp.sqrt(5)) / 2)]:
    print(f'{name:26s}: |S18| = {lens(t):5.2f}')
