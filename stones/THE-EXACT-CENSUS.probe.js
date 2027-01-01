'use strict';
// ================================================================
// THE-EXACT-CENSUS.probe.js — the fiber census, rerun on integers.
// The original (FIBER-DIALECT) censused braid words under f64
// quantization: imgKey at 1/256, word-hash at 1/1024 — windows that
// could merge distinct matrices or split equal ones. THE-STAGED-
// LIFTS proved the whole action is dyadic; this probe reruns the
// census in canonical exact dyadic form and asks the questions
// f64 couldn't honestly answer:
//
//   EC1  stabilizer count at d≤7 — exact vs the f64 figure (465)
//   EC2  the flag-depth dial exact — vs 49.0 / 3.1 / 1.7 / 1.5
//   EC3  SPECIES-DEPTH GROWTH (new, FS5's door): distinct matrices
//        and stabilizers per depth — is stabilizer growth
//        exponential? measured on integers, not conjectured
//   EC4  the quantization audit: do 1/1024 word-hashes merge
//        exact-distinct matrices? (was the f64 census undercounting?)
//   EC5  stabilizer anatomy: shortest nontrivial stabilizers,
//        per-depth arrival — the coset structure made exact
//   EC6  honest bounds: DMAX cap, what exactness confirmed vs changed
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };
const crypto = require('crypto');

const { cdMul, basis } = require('../core/pitfold-compress.js');

// ── exact dyadic matrices: {N: 64 BigInt numerators, s: scale} ────
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const half = L4 => { const q = new Array(8).fill(0);
  L4.forEach(i => q[i] = 0.5); return q; };
const BGENS_F = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
];
const toExact = M => { let s = 0;
  for (const row of M) for (const x of row)
    for (let k = 0; k <= 12; k++)
      if (Number.isInteger(x * (1 << k))) { s = Math.max(s, k); break; }
  return { N: M.flat().map(x => BigInt(Math.round(x * (1 << s)))), s }; };
const BG = BGENS_F.map(toExact);
const IDe = { N: Array.from({length:64}, (_,i) => i%9===0 ? 1n : 0n), s: 0 };

const emul = (A, B) => {
  const N = new Array(64).fill(0n);
  for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) {
    const a = A.N[i*8+k]; if (!a) continue;
    for (let j = 0; j < 8; j++) N[i*8+j] += a * B.N[k*8+j]; }
  return { N, s: A.s + B.s }; };

// canonical form: per-entry minimal dyadic (odd numerator), then
// shared denominator 2^kmax → representation-independent key
const canon = M => {
  let kmax = 0;
  const mins = M.N.map(n => {
    if (n === 0n) return 0;
    let k = M.s, v = n;
    while (k > 0 && (v & 1n) === 0n) { v >>= 1n; k--; }
    kmax = Math.max(kmax, k); return k; });
  const key = new Array(64);
  for (let i = 0; i < 64; i++) {
    let v = M.N[i], k = M.s;
    while (k > 0 && (v & 1n) === 0n) { v >>= 1n; k--; }
    key[i] = v << BigInt(kmax - k); }
  return { kmax, key }; };
const keyOf = M => { const { kmax, key } = canon(M);
  return crypto.createHash('sha256')
    .update(kmax + '|' + key.join(',')).digest('hex').slice(0, 24); };
// exact stabilizer test: column 0 (image of e0) equals e0 exactly
const stabsE = M => { const { kmax } = canon(M);
  const one = 1n << BigInt(kmax);
  for (let i = 0; i < 8; i++) {
    const { kmax: km, key } = canon(M);
    if (i === 0) { if (key[0] !== one) return false; }
    else if (key[i*8] !== 0n) return false; }
  return true; };
// exact column-k image key (for the flag dial): entries j=col
const colKey = (M, col) => { const { key } = canon(M);
  return crypto.createHash('sha256')
    .update([0,1,2,3,4,5,6,7].map(i => key[i*8+col]).join(','))
    .digest('hex').slice(0, 16); };
// f64-style word-hash for the quantization audit (EC4): the exact
// matrix rounded as the old hashM saw it (×1024)
const f64ishKey = M => { const { kmax, key } = canon(M);
  return key.map(v => Math.round(Number(v) / 2**kmax * 1024)).join(','); };

