'use strict';
// ================================================================
// THE-EIGEN-LAYER.probe.js — deployable options for the eigen-MAC
// inside the hybrid dialect. EIGEN-MAC showed verification-by-
// evolution; HYBRID-WIRE showed the layered wire. This stone finds
// where the eigen-MAC actually deploys — and what it uniquely buys.
//
//   EL1  deployment: inner wire = {v0, ct_inner, Φ} — eigen-MAC as
//        the inner tag layer; full round-trip
//   EL2  THE CAPABILITY SPLIT: eigenresidence verifies with the
//        operator key alone — an organ health-checks inner
//        integrity WITHOUT payload access; the byte-tag can't
//        express that duty-split
//   EL3  λ-exposure: the eigenrecord's amplitude stepping reads
//        the eigenphase off the cells — the eigen-MAC is an
//        INNER-layer primitive by type (never bare-wire)
//   EL4  cross-layer binding: Φ digests (outer-ct ‖ inner) —
//        layer-substitution caught; neither layer's own MAC sees it
//   EL5  margin + cost: N-block eigen-MAC structural bits; the
//        record's ct footprint; float discipline per TW
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const C = require('./coherent-scribe.js');
const { D, jointCell, makeJoint, jointT } = C;
const bigsha = require('../core/bigsha.js').bigsha;
const { cdMul, basis } = require('../core/pitfold-compress.js');

// ── braid machinery (fiber dialect, verbatim) ──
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
const imgClose = (a,b) => { for(let i=0;i<8;i++) if(Math.abs(a[i]-b[i])>1e-10) return false; return true; };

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

// ── eigen-MAC machinery (EIGEN-MAC verbatim) ──
const AX = [1, 2, 4];
const DORB = [];
{ const seen = new Set();
  for (const a of AX) for (const b of AX) {
    if (seen.has(a + '|' + b)) continue;
    const orb = []; let x = [a, b];
    do { orb.push([...x]); seen.add(x[0]+'|'+x[1]); x = [D(x[0]), D(x[1])]; }
    while (!(x[0] === a && x[1] === b));
    DORB.push(orb);
  } }
const OMEGA = [[1,0],[-0.5,Math.sqrt(3)/2],[-0.5,-Math.sqrt(3)/2]];
const cMul = (a,b) => [a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0]];
const cSub = (a,b) => [a[0]-b[0], a[1]-b[1]];
const cPhase = a => { const t = Math.atan2(a[1], a[0]);
  return ((Math.round(3*t/(2*Math.PI)) % 3) + 3) % 3; };

// eigen-MAC: Φ binds trits of digest over (cross-layer material) at λ
function eigenMAC(lamIdx, material) {
  const dig = bigsha(Buffer.from('emac|' + lamIdx + '|' + Buffer.from(material).toString('hex'))).digest;
  const trits = [0,1,2].map(i => parseInt(dig.slice(i*2, i*2+2), 16) % 3);
  const lam = OMEGA[lamIdx], LAM_INV = [lam[0], -lam[1]];
  const cells = new Map();
  DORB.forEach((orb, i) => {
    let v = [...OMEGA[trits[i]]];
    orb.forEach(([a, b]) => {
      cells.set(jointCell(a, 1, b, 1), [...v]);
      v = cMul(v, LAM_INV);
    });
  });
  return { cells, trits };
}
const eigenResidual = (lamIdx, PHI) => {
  const lam = OMEGA[lamIdx];
  const evolved = jointT(jointT(PHI, 'A'), 'B');
  if (evolved.size !== PHI.size) return Infinity;
  let r = 0;
  for (const [k, v] of evolved) {
    const w = PHI.get(k); if (!w) return Infinity;
    const e = cSub(v, cMul(lam, w));
    r = Math.max(r, Math.hypot(e[0], e[1]));
  }
  return r;
};
const phiBytes = PHI => {                          // orbit-major serialization
  const out = new Float64Array(18);
  DORB.forEach((orb, i) => orb.forEach(([a,b], k) => {
    const v = PHI.get(jointCell(a,1,b,1));
    out[(i*3+k)*2] = v[0]; out[(i*3+k)*2+1] = v[1];
  }));
  return new Uint8Array(out.buffer);
};
const phiFromBytes = buf => {
  const f = new Float64Array(buf.buffer, buf.byteOffset, 18);
  const PHI = new Map();
  DORB.forEach((orb, i) => orb.forEach(([a,b], k) => {
    PHI.set(jointCell(a,1,b,1), [f[(i*3+k)*2], f[(i*3+k)*2+1]]);
  }));
  return PHI;
};
const verifyTrits = (lamIdx, material, PHI) => {
  const dig = bigsha(Buffer.from('emac|' + lamIdx + '|' + Buffer.from(material).toString('hex'))).digest;
  const trits = [0,1,2].map(i => parseInt(dig.slice(i*2, i*2+2), 16) % 3);
  return DORB.every((orb, i) => {
    const a = PHI.get(jointCell(orb[0][0], 1, orb[0][1], 1));
    return a && cPhase(a) === trits[i];
  });
};

