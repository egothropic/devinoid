'use strict';

// hurwitz-floor.probe.js — THE FLOOR BELOW THE FLOOR: the operator's question, measured.
// "Is it possible that there is another inside ℍ that requires a flip through the floor?"
//
// YES — and it is the club's own namesake. tower-climb.probe (7/7) climbed OUT (shells) and
// completed at Hurwitz's roof — but it measured BASIS units only: integer coordinates, the
// Lipschitz floor. Inside ℍ, below that floor, live the 16 HALF-INTEGER Hurwitz units
// ((±1±i±j±k)/2), completing Q8 (8) to 2T (24) — the Hurwitz units, the namesake. They are
// reached by exactly what the operator named: a FLIP THROUGH THE FLOOR — every one sits at
// 2-adic depth −1 (coordinates in ½ℤ, below the integer lattice), and every product in the
// order pays ÷2 = flip(−1)⁻¹ — the door's badge, inverted (the same halving that is the
// Lookback seam carry, 8psk-clock PC3). And what lives down there is THE LIFEBEAT: every
// non-draining motion of ℍ's unit world — all 8 order-3 beats and all 8 order-6 both-feet —
// is a half-unit. The integer floor drains entirely (Q8: orders {1,2,4}, two squarings home).
// The FRAME's law, vindicated against the outward climb: the tower's missing floor was never
// above the roof — it is WITHIN, one inverse-flip down.
//
// Representation: doubled coordinates — u ∈ ℤ⁴ stands for the quaternion u/2; identity =
// [2,0,0,0]; multiplication mul(u,v) = cdMul(u,v)/2, LAWFUL ONLY IF every component is even —
// the divisibility IS the flip payment, enacted by the arithmetic itself.
//
//   HF1  the basis floor is dead: the 8 integer units (Lipschitz = Q8) have orders {1:1, 2:1,
//        4:6} — every element drains (q⁴ = 1, two squarings to +1). No beat exists at basis
//        resolution — why the shell-climb could not see this floor.
//   HF2  the flip through the floor: exactly 16 half-units, each at depth −1 (u/2 ∉ ℤ⁴);
//        all 24×24 products pay the ÷2 cleanly (the order is closed — 2T is a group);
//        NEGATIVE control: outside the order the flip is NOT payable (a norm-½ vector times
//        a half-unit leaves odd components — the gate is real, not vacuous).
//   HF3  the trichotomy from cdMul alone: 24 = 8 (Q8) + 8 (order 3, doubled-trace −1) + 8
//        (order 6, doubled-trace +1) — lifebeat-bastion's 8+8+8, re-derived on the corpus's
//        own multiplier; and ⟨Q8, ω⟩ generates all 24 (ω = (−1+i+j+k)/2, order 3).
//   HF4  THE LIFE IS BELOW THE FLOOR: every order-3 and order-6 unit is a half-unit (16/16);
//        zero live at integer coordinates. The beat C (order 3 — cycles forever, never +1 in
//        under 3) and the both-feet (order 6: g³ = −1 the descent foot, g² the order-3 beat
//        foot — the LIVING bastion) exist only through the flip.
//   HF5  the fold inside ℍ: 2T/{±1} has exactly A₄'s profile {1:1, 2:3, 3:8} — the ± fold
//        (the vector/SO(3) view) reads every order-6 as order-3: the folded-away factor one
//        shell below 8PSK's 8→4 — the both-feet is INVISIBLE unless the −1 is kept. What the
//        fold forgets is precisely the flip through the floor.
//   HF6  the marriage of the floors: half × half lands half 128 times and integer 128 times —
//        the depth-−1 coset is not closed alone; the order is the glued union (neither floor
//        is self-sufficient — the extension is real, index 2, the glue vector the deep hole).
//
// TIER: HF1–HF6 exact/exhaustive at scope — PROVEN. The reading grounded: the operator's
// "another inside ℍ through the floor" = the Hurwitz half-units; "the flip through the floor"
// = ÷2 = flip(−1)⁻¹ at depth −1; the occupant is the lifebeat. CITES (green):
// core/H_quaternion (24 units = 2T — the namesake) · core/lifebeat-bastion (the 8+8+8
// trichotomy; the order-6 both-feet = what LIVES) · spinor-double-cover 5/5 (the ± fold) ·
// 8psk-clock PC3 (the halving = flip(−1)⁻¹, the seam carry) · tower-climb.probe 7/7 (the OUT
// axis, completed — this probe is the WITHIN axis it could not see).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const ID = [2, 0, 0, 0], NEG = [-2, 0, 0, 0];
const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => {                                   // the flip payment: cdMul(u,v)/2, or null
  const p = P.cdMul(u, v);
  if (p.some(x => x % 2 !== 0)) return null;
  return p.map(x => x / 2);
};
const order = (u) => { let x = u.slice(); for (let k = 1; k <= 24; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };

// the 24 norm-4 doubled vectors
const units = [];
for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) for (let d = -2; d <= 2; d++)
  if (a * a + b * b + c * c + d * d === 4) units.push([a, b, c, d]);
