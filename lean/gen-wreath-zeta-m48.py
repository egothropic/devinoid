#!/usr/bin/env python3
"""Regenerate Naturalpi/WreathZetaM48.lean —
the Perron 48-block's internal edges packed as i*384 + j*8 + delta.
Kosaraju mirrors THE-EULER-FACTORS.probe.js exactly (same adjacency
order, same traversal order). Multi-edges are kept as separate entries —
m48Matrix subtracts z^delta per edge, so parallels sum."""
import json, sys

E = json.load(open(os.path.join(os.path.dirname(__file__),'..','data','THE-EQUILIBRIUM.attractor.json')))
n, edges = E['n'], E['edges']
adj = [[] for _ in range(n)]; radj = [[] for _ in range(n)]
for a, b, w in edges:
    adj[a].append(b); radj[b].append(a)
seen1 = bytearray(n); order = []
for s in range(n):
    if seen1[s]: continue
    st = [[s, 0]]; seen1[s] = 1
    while st:
        top = st[-1]; u = top[0]
        if top[1] < len(adj[u]):
            v = adj[u][top[1]]; top[1] += 1
            if not seen1[v]: seen1[v] = 1; st.append([v, 0])
        else: order.append(u); st.pop()
comp = [-1]*n; ncomp = 0
for u in reversed(order):
    if comp[u] < 0:
        comp[u] = ncomp; st = [u]
        while st:
            x = st.pop()
            for v in radj[x]:
                if comp[v] < 0: comp[v] = ncomp; st.append(v)
        ncomp += 1
sizes = {}
for c in comp: sizes[c] = sizes.get(c, 0) + 1
pc = [c for c, s in sizes.items() if s == 48]
assert len(pc) == 1, f"expected one 48-SCC, got {pc}"
c48 = pc[0]
idx = [i for i in range(n) if comp[i] == c48]
pos = {v: k for k, v in enumerate(idx)}
packed = sorted(pos[a]*384 + pos[b]*8 + w for a, b, w in edges
                if comp[a] == c48 and comp[b] == c48)
assert all(e % 8 >= 2 for e in packed)
out = f"""-- GENERATED from THE-EQUILIBRIUM.attractor.json — DO NOT EDIT.
-- Regenerate: gen-wreath-zeta-m48.py.  The Perron 48-block's internal
-- edges, packed as i*384 + j*8 + delta (i,j < 48, delta in {{2..6}}).
-- SCC component {c48} of the 940-type attractor condensation.

set_option maxHeartbeats 0

def m48edges : Array Nat := #[{','.join(map(str, packed))}]
"""
open(os.path.join(os.path.dirname(__file__),'Naturalpi','WreathZetaM48.lean'), 'w').write(out)
print(f"component {c48}: 48 nodes, {len(packed)} edges -> WreathZetaM48.lean")