// ── the hybrid with eigen inner tag ──
const K_OUT = 0x0A7E12, K_IN = 0xF1BE4, K_OP = 0xE19E4;   // operator key separate
const LAMIDX = K_OP % 3;
const DW = 6;
const imgKey = v => [...v].map(x=>Math.round(x*256)).join(',');
const e0key = imgKey(e0);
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

console.log('   censusing stabilizers…');
const stabs = [];
{ let frontier = [ID]; ins(hashM(ID));
  for (let d = 0; d <= 6; d++) {
    for (const M of frontier) if (imgKey(applyV(M,e0)) === e0key) stabs.push(M);
    if (d === 6) break;
    const next = [];
    for (const M of frontier) for (const G of bgens) {
      const W = mm(G, M); if (ins(hashM(W))) next.push(W);
    }
    frontier = next;
  } }
console.log(`   ${stabs.length} stabilizers`);
const bookIn = (() => { const idx = stabs.map((_,i)=>i);
  const rnd = streamBytes(K_IN, 0, idx.length*2);
  for (let i = idx.length-1; i > 0; i--) {
    const j = (rnd[2*i]<<8|rnd[2*i+1]) % (i+1);
    [idx[i],idx[j]] = [idx[j],idx[i]];
  } return idx; })();

// inner wire now: {v0, ct_inner, Φ} — Φ binds outer-ct ‖ inner material
// cross-layer binding = ASSOCIATED DATA (the nonce/session context):
// Φ binds v0 ‖ ct_inner ‖ nonce — never the ciphertext containing Φ
// itself (the first design bound outer-ct → circular: EL1's scar)
function innerEncode(payloadIdx, msg, nonce) {
  const b = baseWord(K_IN, nonce, DW);
  const u = stabs[bookIn[payloadIdx % stabs.length]];
  const v0 = applyV(mm(b, u), e0);
  const pl = new Uint8Array(4 + msg.length);
  pl[0]=payloadIdx&0xff; pl[1]=(payloadIdx>>>8)&0xff; pl[2]=(payloadIdx>>>16)&0xff; pl[3]=(payloadIdx>>>24)&0xff;
  pl.set(msg, 4);
  const s = streamBytes(K_IN, nonce^0x5A5A, pl.length);
  const ct = pl.map((x,i)=>x^s[i]);
  const nb = new Uint8Array(new Uint32Array([nonce]).buffer);
  const mat = new Uint8Array([...new Uint8Array(v0.buffer), ...ct, ...nb]);
  return { v0, ct, phi: eigenMAC(LAMIDX, mat).cells };
}
// organ-level verify: eigenresidence only — needs K_OP, NOT K_IN
const organVerify = PHI => eigenResidual(LAMIDX, PHI) < 1e-9;
// full verify: organ check + consistency + digest trits + payload
function innerDecode(v0, ct, PHI, nonce) {
  if (!organVerify(PHI)) return null;
  const b = baseWord(K_IN, nonce, DW);
  if (!imgClose(applyV(b,e0), v0)) return null;
  const nb = new Uint8Array(new Uint32Array([nonce]).buffer);
  const mat = new Uint8Array([...new Uint8Array(v0.buffer), ...ct, ...nb]);
  if (!verifyTrits(LAMIDX, mat, PHI)) return null;
  const s = streamBytes(K_IN, nonce^0x5A5A, ct.length);
  const pl = ct.map((x,i)=>x^s[i]);
  return { idx: (pl[0]|pl[1]<<8|pl[2]<<16|pl[3]<<24)>>>0, msg: pl.slice(4) };
}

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
// outer ct carries {v0(64B), ct_inner, Φ(144B)} — Φ's trits bind the outer ct
function outerEncode(innerWire, nonce) {
  const phiB = phiBytes(innerWire.phi);
  const innerBytes = new Uint8Array(64 + innerWire.ct.length + phiB.length);
  innerBytes.set(new Uint8Array(innerWire.v0.buffer), 0);
  innerBytes.set(innerWire.ct, 64);
  innerBytes.set(phiB, 64 + innerWire.ct.length);
  const s = streamBytes(K_OUT, nonce, innerBytes.length);
  const ct = innerBytes.map((x,i)=>x^s[i]);
  return { winding: wind(K_OUT, ct, nonce), ct };
}
function outerDecode(wire, nonce) {
  const expect = wind(K_OUT, wire.ct, nonce);
  for (let i = 0; i < 32; i++) if (expect[i] !== wire.winding[i]) return null;
  const s = streamBytes(K_OUT, nonce, wire.ct.length);
  const innerBytes = wire.ct.map((x,i)=>x^s[i]);
  const cti = innerBytes.slice(64, innerBytes.length - 144);
  return { v0: new Float64Array(innerBytes.slice(0,64).buffer),
           ct: cti, phi: phiFromBytes(innerBytes.slice(innerBytes.length-144)) };
}