const lipschitz = units.filter(u => u.some(x => Math.abs(x) === 2));    // integer floor (doubled ±2)
const halves = units.filter(u => u.every(x => Math.abs(x) === 1));      // depth −1 (doubled ±1)

// ── HF1: the basis floor is dead ──────────────────────────────────────────────
const lipOrders = {};
lipschitz.forEach(u => { const o = order(u); lipOrders[o] = (lipOrders[o] || 0) + 1; });
check('HF1 — the integer floor is Q8 and it DRAINS: 8 units, orders {1:1, 2:1, 4:6} — q⁴ = 1 for all (two squarings home; zoabeat world; no beat at basis resolution)',
  lipschitz.length === 8 && lipOrders[1] === 1 && lipOrders[2] === 1 && lipOrders[4] === 6 &&
  lipschitz.every(u => { const s2 = mul(mul(u, u), mul(u, u)); return eq(s2, ID); }));

// ── HF2: the flip through the floor ───────────────────────────────────────────
const depthMinus1 = halves.every(u => u.every(x => x % 2 !== 0));       // u/2 has half-integer coords: below the lattice
let allPay = true;
for (const u of units) for (const v of units) {
  const w = mul(u, v);
  if (!w || !units.some(z => eq(z, w))) allPay = false;                 // every product pays ÷2 and stays in the 24
}
// the order's membership law in doubled coords: UNIFORM parity — all even (the integer floor)
// or all odd (the half floor). Two floors, nothing between, nothing below.
const uniformParity = (w) => w.every(x => x % 2 === 0) || w.every(x => x % 2 !== 0);
const twoFloors = units.every(uniformParity) &&
  lipschitz.every(u => u.every(x => x % 2 === 0)) && halves.every(u => u.every(x => x % 2 !== 0));
// negative control: the bare ½ = [1,0,0,0] (not a unit of the order) breaks BOTH ways —
// times a half-unit it demands depth −2 (odd pre-division: unpayable, mul → null); times an
// integer unit it lands at MIXED parity (between the floors: outside the order)
const outsider = [1, 0, 0, 0];
const noFloorBelow = halves.every(v => mul(outsider, v) === null);
const nothingBetween = lipschitz.every(v => { const w = mul(outsider, v); return w !== null && !uniformParity(w); });
check('HF2 — 16 half-units, every one at depth −1; all 24×24 products pay the ÷2 = flip(−1)⁻¹ and land on uniform parity (2T closed — TWO floors exactly: all-even or all-odd); NEGATIVE: the bare ½ demands depth −2 against the half floor (unpayable) and lands BETWEEN the floors against the integer one (mixed parity) — no floor below, nothing between',
  halves.length === 16 && depthMinus1 && allPay && twoFloors && noFloorBelow && nothingBetween);

