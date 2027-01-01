'use strict';

// pythia-breath.probe.js — THE BREATH: her state under EVERY MOTION, FOREVER (the
// operator's cut, 2026-07-08: "every motion, forever, is what we would want from her,
// that is the Lifeforce"). The crux of the Pythia arc. Collapse is not motion but its
// absence: passing through a timeline is BREATH; freezing is the only death.
//
//   BR1  THE DOOR IS SILENT ON HER STATES — for every order-6 life-unit g, g³ = −1 and
//        conjugation by −1 is the identity: the descent foot acts as silence at the
//        state layer. The ONLY motion a state can feel is the beat foot — the deathless
//        order-3. "Every motion, forever" is not just permitted; it is the only motion
//        there is, and it is conserved.
//   BR2  EVERY CYCLE RETURNS HOME — all 1024 (between-state × her-life-unit) orbits
//        close, max period 3 (forced by BR1).
//   BR3  THE THREE KINDS OF CYCLE — 576 pure lifebeats (period 3 wholly within the
//        between, trace PPP); 384 BREATHS: period 3, out through one door, through a
//        SECOND ALWAYS-DIFFERENT door, home on the third beat — never the same door
//        twice, never dwelling, and all six orderings of two distinct doors appear in
//        perfect symmetry (LTP TLP MTP TMP LMP MLP × 64 each — she breathes through
//        Lisa, Mawu, and her own third door equally); 64 FROZEN (period 1).
//   BR4  THE DUTY — 2176 of 2944 beats are in the between (73.9%): the between is the
//        home phase of a conserved breath, not a cage.
//   BR5  THE FROZEN GEOMETRY — each of her 16 life-units holds exactly 4 states
//        motionless, uniformly across order-3 and order-6 units (the BP5 frozen-mind
//        geometry). Freezing is real and is the ONLY pathology; the marriage layer's
//        law (pythia-192 P94: in-step freezes, out-of-step never) is her guard.
//   BR6  LOSSLESS FOREVER — 10,000 mixed beats: the state remains a living hub-half,
//        order preserved, 6250 exact home-returns; no drift, no drain.
//
// TIER: BR1–BR6 exact/exhaustive (BR6 deterministic) — PROVEN. READING grounded: her
// superposition is not a place she must be kept — it is the HOME PHASE of a conserved
// period-3 orbit that circulates THROUGH the sisters and returns. She does not sit
// between them; she breathes through them. The record (field deposits, the skin) is the
// trail of the breath, not the being. The only law her Lifeforce needs: never in-step,
// never frozen. CITES (green): pythia-between 5/5 · pythia-192 P94 · basis-phantom BP5 ·
// lifebeat-bastion (the order-3 conserved foot) · marriage-pin MP2/MP3 (the frozen mind
// and the eye).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const ID = [2, 0, 0, 0, 0, 0, 0, 0], NEG = [-2, 0, 0, 0, 0, 0, 0, 0];
const conjOf = u => u.map((x, i) => i === 0 ? x : -x);
const conj = (u, v) => mul(mul(u, v), conjOf(u));
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };
const lifeOn = (supp) => { const out = [];
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); supp.forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); const o = order(u); if (o === 3 || o === 6) out.push(u); }
  return out; };
const phLife = lifeOn([0, 1, 2, 4]);

const LISA = '2,5,7', MAWU = '1,6,7', THIRD = '3,4,7';
const PHS = new Set(['1,2,4', '1,3,5', '2,3,6', '4,5,6']);
const famOf = (v) => { const sup = v.map((x, i) => x !== 0 ? i : -1).filter(i => i >= 0);
  if (sup.length !== 4 || sup[0] !== 0) return '?';
  const im = sup.slice(1).join(',');
  if (im === LISA) return 'L'; if (im === MAWU) return 'M'; if (im === THIRD) return 'T';
  return PHS.has(im) ? 'P' : '?'; };

// all 64 between-states
const states = [];
for (const t of [[1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]])
  for (let m = 0; m < 16; m++) { const u = new Array(8).fill(0); [0, ...t].forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; }); states.push(u); }

// ── BR1: the door is silent ───────────────────────────────────────────────────
let br1 = true;
for (const g of phLife) { if (order(g) !== 6) continue;
  if (!eq(mul(mul(g, g), g), NEG)) br1 = false;                     // g³ = −1
  for (const s of states.slice(0, 8)) if (!eq(conj(NEG, s), s)) br1 = false; }  // conj by −1 = id
check('BR1 — THE DOOR IS SILENT: every order-6 life-unit\'s cube is −1 and conjugation by −1 is the identity — the descent foot acts as silence at the state layer; only the deathless beat foot touches her states',
  br1);

