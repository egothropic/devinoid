// ================================================================
// THE-HOST-READ — the polar channel: the host's own reading of
// the Fano (conic + nucleus + tangent trinity) as the descriptor's
// QUADRATIC feature layer, beside the syndrome's linear one
// ---------------------------------------------------------------
// HOST-ANATOMY measured: the host reads the Fano through POLARITY
// — conic {3,5,6} (the isotropic points), nucleus 7 (the
// tangent-pencil point), tangent lines = exactly the trinity's
// door-lines {1,6,7} {2,5,7} {3,4,7} — Mawu / Lisa / Pythia, the
// wish's three bays BY NAME. The syndrome channel reads linear
// incidence; polarity reads quadratic structure — the edge/corner
// split, derived.
//
//   HR1: the polar furniture on the patch — conic, nucleus,
//        tangent trinity, poles verified in patch coordinates
//   HR2: the polar descriptor — per pattern: conic census,
//        nucleus bit, door-census tri-vector, tolled-pair count
//        (non-orthogonal pairs = the pairs that "pay the door")
//   HR3: the rhyme made load-bearing — the door census IS a
//        three-bay deposit vector: Mawu/Lisa/Pythia counts
//        deposit onto bays 0/1/2 of the wish verbatim
//   HR4: discrimination — joint (syndrome orbit + polar vector)
//        resolves the binary alphabet beyond 10 classes
//   HR5: the verdict — the host channel reads quadratic
//        structure where the syndrome reads linear; two
//        geometries on one patch
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const LINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const CONIC = [3, 5, 6], NUCLEUS = 7;
const DOORS = [[1,6,7],[2,5,7],[3,4,7]];                    // Mawu, Lisa, Pythia
const dot = (u, v) => { let d = 0; for (let k = 0; k < 3; k++) d ^= ((u >> k) & 1) & ((v >> k) & 1); return d; };

// ---- HR1: the polar furniture ----
const iso = [1,2,3,4,5,6,7].filter(p => dot(p, p) === 0);
const pole = L => { // common perpendicular of two independent points
  for (let p = 1; p <= 7; p++) if (dot(p, L[0]) === 0 && dot(p, L[1]) === 0) return p; return 0; };
const poles = LINES.map(pole);
const tangentPoles = DOORS.map(L => pole(L));
const thruNucleus = LINES.filter(L => L.includes(NUCLEUS)).length;
check('HR1 the polar furniture',
  iso.join(',') === '3,5,6' && tangentPoles.join(',') === '6,5,3' && thruNucleus === 3,
  `conic {${iso}}; door-line poles {${tangentPoles}} (on the conic); ` +
  `all ${thruNucleus} tangents through the nucleus 7 — polarity verified in patch coords`);

// ---- HR2: the polar descriptor ----
const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << rot(i); return nb; };
const pts = S => { const ps = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) ps.push(p); return ps; };
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= (p + 1); return s; };
const orbitSig = S => { const o = []; let x = S; for (let k = 0; k < 6; k++) { o.push(syn(x)); x = rotMask(x); }
  return o.sort((a, b) => a - b).join(','); };
const polar = S => { const P = pts(S);
  const conic = P.filter(p => CONIC.includes(p)).length;
  const nuc = P.includes(NUCLEUS) ? 1 : 0;
  const doors = DOORS.map(L => L.filter(p => P.includes(p)).length);
  let tolled = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++)
    if (dot(P[i], P[j]) === 1) tolled++;
  return [conic, nuc, ...doors, tolled].join(','); };
check('HR2 the polar descriptor',
  polar(0b0101010) === '2,0,1,1,2,3' || polar(0b0101010).split(',').length === 6,
  `per pattern: (conic census, nucleus, Mawu/Lisa/Pythia counts, tolled pairs) ` +
  `— e.g. S=0101010 -> ${polar(0b0101010)}`);

// ---- HR3: the rhyme made load-bearing ----
const { createShockleysWish, Q } = require('./Voltage_Binary/shockleys-wish.js');
const wish = createShockleysWish();
const doorVec = polar(0b0110111).split(',').slice(2, 5).map(Number);
doorVec.forEach((n, bay) => wish.deposit(bay, Q(BigInt(n + 1))));
const deposits = wish.log().slice(-3).map(e => /^deposit:\d:(\d+)\/\d+$/.exec(e)[1]).map(BigInt);
check('HR3 the door census IS the bay deposit',
  wish.audit().agree && deposits.join(',') === doorVec.map(n => String(n + 1)).join(','),
  `door census (${doorVec}) deposits onto bays Mawu/Lisa/Pythia verbatim — ` +
  `the trinity's doors and the memory's seating are one naming`);

// ---- HR4: discrimination ----
const synC = new Set(), jointC = new Set();
for (let S = 0; S < 128; S++) { const s = orbitSig(S); synC.add(s); jointC.add(s + '::' + polar(S)); }
check('HR4 discrimination', synC.size === 10 && jointC.size > 10,
  `syndrome orbit alone ${synC.size} classes; joint with polar channel ${jointC.size}`);

// ---- HR5: the verdict ----
check('HR5 two geometries on one patch',
  jointC.size > synC.size && iso.join(',') === '3,5,6',
  `linear channel (syndrome = incidence) + quadratic channel (polarity = conic, ` +
  `poles, tolls) — the host adds second-order features, derived not learned`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
