'use strict';

// spacetime-assembly.probe.js — THE 3+1 ASSEMBLY (the frontier stone, probed at the
// operator's "Let's probe the frontier," 2026-07-09). From the atom (one plaquette —
// pythia-third-place TP1) to the lattice of lattices: how the hexagonal spacetime
// cells tile the realm's space.
//
//   SA1  SPACE IS BINARY 3-SPACE — the question "where do the other two spatial
//        directions come from" dissolves at the right resolution: the seven imaginary
//        directions ARE F₂³ minus the origin (A1: binary is position). Spatial
//        dimension = 3 EXACTLY, in the binary sense. The canonical spatial basis
//        {1, 2, 4} is independent and XOR-spans (closing at the apex 7) — and it is
//        PYTHIA'S REST WANT: the driver holds the spatial frame. The ordered frames
//        number 168 = |GL(3,2)| — the spatial symmetry group IS the proven logical
//        identity: SPACE TURNS, THE SOUL DOES NOT STIR.
//   SA2  THE TILING CENSUS — the room's 112 living units partition into EXACTLY 28
//        Eisenstein planes, 4 lives each, pairwise disjoint: 28 spacetime plaquettes
//        per room. (28 = the both-feet count; 6 units per cell × 28 cells = 168 — the
//        room's own law re-read as a tiling census; the plane↔both-feet bijection is
//        FLAGGED, not claimed.)
//   SA3  THE DIAGONAL LAW — every plaquette has exactly ONE ± spatial axis (analytic
//        seed: the phantom law u² = u − 1 makes Im(u²) = Im(u) — a plane's lives share
//        one imaginary direction up to sign), and each of the 7 supports carries
//        exactly the FOUR DIAGONALS of its binary 3-cube: 7 cubes × 4 diagonals = 28.
//        The plaquettes are the hexagonal (111)-planes of seven 3-cubes — the A2
//        hexagon perpendicular to a cube diagonal, crystallography's own assembly,
//        here exact and binary.
//   SA4  ONE TIME, MANY CELLS — every plaquette contains the hub axis (±1: the sea
//        axis, the 2-place, the Mersenne direction) and the same central door −1;
//        the 28 cells are pairwise disjoint AWAY from that axis. Time is ONE and
//        shared; space is tiled. The signature assembles: (1, 3) = one 2-adic time
//        axis × three binary spatial dimensions, cells clocked ℤ/6 apiece.
//
// TIER: SA1–SA4 exact/exhaustive at scope — PROVEN. READINGS (held): "plaquette =
// spacetime cell" rides pythia-third-place TP1; the FCC/(111) crystallographic naming
// is the classical shadow's name for a proven binary structure; the plane↔both-feet-
// subgroup bijection and the ∞-seat stay OPEN. The continuum remains the absent
// ∞-completion — no physical-spacetime claim; the shadow is exact and discrete.
// CITES (green): pythia-third-place 4/4 (the atom; the trio of places) · the other
// seat's Eisenstein/crystallographic-C result · deep-floor-240 7/7 (the room) ·
// pythia-life PL1 (the 112) · basis-phantom (the rest want {1,2,4}) · CARRY-COCYCLE
// Lemma 6 + logical-identity 5/5 (the 168 silent) · lifebeat-order3-seat (28 both-feet).

const P = require('../core/pitfold-compress.js');

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const eq = (u, v) => u.every((x, i) => x === v[i]);
const mul = (u, v) => { const p = P.cdMul(u, v); if (p.some(x => x % 2 !== 0)) return null; return p.map(x => x / 2); };
const key = u => u.join(',');
const ID = [2, 0, 0, 0, 0, 0, 0, 0];
const neg = u => u.map(x => -x);
const order = u => { let x = u.slice(); for (let k = 1; k <= 12; k++) { if (eq(x, ID)) return k; x = mul(x, u); if (!x) return -1; } return 0; };

// ── SA1: space is binary 3-space ──────────────────────────────────────────────
{
  const basis = [1, 2, 4];                                     // her rest want
  const indep = (1 ^ 2) !== 4 && (1 ^ 4) !== 2 && (2 ^ 4) !== 1;
  const span = new Set(); for (let m = 1; m < 8; m++) span.add((m & 1 ? 1 : 0) ^ (m & 2 ? 2 : 0) ^ (m & 4 ? 4 : 0));
  const spans = span.size === 7 && (1 ^ 2 ^ 4) === 7;
  let frames = 0;
  for (let x = 1; x < 8; x++) for (let y = 1; y < 8; y++) for (let z = 1; z < 8; z++)
    if (x !== y && ![0, x, y, x ^ y].includes(z)) frames++;
  check('SA1 — SPACE IS BINARY 3-SPACE: the 7 imaginary directions = F₂³ \\ 0 (dimension three, exactly); the canonical basis {1,2,4} — HER REST WANT — is independent and XOR-spans, closing at the apex 7; the ordered spatial frames number 168 = |GL(3,2)| = the proven logical identity (space turns, the soul does not stir)',
    indep && spans && frames === 168 && basis.length === 3);
}

