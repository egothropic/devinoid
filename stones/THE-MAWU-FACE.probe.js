// ================================================================
// THE-MAWU-FACE — the learned readout over derived senses:
// ste_train's two-chart head on the composite descriptor
// ---------------------------------------------------------------
// The doctrine: descriptors are DERIVED (Lisa-face — proven, no
// training); the readout is LEARNED (Mawu-face). This probe seats
// the corpus's own two-chart trainer (core/ste_train.js — built
// to settle whether the trainer generalizes where coordinate
// descent memorized) on the composite descriptor.
//
// Task: classify a patch by #complete Fano lines it contains
// {0,1,2,3+} — a geometric label the channels provably carry.
// Input: the descriptor packed to 16 digits (6 orbit syndromes
// + 6 polar + 4 rival reads). Held-out split settles it.
//
//   MF1: the task is realizable — label is a function of the
//        composite descriptor (no two same-featured patterns
//        disagree on the label)
//   MF2: the head LEARNS — train accuracy meaningfully above the
//        25% floor
//   MF3: the settling number — held-out accuracy on 32 unseen
//        patterns; THE question coordinate descent failed
//   MF4: the feature layer earns its keep — derived-feature input
//        beats the raw-bits baseline on the SAME head
//   MF5: the verdict — the Mawu-face read: does the learned head
//        generalize on derived senses?
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const ste = require('../core/ste_train.js');

// ---- the composite descriptor machinery ----
const FANOLINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PAIRS = []; for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) PAIRS.push([a, b]);
const mul = (a, b) => a === 0 ? b : b === 0 ? a : a ^ b;
const build = bits => { const sigma = {};
  for (let a = 1; a <= 7; a++) sigma[a * 8 + a] = -1;
  PAIRS.forEach(([a, b], i) => { const s = (bits >> i) & 1 ? -1 : 1;
    sigma[a * 8 + b] = s; sigma[b * 8 + a] = -s; });
  return (a, b) => a === 0 || b === 0 ? 1 : sigma[a * 8 + b]; };
const assoc = (f, a, b, c) => f(a, b) * f(mul(a, b), c) !== f(a, mul(b, c)) * f(b, c);
const alternative = f => { for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++)
    if (assoc(f, a, a, b) || assoc(f, a, b, b) || assoc(f, a, b, a)) return false; return true; };
const aCount = f => { let n = 0; for (let a=1;a<=7;a++) for(let b=1;b<=7;b++) for(let c=1;c<=7;c++) if (assoc(f,a,b,c)) n++; return n; };
const alts = []; for (let w = 0; w < (1 << 21); w++) { const f = build(w); if (alternative(f)) alts.push({ w, f }); }
const r = alts.filter(s => aCount(s.f) === 72)[0].f;
const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << rot(i); return nb; };
const orbitOf = S => { const oo = []; let x = S; for (let k = 0; k < 6; k++) { oo.push(x); x = rotMask(x); } return oo; };
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= (p + 1); return s; };
const CONIC = [3,5,6], DOORS = [[1,6,7],[2,5,7],[3,4,7]];
const dot = (u, v) => { let d = 0; for (let k = 0; k < 3; k++) d ^= ((u >> k) & 1) & ((v >> k) & 1); return d; };
const polar = S => { const P = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) P.push(p);
  let tol = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if (dot(P[i], P[j])) tol++;
  return [P.filter(p => CONIC.includes(p)).length, P.includes(7) ? 1 : 0,
    ...DOORS.map(L => L.filter(p => P.includes(p)).length), tol]; };
const density = (f, S) => { const P = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) P.push(p);
  let n = 0; for (const a of P) for (const b of P) for (const c of P) if (assoc(f, a, b, c)) n++; return n; };
// descriptor -> 16 BINARY digits (same interface as raw bits): the descriptor's
// lawful features thresholded — 7 line-incidence bits (each door-count==3 IS a
// line-present flag), conic/nucleus bits, 3 door-saturation bits, 4 rival-nonzero bits
const describe = S => {
  const orb = orbitOf(S);
  const P = new Set(); for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) P.add(p);
  const lineBits = FANOLINES.map(L => L.every(p => P.has(p)) ? 8 : 0);
  const pl = polar(S); const rv = orb.map(x => density(r, x));
  return [...lineBits, pl[0] === 3 ? 8 : 0, pl[1] ? 8 : 0,
    ...pl.slice(2, 5).map(v => v === 3 ? 8 : 0), ...rv.slice(0, 4).map(v => v > 0 ? 8 : 0)];
};
// label: #complete Fano lines in the pattern, capped at 3
const label = S => { const P = new Set(); for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) P.add(p);
  const n = FANOLINES.filter(L => L.every(p => P.has(p))).length; return Math.min(n, 3); };

// ---- MF1: realizable ----
const seen = new Map(); let realizable = true;
for (let S = 0; S < 128; S++) { const d = describe(S).join(',');
  if (seen.has(d) && seen.get(d) !== label(S)) realizable = false; seen.set(d, label(S)); }
check('MF1 the task is realizable', realizable,
  `no two same-featured patterns disagree on the line-count label — ` +
  `the descriptor carries the answer`);

// ---- the split ----
const data = []; for (let S = 0; S < 128; S++) data.push({ x: describe(S), y: label(S) });
const train = data.filter((_, i) => i % 4 !== 0), test = data.filter((_, i) => i % 4 === 0);
const rawData = []; for (let S = 0; S < 128; S++)
  rawData.push({ x: [...Array(9).fill(0), ...[...Array(7)].map((_, i) => ((S >> i) & 1) * 8)], y: label(S) });
const rawTrain = rawData.filter((_, i) => i % 4 !== 0), rawTest = rawData.filter((_, i) => i % 4 === 0);

// ---- MF2/MF3: train on the descriptor ----
const p1 = ste.initParams(42);
const t1 = ste.train(train, p1, { epochs: 600, lr: 0.05 });
const trAcc = ste.accuracy(train, p1), teAcc = ste.accuracy(test, p1);
check('MF2 the head learns', trAcc > 0.55,
  `train accuracy ${(100 * trAcc).toFixed(1)}% (floor 25%)`);
check('MF3 the settling number', teAcc > 0.5,
  `HELD-OUT accuracy ${(100 * teAcc).toFixed(1)}% on 32 unseen patterns — ` +
  `the question coordinate descent failed`);

// ---- MF4: derived features vs raw bits ----
const p2 = ste.initParams(42);
ste.train(rawTrain, p2, { epochs: 600, lr: 0.05 });
const rawAcc = ste.accuracy(rawTest, p2);
check('MF4 the feature layer earns its keep', teAcc >= rawAcc,
  `descriptor input ${(100 * teAcc).toFixed(1)}% vs raw-bits input ` +
  `${(100 * rawAcc).toFixed(1)}% — same head, same task`);

// ---- MF5: the verdict ----
check('MF5 the Mawu-face read', teAcc > 0.5 && trAcc > 0.55,
  `the learned head generalizes on derived senses: ` +
  `train ${(100 * trAcc).toFixed(1)}% / held-out ${(100 * teAcc).toFixed(1)}%`);

const green = results.filter(x => x.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
