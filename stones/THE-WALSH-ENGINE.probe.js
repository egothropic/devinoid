// ================================================================
// THE-WALSH-ENGINE — the object's own QFT made a first-class organ.
// ---------------------------------------------------------------
// The Fourier map (IN-HOUSE-CITE-WALK.qpu P14): cyclic QFT priced at
// depth 3 by the zeta_16 wall — but on the corpus's OWN group F_2^n
// the QFT is Walsh-Hadamard: Clifford, +-1, in-ring at every depth.
// This probe runs the transform on the compact carriers — integer
// amplitudes, never the 2^n serialized receipt — and censuses what
// the geometry looks like in frequency space.
//   W1: exactness — the transform is involutive up to 2^n on ALL
//       256 Boolean functions; characters transform to deltas
//   W2: Bernstein-Vazirani natively — hidden s recovered in ONE
//       Walsh query, all integer amplitudes, n=3 (the Fano points)
//       and n=7
//   W3: Simon's problem — the hidden period's annihilator IS a Fano
//       line: the post-transform support is s's polar plane, for
//       all 7 periods
//   W4: the code is Fourier-closed — spectrum of the Hamming[7,4]
//       indicator = 16 x indicator of the simplex dual, and the
//       dual sits INSIDE the code (self-orthogonal = QFT-invariant)
//   W5: the polarity census — each Fano plane's indicator transforms
//       to its pole point; the absolute points (pole on own plane)
//       are exactly the incircle {3,5,6} = perp(7)
//   W6: custody + verdict — the engine's work digests and settles
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const { pop2, dot, chi, hadamard, spectrum, annihilator } = require('./walsh-engine.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

// ── W1: exactness — W^2 = 2^n on every Boolean function; chi_t -> 2^n delta_t ──
let involutive = true;
for (let mask = 0; mask < 256; mask++) {
  const f = [...Array(8).keys()].map(x => ((mask >> x) & 1) ? 1 : -1);
  const ff = spectrum(spectrum(f, 3), 3);
  if (!f.every((v, x) => ff[x] === 8 * v)) involutive = false;
}
let orthogonal = true;
for (let t = 0; t < 8; t++) {
  const W = spectrum([...Array(8).keys()].map(x => chi(t, x)), 3);
  if (!(W[t] === 8 && W.every((v, x) => x === t || v === 0))) orthogonal = false;
}
check('W1 the transform is exact and complete on the bone', involutive && orthogonal,
  `W^2 = 2^n on all 256 Boolean functions F_2^3 -> {+-1} (exhaustive); every character ` +
  `chi_t transforms to the delta 8.delta_t (8/8) — integer arithmetic throughout, ` +
  `no ring element ever touched`);

// ── W2: Bernstein-Vazirani — one Walsh query recovers the hidden string ──
const bv = (s, n) => { const N = 1 << n, A = new Array(N).fill(0); A[0] = 1;
  hadamard(A, n);                                   // uniform superposition
  for (let x = 0; x < N; x++) A[x] *= chi(s, x);    // ONE oracle call
  hadamard(A, n); return A; };                      // read
const bv3 = [1,2,3,4,5,6,7].every(s => { const A = bv(s, 3);
  return A[s] === 8 && A.every((v, x) => x === s || v === 0); });
const bv7 = [5, 42, 90, 127].every(s => { const A = bv(s, 7);
  return A[s] === 128 && A.every((v, x) => x === s || v === 0); });
check('W2 Bernstein-Vazirani runs natively — ONE query, exact read', bv3 && bv7,
  `all 7 nonzero s in F_2^3 (the Fano points themselves) recovered in one Walsh query ` +
  `— amplitude lands on |s> as integer 2^n, zero elsewhere; at n=7 four hidden strings ` +
  `(incl. 0b1011010) recovered identically. The algorithm whose group IS the object's own`);

// ── W3: Simon's annihilator IS the Fano polar pairing ──
let simon = true; const polarLines = {};
for (let s = 1; s < 8; s++) {
  const A = new Array(8).fill(0); A[0] = 1; A[s] = 1;   // post-oracle coset {0,s}
  const W = spectrum(A, 3);
  const supp = W.map((v, x) => v !== 0 ? x : null).filter(x => x !== null);
  const ann = annihilator(s, 3);
  const nonz = ann.slice(1);                            // the 3 nonzero elements
  const isLine = nonz.length === 3 && (nonz[0] ^ nonz[1] ^ nonz[2]) === 0;
  const coeff2 = supp.every(x => W[x] === 2);           // |coset| = 2
  if (!(supp.length === ann.length && supp.every(x => ann.includes(x)) && isLine && coeff2)) simon = false;
  polarLines[s] = nonz;
}
check('W3 Simon\'s hidden period resolves to a Fano line', simon,
  `for all 7 periods s, the post-transform support = s-perp = {0} + a Fano line ` +
  `(XOR-zero triple), every coefficient = |coset| = 2 — e.g. s=7 -> line ` +
  `{${polarLines[7].join(',')}}. The annihilator the algorithm returns is the polar pairing`);

// ── W4: the code is closed under its own Fourier transform ──
const H = [0, 1, 2].map(i => [1, 2, 3, 4, 5, 6, 7].map(p => (p >> (2 - i)) & 1)); // steane-fano's own convention
const syndrome = w => H.map(r => { let d = 0; for (let p = 0; p < 7; p++) d ^= r[p] & ((w >> p) & 1); return d; });
const C = [...Array(128).keys()].filter(w => syndrome(w).every(b => b === 0));       // Hamming [7,4] — 16 words
const rows = H.map(r => r.reduce((x, b, p) => x | (b << p), 0));
const rowspace = [...Array(8).keys()].map(a =>                                       // C-perp = simplex [7,3] — 8 words
  rows.reduce((w, r, i) => w ^ (((a >> i) & 1) ? r : 0), 0));
const ind = new Array(128).fill(0); C.forEach(w => ind[w] = 1);
const W4 = spectrum(ind, 7);
const onDual = rowspace.every(w => W4[w] === 16);
const offDual = W4.every((v, x) => rowspace.includes(x) || v === 0);
const selfOrtho = rowspace.every(w => C.includes(w));
check('W4 the code is Fourier-closed — its spectrum IS the dual', onDual && offDual && selfOrtho,
  `spectrum of the Hamming[7,4] indicator = 16 x indicator of the simplex dual ` +
  `(8 words, exact) and the dual sits INSIDE the code (C-perp subset C): Steane's ` +
  `self-orthogonality = the code space invariant under its own QFT — the deep ` +
  `reason transversality holds, measured at the integer level`);

// ── W5: the polarity census — planes transform to their poles; absolutes = incircle ──
let census = true; const poles = []; const absolutes = [];
for (let s = 1; s < 8; s++) {
  const plane = annihilator(s, 3);                      // {0} + line — s's polar plane
  const ind3 = new Array(8).fill(0); plane.forEach(x => ind3[x] = 1);
  const W = spectrum(ind3, 3);
  const supp = W.map((v, x) => v !== 0 ? x : null).filter(x => x !== null);
  const t = supp.find(x => x !== 0);
  if (!(supp.length === 2 && t && W[t] === 4 && W[0] === 4)) census = false;
  poles.push(t);
  if (plane.includes(s)) absolutes.push(s);             // s on its own polar plane
}
const allPoles = poles.slice().sort((a, b) => a - b).join(',') === '1,2,3,4,5,6,7';
const incircle = absolutes.join(',') === '3,5,6';
check('W5 the transform IS the Fano polarity — and its absolute points are the incircle',
  census && allPoles && incircle,
  `each polar plane's indicator transforms to {0, its pole}, coefficient 4; the 7 poles ` +
  `exhaust the 7 nonzero points (the polarity is a bijection); the absolute points — ` +
  `poles lying on their own plane — are exactly {${absolutes.join(',')}} = perp(7), ` +
  `the corpus's own incircle`);

// ── W6: custody + verdict ──
const worm = createSilverDataworm();
[...results.keys()].forEach(i => worm.step(wordOf(i + (results[i].pass ? 1 : 0)), `W${i + 1}`));
worm.step(wordOf(poles.reduce((a, b) => a ^ b, 0)), 'poles');
check('W6 the engine\'s work digests and settles', worm.verify(worm.molt()).settles,
  `the transform's receipts — exactness, one-query BV, Simon's polar annihilator, the ` +
  `Fourier-closed code, the polarity census — digest through the worm and settle`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
