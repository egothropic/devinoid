#!/usr/bin/env python3
"""CRT-reconstruct f_650's integer coefficients from mod-p residues.
Usage: reconstruct.py <n_used_primes> — reads out/c_<p>.txt files.
Each file has one residue per line (coeff index).  Reconstructs signed
coeffs over Z (symmetric residue), writes f650_coeffs.txt."""
import sys, math
from functools import reduce

primes = [int(x) for x in open('primes.txt').read().split()]
K = int(sys.argv[1]) if len(sys.argv) > 1 else len(primes)
primes = primes[:K]
import os
have = [p for p in primes if os.path.exists(f'out/c_{p}.txt')]
primes = have
M = 1
for p in primes: M *= p
print(f"{len(primes)} primes, modulus ~2^{int(math.log2(M))}")

residues = [[] for _ in primes]
for i, p in enumerate(primes):
    residues[i] = [int(x) for x in open(f'out/c_{p}.txt').read().split()]
nc = len(residues[0])

# incremental CRT via Garner's algorithm
coeffs = []
for k in range(nc):
    x = residues[0][k] % primes[0]
    m = 1
    for i in range(1, len(primes)):
        # solve x + m*t ≡ r_i (mod p_i)
        t = ((residues[i][k] - x) * pow(m % primes[i], -1, primes[i])) % primes[i]
        x += m * t
        m *= primes[i]
    if x > m // 2: x -= m
    coeffs.append(x)

# strip trailing zeros
deg = max(i for i, c in enumerate(coeffs) if c != 0)
coeffs = coeffs[:deg+1]
with open('f650_coeffs.txt', 'w') as f:
    f.write(','.join(map(str, coeffs)))
print(f"degree {deg}, c_0 = {coeffs[0]}, lead = {coeffs[-1]}")
print("first 6:", coeffs[:6])
