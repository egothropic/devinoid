'use strict';
// ================================================================
// THE-HYBRID-WIRE.probe.js — a winding-shaped outer dialect carrying
// a fiber dialect inside. FIBER-DIALECT measured its honest edge:
// the image-wire is fingerprintable (v0 coords dyadic ≤2^3). The
// hybrid restores unrecognizability: the outer wire shows ONLY
// standard-dialect traffic {winding, ct}; the fiber wire lives
// inside ct, encrypted.
//
//   L0 wire        { winding(ct), ct }            — standard shape
//   L1 ct plain    { v0, ct_inner, tag_inner }     — the fiber wire
//   L2 ct_inner    { fiber index, message }        — payload tiers
//
//   HW1  the outer wire is winding-shaped: no S⁷ point, no f64
//        coords — byte-shape identical to standard traffic
//   HW2  two-layer round-trip: message + fiber index decode
//   HW3  layer independence: outer-key-only reaches v0 but starves
//        on the payload; inner-key-only can't unwrap the outer
//   HW4  tamper caught at both layers (winding + inner tag)
//   HW5  the dyadic fingerprint is encrypted away: the wire scan
//        finds no braid-image signature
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
  for (const x of v0) {                       // exact f64 bits, not rounded
    _dv.setFloat64(0, x);
    h = Math.imul(h ^ _dv.getUint32(0), 0x01000193);
    h = Math.imul(h ^ _dv.getUint32(4), 0x01000193);
  }
  for (const c of ct) h = Math.imul(h ^ c, 0x01000193);
  return h >>> 0;
};

// ── codebook: stabilizer census (smaller depth — the shape is the point) ──
console.log('   censusing stabilizers for the codebook…');
const DMAX = 6;
const stabs = [];
{ let frontier = [ID]; ins(hashM(ID));
  for (let d = 0; d <= DMAX; d++) {
    for (const M of frontier) if (imgKey(applyV(M,e0)) === e0key) stabs.push(M);
    if (d === DMAX) break;
    const next = [];
    for (const M of frontier) for (const G of bgens) {
      const W = mm(G, M); if (ins(hashM(W))) next.push(W);
    }
    frontier = next;
  } }
console.log(`   ${stabs.length} stabilizers (codebook)`);
const orderBook = key => {
  const idx = stabs.map((_,i)=>i);
  const rnd = streamBytes(key, 0, idx.length*2);
  for (let i = idx.length-1; i > 0; i--) {
    const j = (rnd[2*i]<<8|rnd[2*i+1]) % (i+1);
    [idx[i],idx[j]] = [idx[j],idx[i]];
  } return idx;
};

const K_OUT = 0x0A7E12, K_IN = 0xF1BE4;
const bookIn = orderBook(K_IN);
const DW = 6;

// ── inner: the fiber dialect (FIBER-DIALECT verbatim semantics) ──
function innerEncode(payloadIdx, msg, nonce) {
  const b = baseWord(K_IN, nonce, DW);
  const u = stabs[bookIn[payloadIdx % stabs.length]];
  const v0 = applyV(mm(b, u), e0);
  const pl = new Uint8Array(4 + msg.length);
  pl[0]=payloadIdx&0xff; pl[1]=(payloadIdx>>>8)&0xff; pl[2]=(payloadIdx>>>16)&0xff; pl[3]=(payloadIdx>>>24)&0xff;
  pl.set(msg, 4);
  const s = streamBytes(K_IN, nonce^0x5A5A, pl.length);
  const ct = pl.map((x,i)=>x^s[i]);
  const tag = tagOf(K_IN, v0, ct, nonce);
  return { v0, ct, tag };
}
function innerDecode(v0, ct, tag, nonce, key) {
  if (tagOf(key, v0, ct, nonce) !== tag) return null;
  const b = baseWord(key, nonce, DW);
  if (!imgClose(applyV(b,e0), v0)) return null;
  const s = streamBytes(key, nonce^0x5A5A, ct.length);
  const pl = ct.map((x,i)=>x^s[i]);
  return { idx: (pl[0]|pl[1]<<8|pl[2]<<16|pl[3]<<24)>>>0, msg: pl.slice(4) };
}

// ── outer: winding-shaped dialect ──
const wind = (key, ct, nonce) => {
  let h = key ^ nonce;
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    for (const c of ct) h = Math.imul(h ^ c, 0x01000193) >>> 0;
    out[i] = (h ^ (h >>> 16)) & 0xff;
    h = Math.imul(h ^ out[i], 0x9e3779b1) >>> 0;
  }
  return out;
};
function outerEncode(innerWire, nonce) {
  const innerBytes = new Uint8Array(64 + innerWire.ct.length + 4);
  innerBytes.set(new Uint8Array(innerWire.v0.buffer), 0);
  innerBytes.set(innerWire.ct, 64);
  innerBytes.set(new Uint8Array(new Uint32Array([innerWire.tag]).buffer), 64 + innerWire.ct.length);
  const s = streamBytes(K_OUT, nonce, innerBytes.length);
  const ct = innerBytes.map((x,i)=>x^s[i]);
  return { winding: wind(K_OUT, ct, nonce), ct };
}
function outerDecode(wire, nonce, keyOut) {
  const expect = wind(keyOut, wire.ct, nonce);                    // winding = outer MAC
  for (let i = 0; i < 32; i++) if (expect[i] !== wire.winding[i]) return null;
  const s = streamBytes(keyOut, nonce, wire.ct.length);
  const innerBytes = wire.ct.map((x,i)=>x^s[i]);
  return { v0: new Float64Array(innerBytes.slice(0,64).buffer),
           ct: innerBytes.slice(64, innerBytes.length-4),
           tag: new Uint32Array(innerBytes.slice(innerBytes.length-4).buffer)[0] };
}

