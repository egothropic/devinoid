#!/usr/bin/env python3
# A5-ABSENCE — is the register's exclusion of A_5 / 2I structural?
# Trace: enumerate GL(3,2)'s subgroup lattice; classify types.
import numpy as np
from itertools import combinations

def tup(A): return tuple(A.flatten().tolist())
def mat(t): return np.array(t, dtype=int).reshape(3, 3) % 2

# --- GL(3,2): all invertible 3x3 F2 matrices ---
elems = []
import itertools as it
for bits in it.product([0,1], repeat=9):
    A = np.array(bits, dtype=int).reshape(3, 3)
    if round(np.linalg.det(A.astype(float))) % 2 != 0:
        elems.append(A)
E = [tup(A) for A in elems]
S = set(E)
print(f"|GL(3,2)| = {len(E)}")

I = tup(np.eye(3, dtype=int))
def mul(a, b): return tup(mat(a) @ mat(b) % 2)
def inv(a): return tup(np.linalg.inv(mat(a).astype(float)).round().astype(int) % 2)
def order(a):
    x, n = a, 1
    while x != I: x = mul(x, a); n += 1
    return n

# element order distribution
from collections import Counter
od = Counter(order(e) for e in E)
print("element orders:", dict(sorted(od.items())))

def close(gens):
    # <gens> = orbit of I under right-multiplication by gens
    g = {I}; fr = [I]
    while fr:
        x = fr.pop()
        for h in gens:
            z = mul(x, h)
            if z not in g: g.add(z); fr.append(z)
    return frozenset(g)

# --- enumerate subgroups: cyclic + pairwise + triple generation ---
subs = set()
for e in E: subs.add(close([e]))
for a, b in combinations(E, 2): subs.add(close([a, b]))
print(f"|subgroups| = {len(subs)}")

def sig(H):
    return tuple(sorted(Counter(order(h) for h in H).items()))

def solvable(H):
    G = set(H)
    while len(G) > 1:
        G = {mul(mul(mul(a, b), inv(a)), inv(b)) for a in G for b in G}
        G.add(I)
        if len(G) == len(H) and len(G) > 1 and G == set(H):
            return False  # perfect: derived = whole
        if G == set(H):
            return False
        H = G
    return True

def comm(a, b): return mul(mul(mul(a, b), inv(a)), inv(b))

def is_solvable(H):
    G = set(H)
    seen = [len(G)]
    while len(G) > 1:
        G = {comm(a, b) for a in G for b in G} | {I}
        if len(G) == seen[-1]: return False
        seen.append(len(G))
    return True

by_order = {}
for H in subs: by_order.setdefault(len(H), []).append(H)
print("\nsubgroup counts by order:")
for n in sorted(by_order): print(f"  |H|={n:3d}: {len(by_order[n]):3d} subgroups")

# classify polyhedral types by order + signature
print("\ntype census (signature = element-order histogram):")
for n in (12, 24, 21, 8, 6, 4, 60, 120):
    if n not in by_order:
        print(f"  order {n}: NONE")
        continue
    sigs = Counter(sig(H) for H in by_order[n])
    for sg, c in sigs.most_common():
        el = dict(sg)
        name = {12: "A4 if 8 elt of order 3", 24: "S4 if elts of order 4", 21: "7:3 Frobenius"}.get(n, "")
        print(f"  order {n}: {c} subgroup(s), orders {el}  {name}")

print("\nLagrange check: |A5|=60 | 168?", 168 % 60 == 0, "| |2I|=120 | 168?", 168 % 120 == 0)
print("A5 subgroups:", len(by_order.get(60, [])), "| 2I subgroups:", len(by_order.get(120, [])))

# solvability of every proper subgroup
all_solv = all(is_solvable(H) for H in subs if len(H) < 168)
print("\nevery proper subgroup solvable:", all_solv)
ns = [H for H in subs if not is_solvable(H)]
print("non-solvable subgroups:", [len(H) for H in ns], "(168 = the register itself)")

# A4 / S4 census detail
a4 = [H for H in subs if len(H) == 12 and dict(sig(H)).get(3, 0) == 8]
s4 = [H for H in subs if len(H) == 24 and dict(sig(H)).get(4, 0) == 6]
print(f"\nA4 subgroups: {len(a4)}   S4 subgroups: {len(s4)}")
# conjugacy classes: count classes by conjugation orbit
def conjugacy_classes(subs_list):
    unseen = list(subs_list); classes = []
    while unseen:
        H = unseen[0]
        orb = {frozenset(mul(mul(g, h), inv(g)) for h in H) for g in E}
        classes.append(len(orb))
        unseen = [K for K in unseen if K not in orb]
    return classes
print("A4 conjugacy classes (orbit sizes):", conjugacy_classes(a4))
print("S4 conjugacy classes (orbit sizes):", conjugacy_classes(s4))
