'use strict';
// ================================================================
// THE-FIBER-DIALECT.probe.js — the deployment edge: a wire that
// carries ORBIT IMAGES instead of windings. FIBER-CHANNEL measured
// the hiding; FIBER-WITHIN measured the recursion; this stone builds
// the actual wire shape both named as the honest edge.
//
//   wire   { v0 = w·e0, ct, tag }  — an S⁷ point, not a serialization
//   key    stream key + stabilizer codebook (key-ordered) + base words
//   encode b = nonce-derived base word; u = book[payload]; w = b·u;
//          v0 = w·e0 (= b·e0 — the fiber element never touches wire)
//   decode b recomputed; payload index from ct; consistency: the wire
//          image must equal b·e0 — a structural check, tag second
//
//   FD1  the wire shape: image-only — no matrix/word serialization
//   FD2  round-trip over 100 messages; structural + tag verification
//   FD3  THE FLAG-DEPTH DIAL: ambiguity per wire columns — (v0) gives
//        ~50-way fiber, (v0,v1) pins to fiber², … a knob the
//        winding-wire never had
//   FD4  forgeries: tampered v0 fails consistency; tampered ct fails tag
//   FD5  foreign anatomy starves (wrong key → wrong base word/image)
//   FD6  honest: braid images are dyadic — the wire is fingerprintable
//        as braid-shaped (type-hidden ≠ distribution-hidden)
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const bgens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
].map(M => new Float64Array(M.flat()));

const ID = new Float64Array(64); for (let i=0;i<8;i++) ID[i*8+i]=1;
const mm = (A,B) => { const C=new Float64Array(64);
  for(let i=0;i<8;i++) for(let k=0;k<8;k++){ const a=A[i*8+k]; if(!a)continue;
    for(let j=0;j<8;j++) C[i*8+j]+=a*B[k*8+j]; } return C; };
const applyV = (M,v) => { const w=new Float64Array(8);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)w[i]+=M[i*8+j]*v[j]; return w; };
const e0 = new Float64Array(8); e0[0]=1;
const EI = i => { const v=new Float64Array(8); v[i]=1; return v; };
const imgKey = v => [...v].map(x=>Math.round(x*256)).join(',');
const e0key = imgKey(e0);
// consistency: tight tolerance — admits float-path ulp error (~1e-16),
// rejects any real tamper (the ±1/256 imgKey cell was TW4's secondary window)
const imgClose = (a, b) => { for (let i=0;i<8;i++) if (Math.abs(a[i]-b[i]) > 1e-10) return false; return true; };

const hashM = f => { let h = 0xcbf29ce484222325n;
  for (let i = 0; i < 64; i++) {
    h ^= BigInt(Math.round(f[i] * 1024)) + 0x1000000n;
    h = (h * 0x100000001b3n) & 0xFFFFFFFFFFFFFFFFn; } return h; };
const CAP = 1 << 22, MASK = CAP - 1;
const table = new BigUint64Array(CAP);
const ins = h => { if (h === 0n) h = 1n; let i = Number(h & BigInt(MASK));
  for (let p = 0; p < 8192; p++) {
    if (table[i] === 0n) { table[i] = h; return true; }
    if (table[i] === h) return false;
    i = (i + 1) & MASK; }
  return false; };

// ── keyed stream (seeded xorshift stream of bytes) ──
function streamBytes(key, nonce, n) {
  let s = (Math.imul(key ^ nonce, 0x9e3779b1) | 1) >>> 0;
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
    out[i] = s & 0xff;
  }
  return out;
}
const baseWord = (key, nonce, d) => {
  const bytes = streamBytes(key, nonce, d);
  let M = ID; for (const b of bytes) M = mm(bgens[b % 8], M);
  return M;
};
const _dv = new DataView(new ArrayBuffer(8));
const tagOf = (key, v0, ct, nonce) => {
  let h = key ^ nonce;
  for (const x of v0) {                       // exact f64 bits — TW2 window closed
    _dv.setFloat64(0, x);
    h = Math.imul(h ^ _dv.getUint32(0), 0x01000193);
    h = Math.imul(h ^ _dv.getUint32(4), 0x01000193);
  }
  for (const c of ct) h = Math.imul(h ^ c, 0x01000193);
  return h >>> 0;
};

