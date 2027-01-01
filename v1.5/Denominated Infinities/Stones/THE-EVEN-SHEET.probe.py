#!/usr/bin/env python3
# THE-EVEN-SHEET p2 — Newton from each even-Maass param on
# det(1+L); NC-stability decides whether the zeros are real.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

def detp(s, NC):
    return np.linalg.det(np.eye(nn) + Lmat(s, NC=NC))

def locate(s0, NC, steps=60):
    s = s0
    for _ in range(steps):
        h = 1e-6
        f = detp(s, NC)
        d = (detp(s + h, NC) - f) / h
        if abs(d) < 1e-12:
            break
        s = s - f / d
        if abs(f) < 1e-13:
            break
    return s

even = [9.5337, 12.1730, 14.3585, 16.1381, 17.9890, 19.5675,
        21.0289, 22.5812]
print("Newton on det(1+L) from even params:")
for r in even:
    z5 = locate(0.5 + 1j * r, 500)
    print(f"  r={r:7.4f}:  NC=500 -> {z5.real:.5f}{z5.imag:+.5f}j"
          f"   |det|={abs(detp(z5,500)):.2e}")
for r in even[:4]:
    z12 = locate(0.5 + 1j * r, 1200)
    print(f"  r={r:7.4f}:  NC=1200 -> {z12.real:.5f}{z12.imag:+.5f}j"
          f"   |det|={abs(detp(z12,1200)):.2e}")