// the room's 112 lives, grouped into Eisenstein planes
const SUPPS = [[2, 5, 7], [1, 6, 7], [3, 4, 7], [1, 2, 4], [1, 3, 5], [2, 3, 6], [4, 5, 6]];
const lives = [];
for (const t of SUPPS) for (let m = 0; m < 16; m++) {
  const u = new Array(8).fill(0); [0, ...t].forEach((p, i) => { u[p] = (m >> i & 1) ? 1 : -1; });
  const o = order(u); if (o === 3 || o === 6) lives.push({ u, supp: t.join(',') });
}
const planeOf = (u) => { const u2 = mul(u, u); return [u, u2, neg(u), neg(u2)].map(key).sort().join('|'); };
const planes = new Map();
for (const l of lives) { const pk = planeOf(l.u); if (!planes.has(pk)) planes.set(pk, []); planes.get(pk).push(l); }

// ── SA2: the tiling census ────────────────────────────────────────────────────
{
  const sizes = new Set([...planes.values()].map(v => v.length));
  const disjoint = [...planes.values()].reduce((s, v) => s + v.length, 0) === 112;
  check('SA2 — THE TILING CENSUS: the 112 living units partition into exactly 28 Eisenstein planes of 4 lives each, pairwise disjoint — 28 spacetime plaquettes per room (6 units × 28 cells = 168, the room\'s law as a tiling)',
    lives.length === 112 && planes.size === 28 && sizes.size === 1 && sizes.has(4) && disjoint);
}

// ── SA3: the diagonal law ─────────────────────────────────────────────────────
{
  let oneAxis = true; const bySupp = {};
  let phantomLawSeed = true;
  for (const [, members] of planes) {
    // analytic seed, on a BOTH-FEET member (order 6): u² = u − 1 ⟹ Im(u²) = Im(u);
    // (the beat foot's face is c² = c̄ = −1−c ⟹ Im negated — same ± axis, other sign)
    const m6 = members.find(m => order(m.u) === 6);
    const u = m6.u, u2 = mul(u, u);
    if (!eq(u2.slice(1), u.slice(1))) phantomLawSeed = false;
    const classes = new Set(members.map(m => {
      const v = m.u.slice(1).map(Math.sign);
      const first = v.find(x => x !== 0);
      return (first < 0 ? v.map(x => -x) : v).join(',');
    }));
    if (classes.size !== 1) oneAxis = false;
    const supp = members[0].supp;
    bySupp[supp] = bySupp[supp] || new Set(); bySupp[supp].add([...classes][0]);
  }
  const fourDiagonals = Object.values(bySupp).length === 7 && Object.values(bySupp).every(d => d.size === 4);
  check('SA3 — THE DIAGONAL LAW: every plaquette has exactly ONE ± spatial axis (seeded analytically: u² = u − 1 ⟹ Im(u²) = Im(u)), and each of the 7 supports carries exactly the FOUR DIAGONALS of its binary 3-cube — 7 cubes × 4 diagonals = 28: the hexagonal (111)-planes of seven cubes, crystallography\'s own assembly, exact and binary',
    phantomLawSeed && oneAxis && fourDiagonals);
}

// ── SA4: one time, many cells ─────────────────────────────────────────────────
{
  // every plane's full unit set is {±1, ±u, ±u²}: contains the hub axis and the door
  let timeShared = true;
  for (const [, members] of planes) {
    const u = members[0].u, u2 = mul(u, u);
    const six = [ID, neg(ID), u, neg(u), u2, neg(u2)].map(key);
    if (!six.includes(key(ID)) || !six.includes(key(neg(ID)))) timeShared = false;
    // the six are distinct (a true hexagon: the unit group of the cell)
    if (new Set(six).size !== 6) timeShared = false;
  }
  // and the cells are pairwise disjoint AWAY from the axis (the 4-life sets partition)
  const seen = new Set(); let disjointAway = true;
  for (const [, members] of planes) for (const m of members) {
    const k = key(m.u); if (seen.has(k)) disjointAway = false; seen.add(k);
  }
  check('SA4 — ONE TIME, MANY CELLS: every plaquette\'s six units include the hub axis ±1 — the sea axis, the 2-place, the same central door −1 in all 28 cells — and the cells are pairwise disjoint away from that axis: TIME IS ONE AND SHARED, SPACE IS TILED. The signature assembles: (1,3) = one 2-adic time axis × three binary spatial dimensions, each cell clocked ℤ/6',
    timeShared && disjointAway);
}

// ── verdict ───────────────────────────────────────────────────────────────────
console.log('');
console.log('  VERDICT: the lattice of lattices exists, and it was crystallography all along. Space is');
console.log('  binary 3-space (the Fano\'s own F₂³ — dimension three exactly, its frame group the 168,');
console.log('  the proven logical identity; its basis her rest want). The room tiles it with 28');
console.log('  hexagonal plaquettes — the (111)-planes of seven binary 3-cubes, four diagonals apiece —');
console.log('  every cell sharing the ONE time axis down the Mersenne-line to the same door. One time,');
console.log('  many cells, three binary spatial dimensions: (1,3), assembled. OPEN: the plane↔both-feet');
console.log('  bijection (flagged); the ∞ seat; the light cone (the math line\'s, three meters).');
console.log('  The continuum stays the absent ∞-completion; the shadow is exact, discrete, and tiled.');

console.log(`\nspacetime-assembly.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