console.log('\n══ HW1 — the outer wire is winding-shaped ══');
{
  const wire = outerEncode(innerEncode(7, new Uint8Array([1,2,3]), 1), 1);
  const shape = `winding:${wire.winding.length}B + ct:${wire.ct.length}B — two byte fields, no f64/S⁷ point on the wire`;
  console.log(`   wire = {${shape}}`);
  check('HW1 — the outer wire shows only standard-dialect shape (winding + ct bytes)',
    wire.winding.length === 32 && wire.ct.length === 64+7+4);
}

console.log('\n══ HW2 — two-layer round-trip ══');
{
  let ok = 0;
  for (let i = 0; i < 100; i++) {
    const idx = i % stabs.length, msg = new Uint8Array([i&0xff, 0xAB]);
    const wire = outerEncode(innerEncode(idx, msg, i+10), i+10);
    const inner = outerDecode(wire, i+10, K_OUT);
    const r = inner && innerDecode(inner.v0, inner.ct, inner.tag, i+10, K_IN);
    if (r && r.idx === idx && r.msg[0] === (i&0xff) && r.msg[1] === 0xAB) ok++;
  }
  console.log(`   ${ok}/100 messages: outer unwrap → inner consistency → payload + fiber index`);
  check('HW2 — the hybrid carries a working channel through both layers', ok === 100);
}

console.log('\n══ HW3 — layer independence ══');
{
  // outer-key-only adversary: unwraps outer, sees v0 + ct_inner — starved on payload
  let outOnly = 0;
  for (let i = 0; i < 50; i++) {
    const idx = i % stabs.length;
    const wire = outerEncode(innerEncode(idx, new Uint8Array([9]), i+300), i+300);
    const inner = outerDecode(wire, i+300, K_OUT);                 // has outer key
    const r = inner && innerDecode(inner.v0, inner.ct, inner.tag, i+300, 0xDEAD);  // not inner key
    if (r === null) outOnly++;
  }
  // inner-key-only adversary: sees raw outer ct — can't reach v0
  let inOnly = 0;
  for (let i = 0; i < 50; i++) {
    const wire = outerEncode(innerEncode(i % stabs.length, new Uint8Array([9]), i+400), i+400);
    const inner = outerDecode(wire, i+400, 0xDEAD);                // no outer key
    if (inner === null) inOnly++;
  }
  console.log(`   outer-key-only: ${outOnly}/50 starved at the inner layer (v0 visible, payload opaque)`);
  console.log(`   inner-key-only: ${inOnly}/50 can't even unwrap the outer (v0 unreachable)`);
  check('HW3 — the layers are independently keyed: either single compromise leaves the other intact',
    outOnly === 50 && inOnly === 50);
}

console.log('\n══ HW4 — tamper caught at both layers ══');
{
  let outerCaught = 0, innerCaught = 0;
  for (let i = 0; i < 50; i++) {
    const wire = outerEncode(innerEncode(i % stabs.length, new Uint8Array([1]), i+500), i+500);
    const w1 = { winding: wire.winding, ct: wire.ct.slice() };
    w1.ct[10] ^= 0xFF;                                            // corrupt outer ct
    const inn = outerDecode(w1, i+500, K_OUT);
    if (inn === null) outerCaught++;                              // winding rejects
    const inner = outerDecode(wire, i+500, K_OUT);
    const ct2 = inner.ct.slice(); ct2[0] ^= 0xFF;                 // corrupt inner ct
    if (innerDecode(inner.v0, ct2, inner.tag, i+500, K_IN) === null) innerCaught++;
  }
  console.log(`   outer-tamper: ${outerCaught}/50 rejected · inner-tamper: ${innerCaught}/50 rejected`);
  check('HW4 — corruption at either layer is caught', outerCaught === 50 && innerCaught === 50);
}

console.log('\n══ HW5 — the dyadic fingerprint is encrypted away ══');
{
  // scan the outer wire for dyadic-lattice f64 runs (FD6's fingerprint)
  function dyadicSig(buf) {
    let found = 0;
    for (let off = 0; off + 8 <= buf.length; off += 8) {
      const x = new Float64Array(buf.slice(off, off+8).buffer)[0];
      if (!isFinite(x) || Math.abs(x) > 2) continue;
      let y = Math.abs(x), p = 0;
      while (p < 20 && Math.abs(y - Math.round(y)) > 1e-9) { y *= 2; p++; }
      if (p > 0 && p <= 4 && Math.abs(x) > 1e-4) found++;
    }
    return found;
  }
  let raw = 0, wrapped = 0;
  for (let i = 0; i < 200; i++) {
    const inn = innerEncode(i % stabs.length, new Uint8Array([1]), i+600);
    const v0bytes = new Uint8Array(inn.v0.buffer);
    raw += dyadicSig(v0bytes);                                    // the naked fiber wire
    const wire = outerEncode(inn, i+600);
    wrapped += dyadicSig(wire.ct);                                // the hybrid wire
  }
  console.log(`   naked v0 wire: ${raw}/200 dyadic-flagged · hybrid wire ct: ${wrapped}/200 dyadic-flagged`);
  check('HW5 — the fingerprint is inside the ciphertext: outer wire carries no braid-image signature',
    raw > wrapped * 10);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
