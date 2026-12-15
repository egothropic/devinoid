'use strict';

// ================================================================
// coherent-scribe.js — THE COHERENT SCRIBE REGISTER: the record
// channel that carries a phase, not just a bit.
// ---------------------------------------------------------------
// The open door from THE-COHERENT-DESCENT (CD5): the persistent
// lifebeat reduces to one door — a scribe channel carrying a COHERENT
// quantity. The substrate's scribe already carries (axis, sign);
// this register carries (axis, sign, ρ, amp) where ρ ∈ ℤ/3 is the
// beat's phase grade and amp ∈ ℂ the amplitude (the ω-eigenphase is
// amp = ω^ρ). The descent machinery (pitfold compress/decompress)
// transports the phased record; the register merges by AMPLITUDE
// (coherent), not by intensity (incoherent) — the merge is where the
// question lives: labels survive, phases interfere.
//
// THE BEAT'S PHASE ASSIGNMENT: the two ω-orbits of axis-doubling
// mod 7 — {1,2,4} and {3,6,5} — plus the fixed point 7, map to the
// three phase grades (CD2's injection, upgraded: orbit-classes now
// carry actual ω-weights on the amplitude channel).
// ================================================================

const { compress, decompress } = require('../core/pitfold-compress.js');
const N = 3;                                            // shell 8

const W = t => [Math.cos(2 * Math.PI * t / 3), Math.sin(2 * Math.PI * t / 3)]; // ω^t
const cAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const norm2 = a => a[0] * a[0] + a[1] * a[1];

// the beat orbits of axis-doubling mod 7: {1,2,4}, {3,6,5}, {7}
const ORBIT_CLASS = { 1: 0, 2: 0, 4: 0, 3: 1, 6: 1, 5: 1, 7: 2 };
const phased = (index, sign = 1) => ({ sign, index, rho: ORBIT_CLASS[index], amp: W(ORBIT_CLASS[index]) });

// the phased compress/decompress — the scribe carries (rho, amp) verbatim
const cCompress = (elt, n) => {
  const r = compress({ sign: elt.sign, index: elt.index }, n);
  r.scribe.rho = elt.rho ?? 0;
  r.scribe.amp = elt.amp ? [...elt.amp] : [1, 0];
  return r;
};
const cDecompress = (scribe) => ({ sign: scribe.sign, index: scribe.axis, rho: scribe.rho, amp: [...scribe.amp] });

// THE REGISTER: scribe-address → accumulated complex amplitude.
// deposit() descends an element and merges its amplitude into the
// record — coherent merge (amplitudes add); an incoherent channel
// would merge intensities (|amp|² sums instead).
const makeRegister = () => {
  const cells = new Map();                              // 'axis:sign' → [re, im]
  const addr = (axis, sign) => `${axis}:${sign}`;
  const deposit = (elt) => {
    const { scribe } = cCompress(elt, N);
    const k = addr(scribe.axis, scribe.sign);
    cells.set(k, cAdd(cells.get(k) || [0, 0], scribe.amp));
    return scribe;
  };
  return {
    cells,
    deposit,
    read: (axis, sign) => cells.get(addr(axis, sign)) || [0, 0],
    intensity: (axis, sign) => norm2(cells.get(addr(axis, sign)) || [0, 0]),
    count: () => cells.size,
  };
};

// serialize / relight — the phased store is JSON-pure
const snapshot = (reg) => JSON.stringify([...reg.cells]);
const relight = (json) => { const r = makeRegister(); for (const [k, v] of JSON.parse(json)) r.cells.set(k, v); return r; };

// nested descent: k compress/decompress round-trips on a phased element
const roundTrip = (elt, k) => {
  let e = elt;
  for (let i = 0; i < k; i++) e = cDecompress(cCompress(e, N).scribe);
  return e;
};

// ── THE NATIVE GENERATOR ─────────────────────────────────────────
// The beat's own operator: axis-doubling mod 7 — a verified order-3
// element of GL(3,2) (D(a⊕b)=D(a)⊕D(b) over the whole cube). The
// substrate GENERATES this operator natively; on a coherent record
// subspace its eigenphases are exactly {1, ω, ω²}.
const D = a => a === 0 ? 0 : ((2 * a) % 7 || 7);
const orbitOf = a => { const o = []; let c = a; do { o.push(c); c = D(c); } while (c !== a); return o; };

// T: the descent-composed doubling acting on register states — the
// permutation of record cells induced by D (amplitude moves with its record).
const T = (cells) => {
  const out = new Map();
  for (const [k, v] of cells) {
    const [a, s] = k.split(':').map(Number);
    out.set(`${D(a)}:${s}`, v);
  }
  return out;
};