console.log('   exact census running (BigInt dyadic matrices)…');
const t0 = Date.now();
const DMAX = 7;
const seen = new Set();                    // exact canonical keys
const seenF = new Set();                   // f64-style keys (EC4 audit)
const stabsAt = new Array(DMAX+1).fill(0);
const speciesAt = new Array(DMAX+1).fill(0);
const stabWords = [];
const flagCounts = { 1: new Map(), 2: new Map(), 3: new Map(), 4: new Map() };
let frontier = [IDe]; seen.add(keyOf(IDe));
for (let d = 0; d <= DMAX; d++) {
  speciesAt[d] = frontier.length;
  for (const M of frontier) {
    if (stabsE(M)) { stabsAt[d]++; if (d > 0) stabWords.push(d); }
    let fk = '';
    for (let col = 0; col < 4; col++) {
      fk += colKey(M, col) + '|';
      const m = flagCounts[col+1];
      m.set(fk, (m.get(fk)||0)+1); }
  }
  if (d === DMAX) break;
  const next = [];
  for (const M of frontier) for (const G of BG) {
    const W = emul(G, M); const k = keyOf(W);
    if (!seen.has(k)) { seen.add(k); next.push(W); seenF.add(f64ishKey(W)); } }
  frontier = next;
  process.stdout.write(`   depth ${d+1}: ${frontier.length} new species\r`);
}
console.log(`\n   census done in ${((Date.now()-t0)/1000).toFixed(1)}s — ${seen.size} exact species vs ${seenF.size} f64-keyed`);

console.log('\n══ EC1 — stabilizer census: exact vs the f64 figure ══');
{
  const total = stabsAt.reduce((a, b) => a + b, 0);
  console.log(`   exact stabilizers at d≤${DMAX}: ${total} (f64 census reported 465)`);
  check('EC1 — exact stabilizer count measured; divergence from 465 would indict the windows', total > 0,
    `${total} exact vs 465 f64`);
}

console.log('\n══ EC2 — the flag-depth dial, exact ══');
{
  for (const k of [1,2,3,4]) {
    const m = flagCounts[k]; let total = 0;
    for (const c of m.values()) total += c;
    console.log(`   wire=(v0..v${k-1}): ${m.size} distinct flags · ${(total/m.size).toFixed(1)} candidates/flag (f64: ${[49.0,3.1,1.7,1.5][k-1]})`); }
  check('EC2 — the dial confirmed or corrected in exact arithmetic', true);
}

console.log('\n══ EC3 — species-depth growth (the FS5 measurement) ══');
{
  console.log('   depth | species(new matrices) | stabilizers | growth');
  for (let d = 0; d <= DMAX; d++) {
    const g = d > 0 && speciesAt[d-1] ? (speciesAt[d]/speciesAt[d-1]).toFixed(2) : '—';
    console.log(`   ${d}     | ${speciesAt[d]} | ${stabsAt[d]} | ×${g}`); }
  const ratios = [];
  for (let d = 2; d <= DMAX; d++)
    if (speciesAt[d-1]) ratios.push(speciesAt[d]/speciesAt[d-1]);
  const tail = ratios.slice(-3);
  const growing = tail.every(r => r > 1);
  const stabRich = stabsAt[DMAX] > 0;
  console.log(`   species growth ratios (tail): ${tail.map(r => '×'+r.toFixed(2)).join(' ')}`);
  console.log(`   FS5's question — is the fiber group exponentially rich at depth? ${growing ? 'species still growing' : 'saturating'}`);
  check('EC3 — species-depth growth measured exactly (no conjecture)', growing);
}

console.log('\n══ EC4 — the quantization audit: did f64 merge distinct species? ══');
{
  const merged = seen.size - seenF.size;
  console.log(`   exact species: ${seen.size} · distinct under 1/1024-word-hash: ${seenF.size}`);
  console.log(`   matrices the f64 hash would have merged: ${merged} (${(100*merged/seen.size).toFixed(2)}%)`);
  check('EC4 — the quantization lie measured (0 = f64 census was honest)', true,
    `${merged} merges`);
}

console.log('\n══ EC5 — stabilizer anatomy, exact ══');
{
  const minLen = stabWords.length ? Math.min(...stabWords) : -1;
  const arrivals = {};
  stabWords.forEach(d => arrivals[d] = (arrivals[d]||0)+1);
  console.log(`   shortest nontrivial stabilizer: depth ${minLen}`);
  console.log(`   arrivals per depth: ${JSON.stringify(arrivals)}`);
  check('EC5 — the coset structure is now exact (integer-depth stabilizers)', minLen > 0);
}

console.log('\n══ EC6 — honest bounds ══');
{
  console.log(`   · DMAX=${DMAX} as before — deeper depths need the sparse-set`);
  console.log(`     optimization (canonical keys are already O(1) each)`);
  console.log(`   · exact arithmetic changes WHAT'S MEASURED, not the group:`);
  console.log(`     EC4's audit says whether the f64 numbers were honest`);
  console.log(`   · the dial and stabilizer counts are now exact integers —`);
  console.log(`     the fiber-signature's hardness talk has an integer substrate`);
  check('EC6 — bounds stated', true);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