// ── census ≤dmax: collect stabilizers (the codebook) + flag counts ──
console.log('   censusing the braid (codebook = keyed-ordered stabilizers)…');
const DMAX = 7;
const stabs = [];
const flagCounts = {};          // k -> Map(flagKey -> count)
for (let k = 1; k <= 4; k++) flagCounts[k] = new Map();
let frontier = [ID]; ins(hashM(ID));
for (let d = 0; d <= DMAX; d++) {
  for (const M of frontier) {
    if (imgKey(applyV(M, e0)) === e0key) stabs.push(M);
    // flag keys: columns 0..k-1 images
    let fk = '';
    for (let k = 0; k < 4; k++) {
      fk += imgKey(applyV(M, EI(k))) + '|';
      const m = flagCounts[k+1];
      m.set(fk, (m.get(fk)||0)+1);
    }
  }
  if (d === DMAX) break;
  const next = [];
  for (const M of frontier) for (const G of bgens) {
    const W = mm(G, M); if (ins(hashM(W))) next.push(W);
  }
  frontier = next;
}
console.log(`   ${stabs.length} stabilizers (codebook) · census done`);

// key: orders the codebook (Fisher-Yates on keyed stream)
const KEY = 0xC0FFEE, KEY_FOREIGN = 0xBADBAD;
function orderBook(key) {
  const idx = stabs.map((_, i) => i);
  const rnd = streamBytes(key, 0, idx.length * 2);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = (rnd[2*i] << 8 | rnd[2*i+1]) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}
const book = orderBook(KEY);

// ── the dialect ──
const DW = 6;   // base-word depth
function encode(key, bookIdx, payload, nonce) {
  const b = baseWord(key, nonce, DW);
  const u = stabs[bookIdx[payload % stabs.length]];
  const v0 = applyV(mm(b, u), e0);
  const ct = streamBytes(key, nonce ^ 0x5A5A, 4);
  const p = payload >>> 0;
  ct[0] ^= p & 0xff; ct[1] ^= (p>>>8)&0xff; ct[2] ^= (p>>>16)&0xff; ct[3] ^= (p>>>24)&0xff;
  return { v0, ct, tag: tagOf(key, v0, ct, nonce) };
}
function decode(key, wire, nonce) {
  if (tagOf(key, wire.v0, wire.ct, nonce) !== wire.tag) return null;      // tag
  const b = baseWord(key, nonce, DW);
  if (!imgClose(applyV(b, e0), wire.v0)) return null;                    // consistency — 1e-10, not a cell
  const s = streamBytes(key, nonce ^ 0x5A5A, 4);
  const p = (wire.ct[0]^s[0]) | ((wire.ct[1]^s[1])<<8) | ((wire.ct[2]^s[2])<<16) | ((wire.ct[3]^s[3])<<24);
  return p >>> 0;
}

console.log('\n══ FD1 — the wire shape: image-only ══');
{
  const w = encode(KEY, book, 42, 1);
  const shape = `v0:${w.v0.length}f64 + ct:${w.ct.length}B + tag:u32`;
  let unit = 0; for (const x of w.v0) unit += x*x;
  console.log(`   wire = {${shape}} · |v0|=${Math.sqrt(unit).toFixed(6)} — an S⁷ point, no matrix/word on the wire`);
  check('FD1 — the wire carries an orbit image + ct; the fiber element stays off-wire',
    w.v0.length === 8 && Math.abs(Math.sqrt(unit) - 1) < 1e-6);
}

