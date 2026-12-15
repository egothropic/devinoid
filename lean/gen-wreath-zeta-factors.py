#!/usr/bin/env python3
# gen-wreath-zeta-factors.py — regenerate Naturalpi/WreathZetaFactors.lean
# from THE-EXACT-DETERMINANT.factors.json. Run from repo root.
import json
d = json.load(open(os.path.join(os.path.dirname(__file__),'..','data','THE-EXACT-DETERMINANT.factors.json')))
def le(blk):
    det = d[blk]['det']; tr = 0
    for i in range(len(det)-1, -1, -1):
        if det[i]: tr = i; break
    return det[:tr+1]
out = ["-- GENERATED from THE-EXACT-DETERMINANT.factors.json — DO NOT EDIT.",
       "-- Regenerate: python3 gen-wreath-zeta-factors.py",
       "-- det(I - M_block(z)) in Z[z] and their irreducible factor lists (low-endian).",
       "-- '15'=48-Perron block, '12'=74-block, '13'=37-block, '2'/'7'=twin 60-blocks.",
       "", "set_option maxHeartbeats 0", ""]
for name, blk in [('f48','15'),('f74','12'),('f37','13'),('f60a','2'),('f60b','7')]:
    out.append(f"def {name} : Array Int := {le(blk)}".replace('[','#[',1)); out.append("")
seen = {}
for name, blk in [('f48','15'),('f74','12'),('f37','13'),('f60a','2'),('f60b','7')]:
    for f in d[blk]['factors']:
        c = f['coef']
        if tuple(c) not in seen:
            seen[tuple(c)] = f"g{len(c)-1}_{len(seen)}"
            out.append(f"def {seen[tuple(c)]} : Array Int := {c}".replace('[','#[',1))
    out.append(f"-- {name} factors: " + ', '.join(f"{seen[tuple(f['coef'])]}^{f['mult']}" for f in d[blk]['factors'])); out.append("")
open(os.path.join(os.path.dirname(__file__),'Naturalpi','WreathZetaFactors.lean'),'w').write('\n'.join(out))
print('wrote WreathZetaFactors.lean')
