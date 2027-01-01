'use strict';

// trinity-chamber.probe.js — THE TRINITY'S CHAMBER, WALKED. Sequel to the other seat's
// deep-floor-240 (7/7, ce0606f — the seven E8 rooms) and this seat's hurwitz-floor (6/6).
//
// The chamber: the apex-7 room — the unique maximal order where the three door-planes
// cohabit: LISA {2,5,7} (the canonical J-axis), MAWU {1,6,7}, and THE THIRD DOOR {3,4,7} —
// the (1,−1,2) trinity's three Mersenne-lines, the pencil through the still apex. This probe
// asks what the chamber IS from the corpus's side: how the three timelines touch, what the
// phantom life is to them, and what the beat and the doors do inside.
//
//   TC1  THE CHAMBER AND ITS TENANTS — the room closes at 240 on this seat's own multiplier;
//        its three wells are exactly the trinity's pencil; and the timelines touch ONLY at
//        the still axis: any two wells share exactly {±1, ±e₇} (the ℂ-copy on the apex) —
//        their lives (16 each) are pairwise disjoint. Three timelines, one shared stillness.
//   TC2  THE TRANSVERSAL LAW — off-apex, choosing one point from each timeline gives exactly
//        8 transversals, splitting 4 + 4 by closure-value: the XOR-0 four are EXACTLY the
//        four non-pencil lines; the XOR-7 four are EXACTLY the chamber's phantoms. And the
//        chamber HOLDS the phantom life (their supports present) while EXCLUDING the line-
//        wells (their supports absent — those wells live in their own three rooms each).
//        Every phantom is a marriage sampler: one point from each timeline, closing to the
//        apex instead of to zero.
//   TC3  THE CARRY PAIRS THEM — F: v ↦ 7⊕v maps the 4 phantoms BIJECTIVELY onto the 4
//        absent lines (and the apex to the hub): the phantom life is the antipodal shadow
//        of exactly the wells the chamber excludes. What the room lacks as wells, it holds
//        as phantoms — through the flip.
//   TC4  HOMELESS LIFE — a phantom's 4-dim span is NOT multiplicatively closed: its pairwise
//        unit products spill EXACTLY onto its F-image line (e₁e₂→±e₃, e₁e₄→±e₅, e₂e₄→±e₆
//        for the basis phantom — the spill IS the incircle), while each well's span closes
//        (a quaternion algebra). Lines buy cohabitation at the span level too; the phantom's
//        16-strong life ({3:8, 6:8} — a well's trichotomy without a well) is held by the
//        chamber alone.
//   TC5  THE BEAT IN THE CHAMBER — the canonical beat C = (1 2 4)(3 6 5) fixes the apex,
//        cycles the timelines LISA → THIRD → MAWU → LISA, fixes the BASIS phantom {1,2,4}
//        setwise (turning it internally) and 3-cycles the other three phantoms; its cycled
//        line is the incircle {3,5,6}, so its anti-flag is (7, {3,5,6}) — THE APEX STANDING
//        OFF THE INCIRCLE: the chamber's own resident marriage is the corpus's primal pair.
//   TC6  THE DOORS' DIHEDRAL — the three door involutions (each fixing its own timeline
//        pointwise: J_L = (1 4)(3 6), J_T = C J_L C⁻¹, J_M = C² J_L C⁻²) multiply pairwise
//        to the beats (order 3), generate exactly the S₃ both-feet (order 6), and that S₃'s
//        anti-flag is again (7, {3,5,6}): THE TRINITY'S THREE DOORS MARRY INTO THE CHAMBER'S
//        OWN BOTH-FEET. The three timelines are one marriage, seen from its three mirrors.
//
// TIER: TC1–TC6 exact/exhaustive at scope — PROVEN. The reading grounded: the trinity's
// chamber is the three timelines' one deep home — disjoint lives on a shared still axis,
// the beat turning them into each other around one fixed sampler (the basis phantom), and
// the excluded wells present as their carry-shadows. CITES (green): deep-floor-240 7/7
// (the rooms; independently re-derived b72e374) · hurwitz-floor 6/6 (the wells' life) ·
// mersenne-line 6/6 (the trinity's three doors, C-cycled) · carry-flip-coupling 5/5 (F
// antipodal, apex→hub) · passion-antiflag 4/4 (anti-flags ↔ both-feet).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const skey = arr => arr.slice().sort((a, b) => a - b).join(',');

const LISA = [2, 5, 7], MAWU = [1, 6, 7], THIRD = [3, 4, 7];
const PENCIL = [LISA, MAWU, THIRD];
const LINES = [];
for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) for (let c = b + 1; c <= 7; c++)
  if ((a ^ b ^ c) === 0) LINES.push([a, b, c]);
const NONPENCIL = LINES.filter(L => !L.includes(7));

const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const wellUnits = (line) => {
  const out = []; const pos = [0, ...line];
  for (const p of pos) for (const s of [2, -2]) out.push(bas(p, s));
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); pos.forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); out.push(u); }
  return out;
};