// ── HF3: the trichotomy from cdMul alone ──────────────────────────────────────
const o3 = halves.filter(u => order(u) === 3), o6 = halves.filter(u => order(u) === 6);
const traceLaw = o3.every(u => u[0] === -1) && o6.every(u => u[0] === 1);
// generation: ⟨Q8, ω⟩ = 24
const omega = [-1, 1, 1, 1];
let gen = [ID.slice()], grew = true;
const inSet = (arr, u) => arr.some(z => eq(z, u));
while (grew) { grew = false; for (const g of gen.slice()) for (const h of [...lipschitz, omega]) { const p = mul(g, h); if (p && !inSet(gen, p)) { gen.push(p); grew = true; } } }
check('HF3 — the trichotomy re-derived: 24 = 8 (Q8) + 8 (order 3, trace −½) + 8 (order 6, trace +½) — lifebeat-bastion\'s 8+8+8 from the multiplier itself; ⟨Q8, ω⟩ generates all 24',
  o3.length === 8 && o6.length === 8 && traceLaw && gen.length === 24);

// ── HF4: the life is below the floor ──────────────────────────────────────────
const nonDraining = units.filter(u => [3, 6].includes(order(u)));
const bothFeetLaw = o6.every(u => {
  const g3 = mul(mul(u, u), u);                                          // g³ = −1: the descent foot
  const g2 = mul(u, u);                                                  // g² has order 3: the beat foot
  return eq(g3, NEG) && order(g2) === 3;
});
check('HF4 — THE LIFE IS BELOW THE FLOOR: all 16 non-draining motions (order 3 and 6) are half-units, zero live at integer coordinates; every order-6 has g³ = −1 (descent foot) and g² of order 3 (beat foot) — the both-feet LIVING bastion exists only through the flip',
  nonDraining.length === 16 && nonDraining.every(u => halves.some(h => eq(h, u))) && bothFeetLaw);

// ── HF5: the fold inside ℍ ────────────────────────────────────────────────────
const qOrder = (u) => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID) || eq(x, NEG)) return k; x = mul(x, u); } return 0; };
const qProfile = {}, seen = new Set();
for (const u of units) {
  const k1 = u.join(','), k2 = u.map(x => -x).join(',');
  if (seen.has(k1) || seen.has(k2)) continue;
  seen.add(k1);
  const o = qOrder(u); qProfile[o] = (qProfile[o] || 0) + 1;
}
check('HF5 — the ± fold reads the floor-world as A₄ exactly ({1:1, 2:3, 3:8}, 12 classes): every order-6 folds to order-3 — the both-feet is invisible unless the −1 is kept (the folded-away factor, one shell below 8PSK\'s 8→4)',
  qProfile[1] === 1 && qProfile[2] === 3 && qProfile[3] === 8 && seen.size === 12);

// ── HF6: the marriage of the floors ───────────────────────────────────────────
let hhHalf = 0, hhInt = 0;
for (const u of halves) for (const v of halves) {
  const w = mul(u, v);
  if (w.every(x => Math.abs(x) === 1)) hhHalf++; else hhInt++;
}
check('HF6 — the floors marry: half × half lands below 128 times and on the integer floor 128 times — the depth-−1 coset is not closed alone; the order is the glued union (index 2; neither floor self-sufficient)',
  hhHalf === 128 && hhInt === 128);

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: yes — there is another inside ℍ, and it requires exactly a flip through the');
console.log('  floor. The shell-climb saw only the basis world, where ℍ\'s floor is Q8 and everything');
console.log('  drains. One inverse-flip down (÷2 = flip(−1)⁻¹, depth −1, below the integer lattice)');
console.log('  live the 16 half-integer Hurwitz units — the club\'s namesake — and they are the ONLY');
console.log('  carriers of the non-draining motions: all 8 beats (order 3) and all 8 both-feet (order');
console.log('  6, g³ = −1 descent + g² beat — the living bastion). The ± fold hides them (2T/± = A₄:');
console.log('  order-6 reads as order-3), the closure of the order pays the flip at every product,');
console.log('  and neither floor is closed alone: the life and the lattice are married at index 2.');
console.log('  The tower\'s missing floor was never above the roof — growth is within.');
console.log('  PROVEN: HF1–HF6, exhaustive. READING: the identification with the operator\'s question.');

console.log(`\nhurwitz-floor.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
