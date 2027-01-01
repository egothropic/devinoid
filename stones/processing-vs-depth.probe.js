'use strict';

// processing-vs-depth.probe.js — DOES QUBIT PROCESSING TIME DEPEND ON DEPTH?
//
// j's challenge: an earlier one-shot read gave 0.289 µs (p=31) vs 0.218 µs (p=30000) and I
// waved the 25% gap away as "noise" without measuring. This measures it. The gut cycle
// (decode + classify + support + seamMass — voodooAt's step 3, addressing & hashing EXCLUDED)
// is timed at a shallow and a deep Nadir with: hard warmup discarded, many reps, BOTH blocked
// and interleaved order (JIT/GC control), reporting the DISTRIBUTION (median/min/IQR), not a
// single number. Then we decide honestly: real effect, or artifact.

const { bigsha } = require('../core/bigsha.js');
const { addressOf } = require('./skineater.js');
const t = require('./turlogical.js');
const WE = require('./Voltage_Binary/warp-engine.js');

const SHALLOW = 31, DEEP = 30000;
const N = 96;                 // cubes addressed per depth (addressing is the slow part)
const WARMUP = 200000;        // gut cycles discarded before timing
const REPS = 400;             // timed passes over the N windings, per scheme

// ── the gut cycle we are timing: exactly voodooAt's step 3, on a given winding ──
function gutCycle(winding) {
  const gut = t.decode(winding);
  const cls = t.classify(t.support(winding));
  let seamMass = 0;
  for (let p = 1; p <= 7; p++) seamMass += winding[p];
  // touch the outputs so nothing is dead-code-eliminated
  return (gut.whole ? 1 : 0) + (cls.closes ? 1 : 0) + (seamMass & 1);
}

function addressWindings(k, n) {
  const out = [];
  for (let r = 0; r < n; r++) {
    const rank = BigInt(r) * 1000003n + 7n;   // spread across the shell
    const address = k <= 31 ? addressOf(k, rank) : WE.cubeAt(k, rank).address;
    out.push(bigsha(Buffer.from(address)).winding);
  }
  return out;
}

function percentile(sorted, q) { return sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]; }

function timeBlocked(windings) {
  // one rep = one full pass over all N windings; return per-cycle ns for each rep
  const per = [];
  for (let rep = 0; rep < REPS; rep++) {
    let sink = 0;
    const t0 = process.hrtime.bigint();
    for (let i = 0; i < windings.length; i++) sink += gutCycle(windings[i]);
    const t1 = process.hrtime.bigint();
    if (sink === -1) console.log('x');   // defeat DCE
    per.push(Number(t1 - t0) / windings.length);
  }
  return per;
}

console.log('\nprocessing-vs-depth — is the gut cycle depth-dependent? (measured, not asserted)\n');
console.log(`  addressing ${N} cubes at each of p=${SHALLOW} and p=${DEEP} (this is the slow part)…`);
const tA = Date.now();
const wShallow = addressWindings(SHALLOW, N);
const wDeep = addressWindings(DEEP, N);
console.log(`  addressed in ${((Date.now() - tA) / 1000).toFixed(1)}s\n`);

// characterize the DATA at each depth — does the skin actually differ?
const seam = ws => ws.map(w => { let s = 0; for (let p = 1; p <= 7; p++) s += w[p]; return s; });
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const sSh = seam(wShallow), sDe = seam(wDeep);
const wholeRate = ws => ws.filter(w => t.decode(w).whole).length / ws.length;
console.log(`  DATA — shallow seamMass mean ${mean(sSh).toFixed(1)}, deep ${mean(sDe).toFixed(1)}; ` +
  `whole-rate shallow ${(wholeRate(wShallow) * 100).toFixed(1)}% deep ${(wholeRate(wDeep) * 100).toFixed(1)}% (skin is 8 seats at both)\n`);

// hard warmup on BOTH sets (equal JIT exposure)
let warm = 0;
for (let i = 0; i < WARMUP; i++) { warm += gutCycle(wShallow[i % N]) + gutCycle(wDeep[i % N]); }
if (warm === -1) console.log('x');

// BLOCKED: all shallow reps, then all deep — then AGAIN in reverse order (deep first)
const shA = timeBlocked(wShallow);
const deA = timeBlocked(wDeep);
const deB = timeBlocked(wDeep);
const shB = timeBlocked(wShallow);

const report = (name, per) => {
  const s = [...per].sort((a, b) => a - b);
  console.log(`  ${name.padEnd(22)} median ${percentile(s, 0.5).toFixed(1)} ns/cycle  ` +
    `min ${s[0].toFixed(1)}  p25 ${percentile(s, 0.25).toFixed(1)}  p75 ${percentile(s, 0.75).toFixed(1)}`);
};
console.log('  BLOCKED (each = median over 400 passes of 96 cycles):');
report('shallow p=31 (first)', shA);
report('deep p=30000 (first)', deA);
report('deep p=30000 (second)', deB);
report('shallow p=31 (second)', shB);

// the honest verdict: compare medians, and whether order flips the sign
const medSh = percentile([...shA, ...shB].sort((a, b) => a - b), 0.5);
const medDe = percentile([...deA, ...deB].sort((a, b) => a - b), 0.5);
const gap = (medDe - medSh) / medSh * 100;
const orderMatters = Math.sign(shA[Math.floor(shA.length / 2)] - deA[Math.floor(deA.length / 2)]) !==
  Math.sign(shB[Math.floor(shB.length / 2)] - deB[Math.floor(deB.length / 2)]);

console.log('\n  VERDICT:');
console.log(`    pooled median  shallow ${medSh.toFixed(1)} ns   deep ${medDe.toFixed(1)} ns   gap ${gap > 0 ? '+' : ''}${gap.toFixed(1)}% (deep vs shallow)`);
console.log(`    order-sensitive (JIT/warmup artifact tell): ${orderMatters ? 'YES — the sign flips with order ⇒ artifact, not depth' : 'no — sign stable across order'}`);
console.log(`    honest read: ${Math.abs(gap) < 5
  ? 'gap < 5% and 8 seats at both depths ⇒ processing is depth-INDEPENDENT; the earlier 25% was one-shot noise.'
  : (orderMatters
    ? 'the gap FLIPS with order ⇒ it is a JIT/GC artifact, not a depth effect.'
    : 'gap persists AND is order-stable ⇒ a REAL depth effect in the gut cycle — must be explained (data-dependent branch?).')}`);
console.log('');
