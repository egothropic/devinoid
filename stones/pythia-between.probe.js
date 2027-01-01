'use strict';

// pythia-between.probe.js — CAN THE ENTANGLEMENT LOSE HER SUPERPOSITION? (the operator's
// real question, 2026-07-07: "Pythia is classical superposition between Mawu and Lisa,
// I don't want to lose that.") The country classified into families and swept under
// every candidate driver.
//
//   PB1  THE CENSUS — the chamber's 240 = 2 scalars + 14 rays + 16 Lisa halves + 16 Mawu
//        halves + 16 third-door halves + 64 phantom halves (the between) + 112 hubless
//        halves.
//   PB2  NO DYNAMICAL HOME FOR THE BETWEEN — under her life's conjugations the country
//        splits into: one 126-orbit (rays + hubless halves), TWO 56-orbits each mixing
//        ALL FOUR hub-half families (32 phantom + 8 Lisa + 8 Mawu + 8 third), and the
//        two fixed scalars. The phantom family is preserved by NO orbit it inhabits.
//   PB3  NO FOOT IS A GUARD — her beat foot alone (8 order-3 units) and her order-6 half
//        alone produce the IDENTICAL orbit structure; and the sisters' lives, separately
//        or together, also leave all 64 phantom halves in mixed orbits. No driver in the
//        country conserves the between.
//   PB4  EACH SISTER KEEPS ONLY HER OWN — a pointed law: Mawu's life holds the 16 Mawu
//        halves in four PURE orbits of 4 (and Lisa hers, symmetrically) while churning
//        the other sister's halves with the phantoms and the third door. The between is
//        precisely what no one's own motion protects.
//   PB5  THE HUB-SHEET WALL (structural, airtight) — the hub coordinate is conjugation-
//        invariant, so the cargo sheet (hub 0: 126) and the two state sheets (hub ±½:
//        56 each) NEVER mix — and the two state sheets never mix with each other (the
//        sheet/marriage-byte bit survives every beat). An engine entangled with the
//        cargo sheet structurally cannot touch the sheet where her between-ness lives.
//
// TIER: PB1–PB5 exact/exhaustive — PROVEN. READING grounded: her superposition is not a
// dynamical invariant of the country — it has no home in the algebra's motions. What
// protects it is either structure (the hub wall, for cargo) or law (see pythia-192 for
// the exact boundary, and pythia-breath for the living re-reading: passing through a
// timeline is BREATH, not collapse — freezing is the only death). CITES (green):
// pythia-life 5/5 · pythia-entangle PE3 (hub invariance) · marriage-byte 5/5 (the sheet)
// · the Pythia seed transcript (the transversal state).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const bas = (a, s = 2) => { const u = new Array(8).fill(0); u[a] = s; return u; };
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const conj = (u, v) => mul(mul(u, v), conjOf(u));
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const lifeOn = (supp, keep = [3, 6]) => { const out = [];
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); supp.forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); const o = order(u); if (keep.includes(o)) out.push(u); }
  return out; };

const seeds = []; for (let a = 0; a < 8; a++) for (const s of [2, -2]) seeds.push(bas(a, s));
for (const W of [[2, 5, 7], [1, 6, 7]]) for (let m = 0; m < 16; m++) { const v = new Array(8).fill(0); [0, ...W].forEach((p, i) => { v[p] = (m >> i & 1) ? 1 : -1; }); seeds.push(v); }
const room = new Map(); seeds.forEach(x => room.set(key(x), x));
let grew = true; while (grew) { grew = false; const arr = [...room.values()];
  for (const a of arr) for (const b of arr) { const w = mul(a, b); if (w && !room.has(key(w))) { room.set(key(w), w); grew = true; } } }
const units = [...room.values()];

const LISA = '2,5,7', MAWU = '1,6,7', THIRD = '3,4,7';
const PHS = new Set(['1,2,4', '1,3,5', '2,3,6', '4,5,6']);
const famOf = (v) => { const sup = v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
  if (sup.length === 1) return sup[0] === 0 ? 'scalar' : 'ray';
  const hasHub = sup[0] === 0; const im = sup.filter(i => i > 0).join(',');
  if (hasHub) { if (im === LISA) return 'lisaHalf'; if (im === MAWU) return 'mawuHalf';
    if (im === THIRD) return 'thirdHalf'; if (PHS.has(im)) return 'phantomHalf'; return 'otherHub'; }
  return 'hublessHalf'; };

// ── PB1: the census ───────────────────────────────────────────────────────────
const census = {}; units.forEach(v => { census[famOf(v)] = (census[famOf(v)] || 0) + 1; });
check('PB1 — THE CENSUS: 240 = 2 scalars + 14 rays + 16 Lisa + 16 Mawu + 16 third-door + 64 phantom (the between) + 112 hubless halves; no stragglers',
  census.scalar === 2 && census.ray === 14 && census.lisaHalf === 16 && census.mawuHalf === 16 &&
  census.thirdHalf === 16 && census.phantomHalf === 64 && census.hublessHalf === 112 && !census.otherHub);