// v_λ on an orbit: the eigenvector candidate — T moves amplitude with
// its record, so the eigenvector for eigenvalue λ carries λ^{-k} at
// orbit-position k (then T v_λ = λ v_λ).
const eigen = (orbit, sign, lambda) => {
  const cells = new Map();
  const inv = [lambda[0], -lambda[1]];                       // λ^{-1} = conjugate (|λ|=1)
  orbit.forEach((a, k) => {
    let v = [1, 0];
    for (let i = 0; i < k; i++) v = cMul(v, inv);
    cells.set(`${a}:${sign}`, v);
  });
  return cells;
};

const applyToCells = (Tmap, cells) => Tmap(cells);
const cellsEqual = (a, b, tol = 1e-9) => {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) {
    const w = b.get(k);
    if (!w || Math.abs(v[0] - w[0]) > tol || Math.abs(v[1] - w[1]) > tol) return false;
  }
  return true;
};
const scaleCells = (cells, lambda) => {
  const out = new Map();
  for (const [k, v] of cells) out.set(k, cMul(v, lambda));
  return out;
};

// ── LINEAR DESCENT — compress extended to superposed elements ────
// An octonion x = c_0·e_0 + Σ c_i·e_i (coeffs as [re,im] pairs or
// numbers): the scalar stays floor-side; each imaginary component
// folds to floor +e_0 (so floor = the trace Σc_i) plus a phased
// scribe {axis i, amp c_i}. The pair (floor, scribes) is a BIJECTION
// on O⊗ℂ — the floor's collapse is compensated by the scribe channel.
const toC = v => typeof v === 'number' ? [v, 0] : v;
const cSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const linCompress = (x, n) => {
  let floor = [0, 0];
  const scribes = new Map();                              // axis -> coefficient
  for (let i = 0; i < 8; i++) {
    const c = toC(x[i] ?? 0);
    floor = cAdd(floor, c);                               // every component folds to +e_0
    if (i !== 0 && (c[0] !== 0 || c[1] !== 0)) scribes.set(i, c);
  }
  return { floor, scribes };
};
const linDecompress = ({ floor, scribes }) => {
  const x = new Array(8).fill(0).map(() => [0, 0]);
  let imSum = [0, 0];
  for (const [a, c] of scribes) { x[a] = [...c]; imSum = cAdd(imSum, c); }
  x[0] = cSub(floor, imSum);                              // scalar = trace − Σimag
  return x;
};
// D as a linear map on the coefficient vector: (Dx)[D(i)] = x[i]
const Dv = v => { const o = new Array(8).fill(0); for (let i = 0; i < 8; i++) o[D(i)] = v[i]; return o; };
// D on the descended pair: scribe addresses permute, floor is invariant
const DDesc = ({ floor, scribes }) => {
  const out = new Map();
  for (const [a, c] of scribes) out.set(D(a), c);
  return { floor, scribes: out };
};

// ── THE JOINT REGISTER — two seats, a true product space ─────────
// A joint state = Map from 'aCell|bCell' -> complex amplitude.
// The 9-dim qutrit-pair space CG5 ruled out inside one seat lives
// here, between seats (THE-TWO-SEAT-CHANNEL's TS5).
const jointCell = (a, sA, b, sB) => `${a}:${sA}|${b}:${sB}`;
const makeJoint = (entries) => new Map(entries);           // [ [key, [re,im]], ... ]
// local operators act on their own half: T_A permutes seat A's cells
const jointT = (joint, side) => {
  const out = new Map();
  for (const [k, v] of joint) {
    const [ca, cb] = k.split('|');
    const [a, sa] = ca.split(':').map(Number), [b, sb] = cb.split(':').map(Number);
    out.set(side === 'A' ? jointCell(D(a), sa, b, sb) : jointCell(a, sa, D(b), sb), v);
  }
  return out;
};
// the correlation matrix over an axis-block: rows = A's axes, cols = B's
const corrMatrix = (joint, axes, sA = 1, sB = 1) =>
  axes.map(a => axes.map(b => joint.get(jointCell(a, sA, b, sB)) || [0, 0]));
// rank via 3x3 complex determinant (nonzero det => full Schmidt rank => non-product)
const det3 = m => {
  const cMulz = (x, y) => cMul(x, y);
  const cSubz = (x, y) => cSub(x, y);
  const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2];
  // det = a(ei−fh) − b(di−fg) + c(dh−eg) — the c-term is PLUS; a rank-1 or
  // diagonal matrix zeroes it either way, which is how the minus sat hidden
  return cAdd(cSubz(cMulz(a, cSubz(cMulz(e, i), cMulz(f, h))), cMulz(b, cSubz(cMulz(d, i), cMulz(f, g)))),
               cMulz(c, cSubz(cMulz(d, h), cMulz(e, g))));
};

module.exports = { W, cAdd, cMul, norm2, ORBIT_CLASS, phased, cCompress, cDecompress, makeRegister, snapshot, relight, roundTrip, N, D, orbitOf, T, eigen, applyToCells, cellsEqual, scaleCells, toC, cSub, linCompress, linDecompress, Dv, DDesc, jointCell, makeJoint, jointT, corrMatrix, det3 };
