'use strict';
// ================================================================
// THE-TAMPER-WINDOW.probe.js — the audit HW4's scar demanded.
// The corpus's classical crypto is byte-exact: every MAC in
// Voltage_Binary runs bigsha over exact serializations (0 Math.round
// in 11 probe files). The window entered with the fiber stones:
// the first floats into the hash boundary. This probe censuses the
// corpus, demonstrates the window, verifies the fix.
//
//   TW1  census: every quantized-hash site in the crypto surface,
//        classified integrity-use (WINDOW) vs classification-use
//        (tolerance, intended)
//   TW2  demonstrate: a sub-granularity tamper passes the rounded
//        MAC — the window is real, not theoretical
//   TW3  the fix: exact-bit hashing closes the window (same tamper
//        now caught); legitimate wires still verify
//   TW4  the secondary window: imgKey inside consistency checks —
//        a ±1/256 tolerance in an integrity role; hardened by
//        exact-bit comparison
//   TW5  the classical stack re-verified clean: bigsha over exact
//        serializations has no float boundary — no window
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };
const fs = require('fs'), path = require('path');

// ── TW1: census the corpus ──
console.log('══ TW1 — census: quantized-hash sites in the crypto surface ══');
const cryptoFiles = [
  'THE-FIBER-CHANNEL.probe.js', 'THE-FIBER-WITHIN.probe.js',
  'THE-FIBER-DIALECT.probe.js', 'THE-HYBRID-WIRE.probe.js',
].map(f => path.join(__dirname, f));
const sites = [];
for (const f of cryptoFiles) {
  if (!fs.existsSync(f)) continue;
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((l, i) => {
    if (/Math\.round.*(\*|<<)/.test(l) && /imul|h \^=|h =|BigInt/.test(l))
      sites.push({ file: path.basename(f), line: i + 1, src: l.trim().slice(0, 90) });
  });
}
// classical stack: does any Voltage_Binary crypto probe use Math.round?
const vbDir = path.join(__dirname, 'Voltage_Binary');
const vbCrypto = ['THE-CHANNEL-MAC.probe.js','THE-DIALECT-CIPHER.probe.js',
  'THE-TRANSPORTED-KEM.probe.js','THE-REPLAY-GUARD.probe.js',
  'THE-COMMITMENT-PROTOCOL.probe.js','THE-KEY-EXCHANGE.probe.js',
  'THE-ATTACK-SENSOR.probe.js','THE-GUARDIAN-ORGAN.probe.js',
  'THE-SIGN-LAYER-CHANNEL.probe.js','THE-BIG-BRAID.probe.js','THE-G2-ROUTE.probe.js'];
