#!/usr/bin/env python3
# A4-WORLDS — does the subgroup lattice reproduce the corpus's
# v1.3 structure exactly? (FOURTEENTH-TWELVE / TWELVE-ORBITS / ZERO-BLOCK)
# Check: (a) each A4's action on the 7 points: 1+6 (point-stab) or 3+4 (line-stab)
#        (b) same for S4
#        (c) G/A4 coset signature: 1 self + 12 uniform + 1 hot
import numpy as np
import itertools as it
from collections import Counter

def tup(A): return tuple(A.flatten().tolist())
def mat(t): return np.array(t, dtype=int).reshape(3, 3) % 2

elems = []
for bits in it.product([0, 1], repeat=9):
    A = np.array(bits, dtype=int).reshape(3, 3)
    if round(np.linalg.det(A.astype(float))) % 2 != 0:
        elems.append(A)
E = [tup(A) for A in elems]
I = tup(np.eye(3, dtype=int))
def mul(a, b): return tup(mat(a) @ mat(b) % 2)
def inv(a): return tup(np.linalg.inv(mat(a).astype(float)).round().astype(int) % 2)
def order(a):
    x, n = a, 1
    while x != I: x = mul(x, a); n += 1
    return n
def close(gens):
    g = {I}; fr = [I]
    while fr:
        x = fr.pop()
        for h in gens:
            z = mul(x, h)
            if z not in g: g.add(z); fr.append(z)
    return frozenset(g)

subs = set()
for e in E: subs.add(close([e]))
for a, b in it.combinations(E, 2): subs.add(close([a, b]))

def sig(H): return tuple(sorted(Counter(order(h) for h in H).items()))
a4s = [H for H in subs if len(H) == 12 and dict(sig(H)).get(3, 0) == 8]
s4s = [H for H in subs if len(H) == 24 and dict(sig(H)).get(4, 0) == 6]
print(f"A4s: {len(a4s)}   S4s: {len(s4s)}")

# --- action on the 7 nonzero vectors (Fano points) ---
pts = [tuple(v) for v in it.product([0,1], repeat=3) if any(v)]
def act(A, v):
    w = (mat(A) @ np.array(v)) % 2
    return tuple(w.tolist())

def orbits_on_points(H):
    unseen = set(pts); obs = []
    while unseen:
        p = unseen.pop()
        orb = {act(h, p) for h in H}
        obs.append(sorted(orb))
        unseen -= orb
    return sorted(len(o) for o in obs), obs

print("\n--- A4 orbit structure on the 7 Fano points ---")
for i, H in enumerate(sorted(a4s, key=lambda h: sorted(h))):
    sizes, obs = orbits_on_points(H)
    kind = {tuple([1, 6]): "point-stabilizer (Orbit-A)",
            tuple([3, 4]): "line-stabilizer  (Orbit-B)"}.get(tuple(sizes), f"??? {sizes}")
    # identify the fixed structure
    fixed = [o for o in obs if len(o) == 1]
    three = [o for o in obs if len(o) == 3]
    tag = ""
    if fixed: tag = f"fixes point {fixed[0][0]}"
    elif three:
        t = three[0]
        tag = f"fixes line {t} (sum={tuple((np.array(t[0])+np.array(t[1])+np.array(t[2]))%2)})"
    print(f"  A4 #{i}: orbits {sizes}  {kind}  {tag}")

print("\n--- S4 orbit structure on the 7 Fano points ---")
for i, H in enumerate(sorted(s4s, key=lambda h: sorted(h))):
    sizes, obs = orbits_on_points(H)
    fixed = [o for o in obs if len(o) == 1]
    three = [o for o in obs if len(o) == 3]
    tag = f"fixes point {fixed[0][0]}" if fixed else (f"fixes line {three[0]}" if three else "")
    print(f"  S4 #{i}: orbits {sizes}  {tag}")

# --- coset decomposition G/A4 for one A4 of each orbit ---
def coset_sig():
    # signatures predicted by ZERO-BLOCK: self {1:1,2:3,3:8},
    # uniform {2:1,3:4,4:3,7:4}, hot {2:6,4:6}
    for label, H in (("Orbit-A exemplar", a4s[0]),
                     ("Orbit-B exemplar", [H for H in a4s if orbits_on_points(H)[0] == [3,4]][0])):
        cosets = {}
        for g in E:
            C = frozenset(mul(g, h) for h in H)
            cosets.setdefault(C, g)
        sigs = Counter(tuple(sorted(Counter(order(c) for c in C).items())) for C in cosets)
        print(f"\n--- G/A4 coset signatures ({label}, {len(cosets)} cosets) ---")
        for sg, n in sigs.most_common():
            el = dict(sg)
            role = ("SELF-COSET (the subgroup, cold)" if el == {1:1, 2:3, 3:8} else
                    "uniform" if el == {2:1, 3:4, 4:3, 7:4} else
                    "HOT (pure sqrt-2, no sqrt-3)" if el == {2:6, 4:6} else "???")
            print(f"  {n:2d} coset(s): {el}  {role}")
coset_sig()