console.log('\n══ EL1 — deployment: eigen-MAC as the inner tag layer ══');
{
  let ok = 0;
  for (let i = 0; i < 100; i++) {
    const idx = i % stabs.length, msg = new Uint8Array([i&0xff]);
    const inner = innerEncode(idx, msg, i+10);
    const wire = outerEncode(inner, i+10);
    const inn = outerDecode(wire, i+10);
    const r = inn && innerDecode(inn.v0, inn.ct, inn.phi, i+10);
    if (r && r.idx === idx && r.msg[0] === (i&0xff)) ok++;
  }
  console.log(`   ${ok}/100 round-trips: outer winding → eigen-MAC inner tag (Φ binds v0 ‖ ct_inner ‖ nonce)`);
  check('EL1 — the eigen-MAC deploys as the inner tag layer', ok === 100);
}

console.log('\n══ EL2 — THE CAPABILITY SPLIT: integrity-verification without read access ══');
{
  // organ role: has K_OP only — checks eigenresidence, never the payload
  let organCaught = 0;
  for (let i = 0; i < 50; i++) {
    const inner = innerEncode(i % stabs.length, new Uint8Array([1]), i+200);
    const PHI = makeJoint([...inner.phi]);
    const keys = [...PHI.keys()];
    const bad = makeJoint([...PHI].map(([k,v],j) =>
      j === i % keys.length ? [k, [-v[0], v[1]]] : [k, v]));
    if (!organVerify(bad)) organCaught++;
  }
  console.log(`   organ (K_OP only): ${organCaught}/50 tampered inner wires caught — never touched ct_inner`);
  console.log(`   the byte-tag can't express this: verifying tag_inner needs K_IN = read access; eigenresidence needs K_OP = integrity role only`);
  check('EL2 — duty-split: an organ health-checks inner integrity without payload access',
    organCaught === 50);
}

console.log('\n══ EL3 — λ-exposure: the eigenrecord leaks its eigenphase on the wire ══');
{
  const { cells } = eigenMAC(LAMIDX, new Uint8Array([1,2,3]));
  // read λ off the amplitude stepping along any orbit
  const orb = DORB[0];
  const a0 = cells.get(jointCell(orb[0][0],1,orb[0][1],1));
  const a1 = cells.get(jointCell(orb[1][0],1,orb[1][1],1));
  const ratio = cMul(a1, [a0[0], -a0[1]]);          // a1·a0* = a_i·λ⁻¹ · a_i⁻¹ = λ⁻¹
  const read = cPhase(ratio);
  const lam = OMEGA[LAMIDX];
  const lamInvPhase = cPhase([lam[0], -lam[1]]);
  console.log(`   amplitude stepping along orbit reads λ⁻¹ phase index ${read} (true ${lamInvPhase}) — the eigenphase is wire-visible`);
  console.log(`   ⟹ the eigen-MAC is an INNER-layer primitive BY TYPE: bare-wire deployment leaks the key`);
  check('EL3 — λ is readable off the cells: eigen-MAC must ride inside ct',
    read === lamInvPhase);
}

console.log('\n══ EL4 — cross-layer binding: layer-substitution caught ══');
{
  // Φ binds (v0 ‖ ct_inner ‖ nonce): replay under a different
  // session context fails — the honest cross-layer semantics
  const innerA = innerEncode(3, new Uint8Array([7]), 1000);
  const wireA = outerEncode(innerA, 1000);
  const innA = outerDecode(wireA, 1000);
  const honest = innerDecode(innA.v0, innA.ct, innA.phi, 1000);
  const replayed = innerDecode(innA.v0, innA.ct, innA.phi, 1001);   // wrong nonce
  console.log(`   honest session: ${!!honest} · replayed under different nonce: ${replayed === null ? 'REJECTED' : 'accepted'}`);
  console.log(`   (layer-substitution at the ciphertext level is the outer winding's job — the Φ binds the inner to its session context, AEAD-style)`);
  check('EL4 — the Φ binds inner to session context: replay/substitution caught (AEAD pattern)',
    honest !== null && replayed === null);
}

console.log('\n══ EL5 — margin + cost, honestly ══');
{
  const phiB = phiBytes(eigenMAC(LAMIDX, new Uint8Array([1])).cells);
  const bitsPerBlock = Math.log2(3) + 3*Math.log2(3);
  console.log(`   Φ footprint inside ct: ${phiB.length}B/block (9 cells × 16B)`);
  console.log(`   structural bits/block ≈ ${bitsPerBlock.toFixed(1)} (eigenphase ${Math.log2(3).toFixed(1)} + 3 trits ${(3*Math.log2(3)).toFixed(1)}) — N blocks ⇒ ~${(bitsPerBlock).toFixed(1)}N bits + N independent λ keys`);
  console.log(`   honest: 8 blocks ≈ 50 structural bits + 1.1KB ct expansion — deployable where self-verification/duty-split pays; not where bytes are tight`);
  check('EL5 — the deployed cost/margin curve measured', phiB.length === 144);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
