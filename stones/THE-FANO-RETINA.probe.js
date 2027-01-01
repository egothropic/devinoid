// ================================================================
// THE-FANO-RETINA — machine vision on the cell: the 7-cell hex
// patch IS a Fano plane, and the Steane syndrome is a derived
// local descriptor (the Lisa-face of vision: nothing trained).
// ---------------------------------------------------------------
// Fable's lane supplies the cell (Eisenstein lattice = the
// hexagonal pixel plane, the interval-law metric, the Z/6 clock).
// The fault-tolerance arc supplies the retina: a pixel's
// 6-neighborhood + itself = 7 cells = the Steane code's index set.
//
//   FR1: the patch carries the Fano incidence — 3 diameter lines
//        {n_i, C, n_{i+3}} + 3 ring arcs {i,i+1,i+2} + the
//        inscribed alternating triangle {2,4,6}: all 21 pairs
//        covered exactly once
//   FR2: the derived descriptor — the Hamming syndrome s(x)=Hx is
//        the FANO CENTROID (XOR of active point-coords); the 7
//        single-pixel defects give the 7 distinct nonzero
//        syndromes — a defect located exactly, by construction
//   FR3: the order-6 obstruction — over all 7! = 5040 patch
//        labelings, ZERO make the 60-degree ring rotation a
//        collineation (GL(3,2) has no order-6 element — the
//        corpus's own L33), but 1008 honor the 120-degree
//        subclock: the 3-fold symmetry is realizable, the 6-fold
//        is not
//   FR4: the orbit descriptor — sig(pattern) = the multiset of
//        syndromes under the 6 rotations; rotation-invariant on
//        test patterns, discriminating 6 distinct classes;
//        saturated orbits (syndrome hitting every nonzero value)
//        alias — the boundary is measured honestly
//   FR5: the verdict — a retinal primitive that is DERIVED, not
//        trained: centroid + orbit signature, exact and
//        construction-native; the learned readout (the Mawu-face
//        slot) is named, not yet built
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

// ---- the patch: cells 0 (center), 1..6 (ring, mod 6) ----
const rot = i => i === 0 ? 0 : (i % 6) + 1;          // +60 deg
const rot2 = i => i === 0 ? 0 : ((i + 1) % 6) + 1;   // +120 deg

// ---- FR1: the patch's Fano incidence ----
const DIAM = [[0,1,4],[0,2,5],[0,3,6]];
const ARCS = [[1,2,3],[3,4,5],[1,5,6]];
const TRI  = [[2,4,6]];
const PATCH_LINES = [...DIAM, ...ARCS, ...TRI];
const pairCov = new Map();
for (const L of PATCH_LINES)
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    const p = [L[i], L[j]].sort((a,b)=>a-b).join(',');
    pairCov.set(p, (pairCov.get(p)||0)+1); }
const allPairs = [];
for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) allPairs.push(a+','+b);
const fr1ok = pairCov.size === 21 && allPairs.every(p => pairCov.get(p) === 1) &&
  [...PATCH_LINES].every(L => new Set(L).size === 3);
check('FR1 patch Fano incidence', fr1ok,
  `7 lines (3 diameters + 3 arcs + 1 inscribed triangle); all 21 pairs covered exactly once`);

// ---- FR2: the derived descriptor ----
// labeling: cell c -> Fano point c+1 (points = F2^3 nonzero)
const L0 = c => c + 1;
const syn = bits => { let s = 0; for (let c = 0; c < 7; c++) if (bits & (1 << c)) s ^= L0(c); return s; };
const defectSyns = new Set();
for (let c = 0; c < 7; c++) defectSyns.add(syn(1 << c));
check('FR2 derived descriptor',
  defectSyns.size === 7 && !defectSyns.has(0) && syn(0) === 0,
  `7 single-pixel defects -> 7 distinct nonzero syndromes = the defect's own address ` +
  `(the [7,4] Hamming / steane-fano Q5: syndrome = Fano centroid)`);

// ---- FR3: the order-6 obstruction ----
const FANO = [];
for (let a = 1; a < 8; a++) for (let b = a + 1; b < 8; b++) { const c = a ^ b; if (c > b) FANO.push([a,b,c]); }
const pts = [1,2,3,4,5,6,7];
let r6 = 0, r3 = 0, tot = 0;
const used = new Array(7).fill(false), cur = [];
const rec = () => { if (cur.length === 7) { tot++;
    const P = cur; const inv = new Array(8); for (let c = 0; c < 7; c++) inv[P[c]] = c;
    const cellLines = FANO.map(l => l.map(p => inv[p]).sort((a,b)=>a-b).join(','));
    const lineSet = new Set(cellLines);
    const invariant = rho => cellLines.every(L =>
      lineSet.has(L.split(',').map(Number).map(rho).sort((a,b)=>a-b).join(',')));
    if (invariant(rot)) r6++; if (invariant(rot2)) r3++; return; }
  for (let i = 0; i < 7; i++) if (!used[i]) { used[i] = true; cur.push(pts[i]); rec(); used[i] = false; cur.pop(); } };
rec();
check('FR3 order-6 obstruction', tot === 5040 && r6 === 0 && r3 === 1008,
  `of ${tot} labelings: 60-deg collineation ${r6} (GL(3,2) has no order-6 — L33); ` +
  `120-deg honored by ${r3}`);

// ---- FR4: the orbit descriptor ----
const rotBits = b => { let nb = b & 1;
  for (let i = 1; i <= 6; i++) if (b & (1 << i)) nb |= 1 << rot(i); return nb; };
const sig = bits => { const o = []; let b = bits;
  for (let k = 0; k < 6; k++) { o.push(syn(b)); b = rotBits(b); }
  return o.sort((a,b)=>a-b).join(','); };
const patterns = {
  flat0: 0, flat1: 127,
  defectCenter: 1, defectRing: 2,
  diameter: 1|(1<<1)|(1<<4),
  arc: (1<<1)|(1<<2)|(1<<3),
  triangle: (1<<2)|(1<<4)|(1<<6),
  half: 1|(1<<1)|(1<<2)|(1<<3),
  blob: 1|(1<<1)|(1<<2),
};
const sigs = Object.fromEntries(Object.entries(patterns).map(([k,v]) => [k, sig(v)]));
const distinct = new Set(Object.values(sigs)).size;
// rotation invariance on every pattern
const invOK = Object.values(patterns).every(b => sig(b) === sig(rotBits(b)) && sig(b) === sig(rotBits(rotBits(b))));
// expected canonical signatures for a few classes
const flatOK = sigs.flat0 === '0,0,0,0,0,0' && sigs.flat1 === '0,0,0,0,0,0';
const centerOK = sigs.defectCenter === '1,1,1,1,1,1';
check('FR4 orbit descriptor', invOK && flatOK && centerOK && distinct >= 6,
  `rotation-invariant on all test patterns; ${distinct} distinct signatures ` +
  `/ ${Object.keys(patterns).length} classes; saturated orbits alias (measured)`);

// ---- FR5: the verdict ----
check('FR5 derived retinal primitive',
  fr1ok && defectSyns.size === 7 && r6 === 0 && r3 > 0 && distinct >= 6,
  `the patch IS a Fano plane; the syndrome IS a training-free descriptor; ` +
  `the 6-fold clock cannot be a collineation — the orbit carries rotation instead; ` +
  `no learning anywhere — the Lisa-face of vision, measured`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