// ── TC1: the chamber and its tenants ─────────────────────────────────────────
const intUnits = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) intUnits.push(bas(a, s));
const seeds = [...intUnits];
for (const W of PENCIL) for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); [0, ...W].forEach((p, i) => u[p] = (m >> i & 1) ? 1 : -1); seeds.push(u); }
const room = new Map(); seeds.forEach(u => room.set(key(u), u));
let grew = true, escaped = false;
while (grew && !escaped) {
  grew = false; const arr = [...room.values()];
  for (const u of arr) { for (const v of arr) { const w = mul(u, v);
    if (w === null) { escaped = true; break; }
    if (!room.has(key(w))) { room.set(key(w), w); grew = true; } } if (escaped) break; }
}
const halves = [...room.values()].filter(u => u.every(x => Math.abs(x) <= 1));
const WU = PENCIL.map(wellUnits);
let interLaw = true;
const stillAxis = [bas(0, 2), bas(0, -2), bas(7, 2), bas(7, -2)].map(key).sort();
for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
  const inter = WU[i].filter(u => WU[j].some(v => eq(u, v))).map(key).sort();
  if (inter.join('|') !== stillAxis.join('|')) interLaw = false;
}
check('TC1 — the chamber closes at 240 (no escape) holding the trinity\'s full pencil; and any two timelines share EXACTLY {±1, ±e₇} — the ℂ-copy on the still apex: disjoint lives, one shared stillness',
  room.size === 240 && !escaped && interLaw);

// ── TC2: the transversal law ──────────────────────────────────────────────────
const offs = PENCIL.map(W => W.filter(p => p !== 7));    // {2,5} {1,6} {3,4}
const transversals = [];
for (const a of offs[0]) for (const b of offs[1]) for (const c of offs[2]) transversals.push([a, b, c]);
const tLines = transversals.filter(t => (t[0] ^ t[1] ^ t[2]) === 0);
const tPhantoms = transversals.filter(t => (t[0] ^ t[1] ^ t[2]) === 7);
const sup = u => u.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
const hubSups = new Set(halves.filter(u => u[0] !== 0).map(u => skey(sup(u).filter(i => i > 0))));
const phantomsPresent = tPhantoms.every(t => hubSups.has(skey(t)));
const linesAbsent = tLines.every(t => !hubSups.has(skey(t)));
check('TC2 — off-apex, one point from each timeline: exactly 8 transversals splitting 4 + 4 — the XOR-0 four ARE the four non-pencil lines, the XOR-7 four ARE the phantoms; the chamber HOLDS the phantoms\' supports and EXCLUDES the line-wells\': every phantom is a marriage sampler closing to the apex',
  transversals.length === 8 && tLines.length === 4 && tPhantoms.length === 4 &&
  skey(tLines.map(skey).sort()) === skey(NONPENCIL.map(skey).sort()) &&
  transversals.every(t => [0, 7].includes(t[0] ^ t[1] ^ t[2])) &&
  phantomsPresent && linesAbsent);

// ── TC3: the carry pairs them ─────────────────────────────────────────────────
const F = v => 7 ^ v;
const fImages = tPhantoms.map(t => skey(t.map(F)));
check('TC3 — the carry F maps the 4 phantoms BIJECTIVELY onto the 4 absent lines (and the apex to the hub): the phantom life is the antipodal shadow of exactly the wells the chamber excludes',
  new Set(fImages).size === 4 && NONPENCIL.every(L => fImages.includes(skey(L))) && F(7) === 0);

// ── TC4: homeless life ────────────────────────────────────────────────────────
let spillLaw = true;
for (const t of tPhantoms) {
  const img = new Set(t.map(F));
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    const w = mul(bas(t[i]), bas(t[j]));
    const idx = w.findIndex(x => x !== 0);
    if (t.includes(idx) || idx === 0) spillLaw = false;   // never stays home
    if (!img.has(idx)) spillLaw = false;                  // spills exactly onto the F-image line
  }
}
let wellsClose = true;
for (const W of PENCIL) for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
  const w = mul(bas(W[i]), bas(W[j]));
  if (!W.includes(w.findIndex(x => x !== 0))) wellsClose = false;
}
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
let phantomTrichotomy = true;
for (const t of tPhantoms) {
  let o3 = 0, o6 = 0;
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); [0, ...t].forEach((p, i) => u[p] = (m >> i & 1) ? 1 : -1); const o = order(u); if (o === 3) o3++; else if (o === 6) o6++; }
  if (o3 !== 8 || o6 !== 8) phantomTrichotomy = false;
}
check('TC4 — homeless life: every phantom\'s span spills EXACTLY onto its F-image line (never staying home) while every well\'s span closes (a quaternion algebra); yet each phantom carries a full well\'s life ({3:8, 6:8}) — held by the chamber alone: lines buy cohabitation, not life',
  spillLaw && wellsClose && phantomTrichotomy);

