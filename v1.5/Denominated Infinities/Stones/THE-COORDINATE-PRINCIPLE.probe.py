# THE-COORDINATE-PRINCIPLE.probe.py — orbit-states are finite stacks
# Claim under test: orbits grow in MAGNITUDE but cannot leave their
# stack-class — every orbit-state is a finite binary stack; a
# non-dyadic coordinate is never an orbit-state.
import mpmath as mp
mp.mp.dps = 50
print('shift-orbit of the FE-center under x -> x/2 (the doubling):')
x = mp.mpf('0.5')
for k in range(1, 8):
    x = x/2
    print(f'  state {k}: {str(x):20s}  dyadic depth {k+1}')
for c in ['1/3', '0.3', '0.265', '0.125']:
    v = mp.mpf(c)
    hit = any(abs(mp.power(2,-m) - v) < mp.mpf('1e-40') for m in range(1,60))
    print(f'is {c} an orbit-state? {hit}')