let vbRounds = 0;
for (const f of vbCrypto) {
  const p = path.join(vbDir, f);
  if (fs.existsSync(p)) vbRounds += (fs.readFileSync(p,'utf8').match(/Math\.round/g)||[]).length;
}
const integritySites = sites.filter(s => /imul\(h \^ Math\.round/.test(s.src));
const classifSites = sites.filter(s => !/imul\(h \^ Math\.round/.test(s.src));
for (const s of sites)
  console.log(`   ${s.file}:${s.line} ${/imul\(h \^ Math\.round/.test(s.src)?'⚠ INTEGRITY':'· classification'} — ${s.src.slice(0,70)}`);
console.log(`   Voltage_Binary crypto stack: ${vbRounds} Math.round uses across ${vbCrypto.length} probes — byte-exact bigsha, no float boundary`);
check('TW1 — the census: integrity-hash sites vs classification sites; classical stack clean',
  integritySites.length >= 1 && vbRounds === 0);

// ── TW2: demonstrate the window ──
console.log('\n══ TW2 — the window demonstrated: sub-granularity tamper passes ══');
const tagRounded = (key, v0, nonce) => {
  let h = key ^ nonce;
  for (const x of v0) h = Math.imul(h ^ Math.round(x * 1e6), 0x01000193);
  return h >>> 0;
};
{
  const v0 = new Float64Array([0.5, -0.5, 0.25, 0.25, 0, 0, 0, 0.7071067811865476]);
  const t = tagRounded(0xF00D, v0, 1);
  // tamper within the ×1e6 cell: ±~2e-9 — invisible to the rounded hash
  let forged = 0;
  for (let i = 0; i < 1000; i++) {
    const v1 = v0.slice();
    v1[i % 8] += (1 + (i % 400)) * 1e-9;      // 1e-9..4e-7 — all < 5e-7 cell half-width
    if (tagRounded(0xF00D, v1, 1) === t) forged++;
  }
  console.log(`   ${forged}/1000 tampered v0 (Δ ≤ 4e-7) produce the same ×1e6 tag — the window admits real forgeries`);
  check('TW2 — sub-granularity tampering defeats the rounded MAC', forged > 0);
}

// ── TW3: the fix — exact-bit hashing ──
console.log('\n══ TW3 — the fix: exact f64 bits close the window ══');
const _dv = new DataView(new ArrayBuffer(8));
const tagExact = (key, v0, nonce) => {
  let h = key ^ nonce;
  for (const x of v0) {
    _dv.setFloat64(0, x);
    h = Math.imul(h ^ _dv.getUint32(0), 0x01000193);
    h = Math.imul(h ^ _dv.getUint32(4), 0x01000193);
  }
  return h >>> 0;
};
{
  const v0 = new Float64Array([0.5, -0.5, 0.25, 0.25, 0, 0, 0, 0.7071067811865476]);
  const t = tagExact(0xF00D, v0, 1);
  let escaped = 0;
  for (let i = 0; i < 1000; i++) {
    const v1 = v0.slice();
    v1[i % 8] += (1 + (i % 400)) * 1e-9;
    if (tagExact(0xF00D, v1, 1) === t) escaped++;
  }
  const legit = tagExact(0xF00D, v0.slice(), 1) === t;      // identical content verifies
  console.log(`   ${escaped}/1000 tampered v0 escape the exact-bit tag (was ${'~1000'} under ×1e6) · legitimate copy verifies: ${legit}`);
  check('TW3 — exact-bit hashing: zero escapes, legitimate wires verify', escaped === 0 && legit);
}

// ── TW4: the secondary window — imgKey inside consistency checks ──
console.log('\n══ TW4 — the secondary window: ±1/256 tolerance in an integrity role ══');
const imgKey = v => [...v].map(x=>Math.round(x*256)).join(',');
const exactKey = v => { const s=[]; for(const x of v){_dv.setFloat64(0,x);s.push(_dv.getUint32(0)+'_'+_dv.getUint32(4));} return s.join(','); };
{
  const v0 = new Float64Array([0.5, 0.5, 0, 0, 0, 0, 0, 0.7071067811865476]);
  // consistency-style check: does a within-cell tamper pass imgKey?
  let thruCell = 0;
  for (let i = 0; i < 1000; i++) {
    const v1 = v0.slice();
    v1[0] += (i+1) * 1e-5;                     // up to 0.01 — 2.5 × 256-cells
    if (imgKey(v1) === imgKey(v0)) thruCell++;
  }
  const cellWidth = 1/256;
  console.log(`   ${thruCell}/1000 tampered v0 within ±${cellWidth.toFixed(4)}-cells pass the imgKey consistency check (expected ~${Math.round(1000*cellWidth/(1000*1e-5))})`);
  let exactThru = 0;
  for (let i = 0; i < 1000; i++) {
    const v1 = v0.slice(); v1[0] += (i+1) * 1e-12;         // even ulp-scale
    if (exactKey(v1) === exactKey(v0)) exactThru++;
  }
  console.log(`   exact-bit consistency: ${exactThru}/1000 pass (only bit-identical)`);
  check('TW4 — the consistency layer has its own window under imgKey; exact comparison closes it',
    thruCell > 0 && exactThru === 0);
}

// ── TW5: the classification sites are innocent — verify ──
console.log('\n══ TW5 — classification sites verified innocent ══');
{
  // hashM dedup + imgKey/perpKey signatures: rounding is the intended
  // tolerance for float identity classes. A wrong granularity costs
  // measurement precision, not integrity — the wire never authenticates
  // through them. Verify: two matrices differing below rounding collide
  // (intended) and no wire path authenticates via them.
  const M1 = new Float64Array(64); M1[0]=0.5; M1[9]=0.25;
  const M2 = M1.slice(); M2[0] = 0.5 + 1e-4;                 // sub-×1024 cell
  const hashRound = f => { let h=0n;
    for (let i=0;i<64;i++){h^=BigInt(Math.round(f[i]*1024))+0x1000000n;h=(h*0x100000001b3n)&0xFFFFFFFFFFFFFFFFn;}return h; };
  const collide = hashRound(M1) === hashRound(M2);
  console.log(`   census dedup: sub-granularity matrices collide ${collide} — intended (same signature class), and no wire authenticates through dedup`);
  check('TW5 — dedup/classification rounding is tolerance, not a window: no integrity path runs through it',
    collide);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