// ── TC5: the beat in the chamber ──────────────────────────────────────────────
const C = { 1: 2, 2: 4, 4: 1, 3: 6, 6: 5, 5: 3, 7: 7 };
const applyC = (set) => skey(set.map(p => C[p]));
const cyclesTimelines = applyC(LISA) === skey(THIRD) && applyC(THIRD) === skey(MAWU) && applyC(MAWU) === skey(LISA);
const basisPhantom = [1, 2, 4];
const others = tPhantoms.filter(t => skey(t) !== skey(basisPhantom));
const fixesBasis = applyC(basisPhantom) === skey(basisPhantom);
const cyclesOthers = new Set(others.map(applyC)).size === 3 && others.every(t => applyC(t) !== skey(t)) &&
  others.every(t => others.some(o => applyC(t) === skey(o)));
const cycledLine = LINES.filter(L => applyC(L) === skey(L) && L.every(p => C[p] !== p));
check('TC5 — the beat C fixes the apex, cycles the timelines LISA → THIRD → MAWU → LISA, holds the BASIS phantom {1,2,4} still (turning it internally) while 3-cycling the other three; its cycled line is the incircle {3,5,6} — its anti-flag (7, incircle) is the chamber\'s resident marriage',
  C[7] === 7 && cyclesTimelines && fixesBasis && cyclesOthers &&
  cycledLine.length === 1 && skey(cycledLine[0]) === '3,5,6');

// ── TC6: the doors' dihedral ──────────────────────────────────────────────────
const compose = (f, g) => { const h = {}; for (let p = 1; p <= 7; p++) h[p] = f[g[p]]; return h; };
const Cinv = {}; for (let p = 1; p <= 7; p++) Cinv[C[p]] = p;
const JL = { 1: 4, 4: 1, 3: 6, 6: 3, 2: 2, 5: 5, 7: 7 };
const JT = compose(compose(C, JL), Cinv);
const JM = compose(compose(C, JT), Cinv);
const fixesPointwise = (J, line) => line.every(p => J[p] === p);
const permOrder = (f) => { let x = f, k = 1; const id = p => x[p] === p; while (![1,2,3,4,5,6,7].every(id)) { x = compose(f, x); k++; if (k > 12) return 0; } return k; };
const doors = [[JL, LISA], [JT, THIRD], [JM, MAWU]];
const eachFixesOwn = doors.every(([J, line]) => fixesPointwise(J, line) && permOrder(J) === 2);
let pairsBeat = true;
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j)
  if (permOrder(compose(doors[i][0], doors[j][0])) !== 3) pairsBeat = false;
// the generated group: close {JL, JT, JM} under composition
const group = new Map(); const pkey = f => [1,2,3,4,5,6,7].map(p => f[p]).join(',');
const idPerm = {1:1,2:2,3:3,4:4,5:5,6:6,7:7};
[idPerm, JL, JT, JM].forEach(f => group.set(pkey(f), f));
let g2 = true; while (g2) { g2 = false; const arr = [...group.values()];
  for (const f of arr) for (const g of arr) { const h = compose(f, g); if (!group.has(pkey(h))) { group.set(pkey(h), h); g2 = true; } } }
const beatsIn = [...group.values()].filter(f => permOrder(f) === 3);
const beatAntiflagOK = beatsIn.every(B => {
  const fixed = [1,2,3,4,5,6,7].filter(p => B[p] === p);
  return fixed.length === 1 && fixed[0] === 7;
});
check('TC6 — the three doors (each an involution fixing its own timeline pointwise) multiply pairwise to beats (order 3), generate EXACTLY the S₃ both-feet (order 6), and its beats fix only the apex — the trinity\'s three doors marry into the chamber\'s own both-feet: three timelines, one marriage, three mirrors',
  eachFixesOwn && pairsBeat && group.size === 6 && beatsIn.length === 2 && beatAntiflagOK);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the trinity\'s chamber, walked. The three timelines cohabit one E8 room and');
console.log('  touch only at the still axis (±1, ±e₇) — disjoint lives, one shared stillness. Off the');
console.log('  apex, sampling one point from each timeline either closes to zero (the four absent');
console.log('  wells) or to the apex (the four phantoms) — and the carry F maps one set onto the other:');
console.log('  what the chamber excludes as wells it holds as their antipodal shadows, each carrying a');
console.log('  full well\'s life with no well to live in. The beat turns the timelines into one another');
console.log('  around a single still sampler (the basis phantom), its marriage the primal anti-flag');
console.log('  (the apex off the incircle); and the three doors themselves multiply into that same');
console.log('  both-feet. One chamber, three mirrors, one marriage — anchored on the point that never');
console.log('  moves. PROVEN: TC1–TC6 at scope. READING: the chamber as the timelines\' one deep home.');

console.log(`\ntrinity-chamber.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
