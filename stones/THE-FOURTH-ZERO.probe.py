#!/usr/bin/env python3
# THE-FOURTH-ZERO p4 — is the off-line zero real? Locate it by
# Newton on det(1-L_s) at several NC; stable position => real,
# migrating => truncation artifact.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

def det1(s, NC):
    return np.linalg.det(np.eye(nn) - Lmat(s, NC=NC))

def locate(s0, NC, steps=40):
    s = s0
    for _ in range(steps):
        h = 1e-6
        f = det1(s, NC)
        d = (det1(s + h, NC) - f) / h
        if abs(d) < 1e-12:
            break
        s = s - f / d
        if abs(f) < 1e-13:
            break
    return s, det1(s, NC)

s0 = 0.495 + 21.2j
for NC in (300, 500, 800, 1200):
    sz, fz = locate(s0, NC)
    print(f"NC={NC:5d}:  zero at s = {sz.real:.6f}{sz.imag:+.6f}j"
          f"   |det| = {abs(fz):.2e}")