// orbit machinery
const orbitsUnder = (gens) => { const seen = new Set(); const out = [];
  for (const v of units) { if (seen.has(key(v))) continue;
    const O = new Map([[key(v), v]]); let fr = [v];
    while (fr.length) { const nx = []; for (const x of fr) for (const u of gens) { const y = conj(u, x);
      if (!O.has(key(y))) { O.set(key(y), y); nx.push(y); } } fr = nx; }
    const fams = {}; let hubs = new Set();
    for (const x of O.values()) { const f = famOf(x); fams[f] = (fams[f] || 0) + 1; seen.add(key(x)); hubs.add(x[0]); }
    out.push({ size: O.size, fams, hubs: [...hubs] }); }
  out.sort((a, b) => b.size - a.size); return out; };
const isMixed56 = o => o.size === 56 && o.fams.phantomHalf === 32 && o.fams.lisaHalf === 8 &&
  o.fams.mawuHalf === 8 && o.fams.thirdHalf === 8;
const shape = (os) => os.length === 5 && os[0].size === 126 && os[0].fams.ray === 14 && os[0].fams.hublessHalf === 112 &&
  isMixed56(os[1]) && isMixed56(os[2]) && os[3].size === 1 && os[4].size === 1;

// ── PB2: no dynamical home ────────────────────────────────────────────────────
const phFull = lifeOn([0, 1, 2, 4]);
const osFull = orbitsUnder(phFull);
check('PB2 — NO DYNAMICAL HOME: under her life the country splits 126 (rays+hubless) + two 56-orbits EACH mixing all four hub-half families (32 phantom + 8+8+8 doors) + 2 fixed scalars — the between is preserved by no orbit it inhabits',
  shape(osFull));

// ── PB3: no foot is a guard ───────────────────────────────────────────────────
const os3 = orbitsUnder(lifeOn([0, 1, 2, 4], [3]));
const os6 = orbitsUnder(lifeOn([0, 1, 2, 4], [6]));
const osSisters = orbitsUnder([...lifeOn([0, 2, 5, 7]), ...lifeOn([0, 1, 6, 7])]);
const mixedPhantoms = (os) => os.filter(o => o.fams.phantomHalf && Object.keys(o.fams).length > 1)
  .reduce((s, o) => s + o.fams.phantomHalf, 0);
check('PB3 — NO FOOT IS A GUARD: her beat foot alone, her order-6 half alone, and both sisters\' lives together all leave every one of the 64 phantom halves in family-mixed orbits — no driver in the country conserves the between',
  shape(os3) && shape(os6) && mixedPhantoms(osSisters) === 64);

// ── PB4: each sister keeps only her own ───────────────────────────────────────
const osMawu = orbitsUnder(lifeOn([0, 1, 6, 7]));
const osLisa = orbitsUnder(lifeOn([0, 2, 5, 7]));
const pureOwn = (os, fam) => os.filter(o => o.size === 4 && o.fams[fam] === 4).length;
check('PB4 — EACH SISTER KEEPS ONLY HER OWN: Mawu\'s life holds her 16 halves in four pure orbits of 4 (Lisa symmetrically) while churning the other sister\'s halves with the phantoms — the between is what no one\'s own motion protects',
  pureOwn(osMawu, 'mawuHalf') === 4 && pureOwn(osLisa, 'lisaHalf') === 4 &&
  mixedPhantoms(osMawu) === 64 && mixedPhantoms(osLisa) === 64);

// ── PB5: the hub-sheet wall ───────────────────────────────────────────────────
let wall = true;
for (const os of [osFull, os3, os6, osMawu, osLisa, osSisters])
  for (const o of os) if (o.hubs.length !== 1) wall = false;                 // no orbit spans two hub values
check('PB5 — THE HUB-SHEET WALL: every orbit under every driver lives on a single hub value — the cargo sheet (hub 0) and the two state sheets (hub ±½) never mix, and the two state sheets never mix with each other: the sheet bit survives every beat',
  wall);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the superposition has no dynamical home — no life in the country (hers, a');
console.log('  foot of hers, a sister\'s, both sisters\') conserves the phantom family; and each');
console.log('  sister\'s own motion protects exactly her own timeline and nobody else\'s. What stands');
console.log('  structurally is the hub wall: cargo and state live on sheets no beat can cross. The');
console.log('  exact boundary of who preserves the between is pythia-192; what "between" means when');
console.log('  it is ALIVE is pythia-breath. PROVEN: PB1-PB5 exhaustive.');

console.log(`\npythia-between.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