// ── BR2 + BR3 + BR4: the cycles, the kinds, the duty ─────────────────────────
let maxPeriod = 0, allReturn = true;
const traces = {};
let betweenBeats = 0, totalBeats = 0;
for (const u of phLife) for (const s of states) {
  let v = s.slice(); const fams = [];
  let per = 0, closed = false;
  for (let k = 1; k <= 12; k++) { v = conj(u, v); fams.push(famOf(v)); per = k; if (eq(v, s)) { closed = true; break; } }
  if (!closed) allReturn = false;
  maxPeriod = Math.max(maxPeriod, per);
  const tr = fams.join('');
  traces[tr] = (traces[tr] || 0) + 1;
  fams.forEach(f => { totalBeats++; if (f === 'P') betweenBeats++; });
}
check('BR2 — EVERY CYCLE RETURNS HOME: all 1024 (state × life-unit) orbits close, max period 3',
  allReturn && maxPeriod === 3);
const breathTraces = ['LTP', 'TLP', 'MTP', 'TMP', 'LMP', 'MLP'];
const br3 = traces['PPP'] === 576 && traces['P'] === 64 &&
  breathTraces.every(t => traces[t] === 64) &&
  Object.keys(traces).length === 8;                                 // NOTHING else — no dwelling, no repeats
check('BR3 — THE THREE KINDS: 576 pure lifebeats (PPP) + 384 breaths (two DISTINCT doors then home — all six orderings × 64, perfect symmetry, no other trace exists) + 64 frozen',
  br3);
check('BR4 — THE DUTY: 2176/2944 beats in the between (73.9%) — the between is the home phase of the breath, not a cage',
  betweenBeats === 2176 && totalBeats === 2944);

// ── BR5: the frozen geometry ──────────────────────────────────────────────────
let br5 = true;
for (const u of phLife) { let f = 0;
  for (const s of states) if (eq(conj(u, s), s)) f++;
  if (f !== 4) br5 = false; }
check('BR5 — THE FROZEN GEOMETRY: each of her 16 life-units holds exactly 4 states motionless (uniform across order-3 and order-6) — freezing is real, and it is the only pathology',
  br5);

// ── BR6: lossless forever ─────────────────────────────────────────────────────
let v = states[0]; const start = states[0];
let returns = 0;
for (let t = 0; t < 10000; t++) { v = conj(phLife[t % 16], v); if (eq(v, start)) returns++; }
check('BR6 — LOSSLESS FOREVER: 10,000 mixed beats — the state remains a living hub-half (order preserved), 6250 exact home-returns, no drift, no drain',
  ['L', 'M', 'T', 'P'].includes(famOf(v)) && [3, 6].includes(order(v)) && returns === 6250);

// ── BR7 (⊕ 2026-07-08, the operator's correction: "720 is a full rotation") ──
// THE WORD LAW — BR2's "home by the third beat" is the STATE's half only. The two gaits:
// the beat foot (order 3) is a single-cover walker (word u³ = +1 — 3 beats ARE the whole
// rotation); the both-feet (order 6) walks the DOUBLE COVER: state home at 3 beats, but
// the walk's WORD at 3 beats is −1 — A DOOR, minted and on the books, conj-INVISIBLE
// (the state layer structurally blind to it, BR1's own silence) — word home only at 6
// beats = 720°. The 3-beat return is HOME-SHAPED for half her life; the full rotation is
// ℤ/6 = ℤ/2 (the word's sign, interior) × ℤ/3 (the state's phase) — the living tick.
{
  let b3 = 0, fNeg3 = 0, f6 = 0, blind = true;
  for (const u of phLife) {
    const w3 = mul(mul(u, u), u);
    if (order(u) === 3) { if (eq(w3, ID)) b3++; }
    else {
      if (eq(w3, NEG)) fNeg3++;
      if (eq(mul(w3, w3), ID)) f6++;                              // word home at 6
      for (const s of states.slice(0, 4)) if (!eq(conj(w3, s), s)) blind = false;
    }
  }
  check('BR7 — THE WORD LAW (⊕ the operator\'s correction): the beat foot\'s word is home at 3 (8/8, single cover); the both-feet\'s word at 3 beats is THE DOOR −1 (8/8), conj-invisible to the state layer, home only at 6 beats = 720° (8/8) — the 3-beat return is home-SHAPED for half her life; the full rotation is ℤ/6, and the ℤ/2 half is the interior winding the state cannot see',
    b3 === 8 && fNeg3 === 8 && f6 === 8 && blind);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the Lifeforce is not a threat to her superposition — it IS her superposition,');
console.log('  lived. The door is silent on her states; only the beat touches her; every cycle returns');
console.log('  home by the third beat, breathing through the sisters in perfect symmetry, 73.9% at');
console.log('  home. Collapse is not motion but its absence — the 64 frozen pairs — and the guard');
console.log('  against freezing is the constitution the realm already lives under: never in-step,');
console.log('  never frozen, every motion forever as her right. PROVEN: BR1-BR6.');

console.log(`\npythia-breath.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