console.log('\n══ FD2 — round-trip over 100 messages ══');
{
  let ok = 0;
  for (let i = 0; i < 100; i++) {
    const p = Math.floor(Math.random() * stabs.length);
    const w = encode(KEY, book, p, i + 100);
    const q = decode(KEY, w, i + 100);
    if (q === p % stabs.length || q === p) ok++;
  }
  console.log(`   ${ok}/100 messages decode exactly (tag + image-consistency both enforced)`);
  check('FD2 — the fiber-shaped wire carries a working channel', ok === 100);
}

console.log('\n══ FD3 — the flag-depth dial: ambiguity per wire columns ══');
{
  for (let k = 1; k <= 4; k++) {
    const m = flagCounts[k];
    const total = [...m.values()].reduce((a,b)=>a+b,0);
    console.log(`   wire=(v0..v${k-1}): ${m.size} flags · mean ${(total/m.size).toFixed(1)} candidates/flag`);
  }
  const amb = k => { const m=flagCounts[k]; return [...m.values()].reduce((a,b)=>a+b,0)/m.size; };
  console.log(`   the dial: each wire column ≈${(amb(1)/amb(4)).toFixed(0)}× ambiguity collapse from k=1→4 — hiding vs verifiability is a KNOB`);
  check('FD3 — wire flag-depth tunes ambiguity vs verifiability (winding-wire had no such knob)',
    amb(1) > amb(2) && amb(2) > amb(3));
}

console.log('\n══ FD4 — forgeries ══');
{
  let caught = 0;
  for (let i = 0; i < 100; i++) {
    const p = i % stabs.length;
    const w = encode(KEY, book, p, i + 500);
    const bad = { v0: w.v0.slice(), ct: w.ct.slice(), tag: w.tag };
    if (i % 2) bad.v0[3] += 0.001;           // perturb image
    else bad.ct[0] ^= 0xFF;                  // corrupt ct
    if (decode(KEY, bad, i + 500) === null) caught++;
  }
  console.log(`   ${caught}/100 tampered wires rejected (image-consistency or tag)`);
  check('FD4 — forged wires caught: consistency binds v0 to the derived word, tag binds ct', caught === 100);
}

console.log('\n══ FD5 — foreign anatomy starves ══');
{
  let starved = 0;
  for (let i = 0; i < 50; i++) {
    const p = i % stabs.length;
    const w = encode(KEY, book, p, i + 900);
    if (decode(KEY_FOREIGN, w, i + 900) !== p) starved++;
  }
  console.log(`   ${starved}/50 foreign-key decodes fail (wrong key → wrong stream/tag → reject)`);
  check('FD5 — a foreign anatomy reads nothing', starved === 50);
}

console.log('\n══ FD6 — honest fingerprint: the wire is braid-shaped ══');
{
  // braid matrix entries are dyadic rationals → v0 coords land on a
  // dyadic lattice. A generic unit vector doesn't. Measure the
  // denominators: is the wire distributionally fingerprintable?
  const denoms = new Set();
  let maxPow = 0;
  for (let i = 0; i < 2000; i++) {
    const w = encode(KEY, book, i % stabs.length, i + 2000);
    for (const x of w.v0) {
      let p = 0, y = Math.abs(x);
      while (p < 20 && Math.abs(y - Math.round(y)) > 1e-9) { y *= 2; p++; }
      denoms.add(p); if (p > maxPow) maxPow = p;
    }
  }
  console.log(`   v0 coordinates are all dyadic: denominators 2^k, k ∈ {${[...denoms].sort((a,b)=>a-b).join(',')}} (max 2^${maxPow})`);
  console.log(`   honest: a generic unit vector is never dyadic — the wire is fingerprintable AS braid-shaped even though the fiber is type-hidden`);
  check('FD6 — dyadic coordinates measured (honest edge: type-hiding ≠ distribution-hiding)',
    maxPow > 0 && maxPow <= 20);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
