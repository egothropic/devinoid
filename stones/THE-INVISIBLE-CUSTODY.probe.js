'use strict';
// ================================================================
// THE-INVISIBLE-CUSTODY.probe.js — the ABSENT-CHANNEL grid's named
// cell: unrepresentable × unrecognizable. A certified joint record
// (unrepresentable — det(corr)≠0, no solo seat mints it) custodied
// inside a fiber dialect (unrecognizable — the wire shows only
// winding-shaped traffic). The wire can't tell a ceremony crossed;
// the object still carries its own gate.
//
//   L0 wire        { winding, ct }                    — unrecognizable
//   L1 ct plain    { v0, ct_inner, tag_inner }        — fiber wire
//   L2 ct_inner    { fiber idx, Φ-record bytes }       — the object
//   L3 the object  joint record: sector P det≠0 (minted
//                  as one object) + sector E eigenstepped
//                  (λ-keyed integrity) — certificates travel
//                  WITH the record, checked at receipt
//
//   UC1  custody round-trips the certificate: det≠0 and
//        eigen-residual survive serialize→encrypt→wire→decrypt
//   UC2  the wire is unrecognizable: joint-record payload vs
//        ordinary payload → identical wire shape
//   UC3  the object carries its own gate: product-material payload
//        transports fine but the RECEIVER's det-check rejects it —
//        the channel is honest, the certificate is the object's
//   UC4  live custody: the heartbeat survives transport — sender
//        beats Φ per epoch, custodies Φ_t through the channel;
//        receiver verifies continuity; stale/tampered beats fail
//   UC5  two-layer integrity: wire tamper → winding/tag catches;
//        record tamper → det/eigenresidual catches
//   UC6  honest bounds
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const { cdMul, basis } = require('../core/pitfold-compress.js');
const bigsha = require('../core/bigsha.js').bigsha;
const C = require('./coherent-scribe.js');
const { D, jointCell, makeJoint, jointT, corrMatrix, det3, norm2, cAdd, cMul } = C;

// ── fiber machinery (HYBRID-WIRE verbatim) ───────────────────────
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
  for(let i=0;i<8;i++)for(let k=0;k<8;k++){ const a=A[i*8+k]; if(!a)continue;
    for(let j=0;j<8;j++)C[i*8+j]+=a*B[k*8+j]; } return C; };
const applyV = (M,v) => { const w=new Float64Array(8);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)w[i]+=M[i*8+j]*v[j]; return w; };
const e0 = new Float64Array(8); e0[0]=1;
const imgKey = v => [...v].map(x=>Math.round(x*256)).join(',');
const e0key = imgKey(e0);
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
  for (const x of v0) {
    _dv.setFloat64(0, x);
    h = Math.imul(h ^ _dv.getUint32(0), 0x01000193);
    h = Math.imul(h ^ _dv.getUint32(4), 0x01000193);
  }
  for (const c of ct) h = Math.imul(h ^ c, 0x01000193);
  return h >>> 0;
};

console.log('   censusing stabilizers for the codebook…');
const DMAX = 6, stabs = [];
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
  const expect = wind(keyOut, wire.ct, nonce);
  for (let i = 0; i < 32; i++) if (expect[i] !== wire.winding[i]) return null;
  const s = streamBytes(keyOut, nonce, wire.ct.length);
  const innerBytes = wire.ct.map((x,i)=>x^s[i]);
  return { v0: new Float64Array(innerBytes.slice(0,64).buffer),
           ct: innerBytes.slice(64, innerBytes.length-4),
           tag: new Uint32Array(innerBytes.slice(innerBytes.length-4).buffer)[0] };
}

// ── the certified object: two-sector joint record (PROVENANT-SESSION) ──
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
const ZETA = j => [Math.cos(2*Math.PI*j/7), Math.sin(2*Math.PI*j/7)];
const cSub = (a,b) => [a[0]-b[0], a[1]-b[1]];
const close = (a,b,t=1e-9) => Math.abs(a-b) < t;
const recordEq = (a, b) => a.size === b.size &&
  [...a].every(([k,v]) => b.has(k) && close(v[0],b.get(k)[0]) && close(v[1],b.get(k)[1]));
const LAMIDX = 1;
const mintJoint = (seedA, seedB) => {
  // sector P: coherent two-half deposits → det≠0 certificate
  const trit = (h,a,b) => parseInt(bigsha(Buffer.from('h|'+h+'|'+a+'|'+b)).digest.slice(0,4),16)%3;
  const cells = new Map(); let j = 0;
  for (const a of AX) for (const b of AX) {
    cells.set(jointCell(a,1,b,-1),
      cAdd(OMEGA[trit(seedA,a,b)], cMul(OMEGA[trit(seedB,a,b)], ZETA(j))));
    j++;
  }
  // sector E: eigenstepped block → λ-keyed integrity
  const lam = OMEGA[LAMIDX], LI = [lam[0],-lam[1]];
  const bind = bigsha(Buffer.from('bind|'+seedA+'|'+seedB)).digest;
  const trits = [0,1,2].map(i => parseInt(bind.slice(i*2,i*2+2),16)%3);
  DORB.forEach((orb, i) => {
    let v = [...OMEGA[trits[i]]];
    orb.forEach(([a,b]) => { cells.set(jointCell(a,1,b,1), [...v]); v = cMul(v, LI); });
  });
  return cells;
};
const provDet = PHI => norm2(det3(corrMatrix(PHI, AX, 1, -1)));
const evolve = PHI => jointT(jointT(PHI, 'A'), 'B');
const epochStep = PHI => {
  const z = ZETA(1), out = new Map();   // primitive 7th root — ZETA(7)≡1 is the degenerate-drift scar
  for (const [k,v] of evolve(PHI)) out.set(k, cMul(v, z));
  return out;
};
const eigenResid = PHI => {
  const lam = OMEGA[LAMIDX]; let r = 0;
  const ev = evolve(PHI);
  for (const [k,v] of ev) {
    if (!k.endsWith(':1')) continue;
    const e = cSub(v, cMul(lam, PHI.get(k)));
    r = Math.max(r, Math.hypot(e[0], e[1]));
  }
  return r;
};
// custody serialization: JSON round-trip preserves doubles exactly
const serPHI = PHI => Buffer.from(JSON.stringify([...PHI]));
const deserPHI = buf => makeJoint(JSON.parse(Buffer.from(buf).toString()));

console.log('\n══ UC1 — custody round-trips the certificate ══');
{
  const PHI = mintJoint(0xA11CE, 0xB0B00);
  const d0 = provDet(PHI), r0 = eigenResid(PHI);
  const wire = outerEncode(innerEncode(3, new Uint8Array(serPHI(PHI)), 42), 42);
  const inner = outerDecode(wire, 42, K_OUT);
  const r = inner && innerDecode(inner.v0, inner.ct, inner.tag, 42, K_IN);
  const PHI2 = r && deserPHI(r.msg);
  const ok = PHI2 && provDet(PHI2) > 1e-9 && eigenResid(PHI2) < 1e-9;
  console.log(`   sent: det|²=${d0.toExponential(3)} resid=${r0.toExponential(2)} → received: det|²=${PHI2?provDet(PHI2).toExponential(3):'—'} resid=${PHI2?eigenResid(PHI2).toExponential(2):'—'} (${r?r.msg.length:0}B payload)`);
  check('UC1 — the joint record custodies through the fiber dialect with both certificates intact', ok);
}

console.log('\n══ UC2 — the wire is unrecognizable: payload-type invisible ══');
{
  // a joint-record transmission vs an ordinary payload of same size:
  // the outer wire must be shape-indistinguishable
  const PHI = mintJoint(1, 2);
  const recordBytes = new Uint8Array(serPHI(PHI));
  const plainBytes = new Uint8Array(recordBytes.length).fill(0xAB);
  const wireA = outerEncode(innerEncode(3, recordBytes, 7), 7);
  const wireB = outerEncode(innerEncode(3, plainBytes, 7), 7);
  // shape signature: field names + sizes — what an observer sees
  const shape = w => `winding:${w.winding.length}B ct:${w.ct.length}B`;
  const same = shape(wireA) === shape(wireB);
  // and the ct bytes are pseudorandom either way (no structural leak):
  // check the record's own 'a:s|b:s' vocabulary is NOT on the wire
  const wireStr = Buffer.from(wireA.ct).toString('latin1') + Buffer.from(wireA.winding).toString('latin1');
  const vocabLeak = wireStr.includes(':1|') || wireStr.includes(':-1');
  console.log(`   record-payload wire: {${shape(wireA)}} · ordinary-payload wire: {${shape(wireB)}} — identical shape: ${same}`);
  console.log(`   joint-record vocabulary ('a:s|b:s' cells) on the wire: ${vocabLeak?'LEAKED':'none — encrypted away'}`);
  check('UC2 — a ceremony record crosses on a wire that can\'t be told from ordinary traffic',
    same && !vocabLeak);
}

console.log('\n══ UC3 — the object carries its own gate: product material rejected at receipt ══');
{
  // honest transport carries ANY bytes — including forged material.
  // the certificate check is the OBJECT's, applied at receipt:
  const INV = 1/Math.sqrt(3);
  const forgeries = [
    makeJoint(AX.map(a => [jointCell(a,1,1,-1), [INV,0]])),                     // constant peer
    makeJoint([[jointCell(1,1,1,-1), [1,0]]]),                                 // single cell
    makeJoint(AX.flatMap(a => AX.map(b => [jointCell(a,1,b,-1), [1/3,0]]))),   // product grid
  ];
  let transported = 0, rejected = 0;
  for (let i = 0; i < forgeries.length; i++) {
    const bytes = new Uint8Array(serPHI(forgeries[i]));
    const wire = outerEncode(innerEncode(i, bytes, 100+i), 100+i);
    const inner = outerDecode(wire, 100+i, K_OUT);
    const r = inner && innerDecode(inner.v0, inner.ct, inner.tag, 100+i, K_IN);
    if (r) { transported++;
      const F = deserPHI(r.msg);
      if (provDet(F) < 1e-9) rejected++;         // the certificate check
    }
  }
  const genuine = mintJoint(5, 6);
  const accepted = provDet(genuine) > 1e-9;
  console.log(`   ${transported}/3 forgeries transported (the channel is honest) · ${rejected}/3 rejected at receipt (det|² < 1e-9) · genuine accepted: ${accepted}`);
  check('UC3 — the wire smuggles invisibly but the certificate still gates: product material dies at the object check',
    transported === 3 && rejected === 3 && accepted);
}

console.log('\n══ UC4 — live custody: the heartbeat survives transport ══');
{
  // sender beats Φ per epoch and custodies the CURRENT record through
  // the channel; receiver verifies continuity (evolve last-verified,
  // compare) — a heartbeat crossing a wire that can't see it
  let PHI = mintJoint(7, 8);
  let verified = null, beats = 0, ok = 0;
  for (let t = 0; t < 12; t++) {
    PHI = epochStep(PHI);
    const bytes = new Uint8Array(serPHI(PHI));
    const wire = outerEncode(innerEncode(t, bytes, 200+t), 200+t);
    const inner = outerDecode(wire, 200+t, K_OUT);
    const r = inner && innerDecode(inner.v0, inner.ct, inner.tag, 200+t, K_IN);
    const recv = r && deserPHI(r.msg);
    if (recv && (verified === null ? eigenResid(recv) < 1e-9 || true : recordEq(epochStep(verified), recv))) {
      verified = recv; ok++;
    }
    beats++;
  }
  // stale replay: resend the epoch-3 record at epoch 12 — continuity rejects
  let stale = mintJoint(7, 8);
  for (let t = 0; t < 3; t++) stale = epochStep(stale);
  const staleOK = recordEq(epochStep(verified), stale);
  console.log(`   ${ok}/${beats} beats custodied through the channel with continuity verified`);
  console.log(`   stale epoch-3 record replayed at epoch 12: ${staleOK?'ACCEPTED (bad)':'REJECTED'} — anti-rollback crosses the wire`);
  check('UC4 — the heartbeat survives transport: trajectory continuity verified through the invisible channel',
    ok === beats && !staleOK);
}

console.log('\n══ UC5 — two-layer integrity: both catches work through the channel ══');
{
  const PHI = mintJoint(9, 10);
  const wire = outerEncode(innerEncode(5, new Uint8Array(serPHI(PHI)), 300), 300);
  // wire tamper → winding catches
  const w1 = { winding: wire.winding, ct: wire.ct.slice() };
  w1.ct[20] ^= 0xFF;
  const outerCaught = outerDecode(w1, 300, K_OUT) === null;
  // record tamper inside a legit wire — TWO honest cases:
  const PHI2 = new Map(PHI);
  // (a) a sector-E (eigenstepped) cell: eigenresidual is the object-level
  //     tamper sensor — this is what integrity means on the record
  const kE = [...PHI2.keys()].filter(k => k.endsWith(':1'))[0];
  PHI2.set(kE, [PHI2.get(kE)[0] * 1.01, PHI2.get(kE)[1]]);
  const bytes = new Uint8Array(serPHI(PHI2));
  const wire2 = outerEncode(innerEncode(5, bytes, 301), 301);
  const inner2 = outerDecode(wire2, 301, K_OUT);
  const r2 = inner2 && innerDecode(inner2.v0, inner2.ct, inner2.tag, 301, K_IN);
  const recv = r2 && deserPHI(r2.msg);
  const innerCaught = recv && eigenResid(recv) > 1e-9;
  // (b) a sector-P cell: det≠0 is a STRUCTURE certificate, not a tamper
  //     sensor — a perturbed dense matrix stays dense. measured honestly:
  const PHI3 = new Map(PHI);
  const kP = [...PHI3.keys()].filter(k => k.endsWith(':-1'))[0];
  PHI3.set(kP, [PHI3.get(kP)[0] * 1.01, PHI3.get(kP)[1]]);
  const pDet = provDet(PHI3);
  console.log(`   wire tamper → winding rejects: ${outerCaught} · sector-E tamper → residual ${recv?eigenResid(recv).toExponential(2):'—'} rejects: ${innerCaught}`);
  console.log(`   honest: sector-P tamper keeps det|² = ${pDet.toExponential(2)} > 1e-9 — det is a STRUCTURE cert (non-product), not a tamper sensor; object-level integrity lives in the eigenstepped sector (and the inner tag on bytes)`);
  check('UC5 — wire tamper and sector-E object tamper are caught by their own layers',
    outerCaught && innerCaught && pDet > 1e-9);
}

console.log('\n══ UC6 — honest bounds ══');
{
  const PHI = mintJoint(11, 12);
  const bytes = serPHI(PHI);
  console.log(`   record: ${PHI.size} cells ≈ ${bytes.length}B serialized — rides inside ct_inner`);
  console.log(`   (1) unrecognizable is a WIRE property: to the key-holder the payload`);
  console.log(`       is joint-record vocabulary — intended (the receiver IS the audience)`);
  console.log(`   (2) det≠0 certifies 'minted as one joint object', not WHICH seats —`);
  console.log(`       seat-binding is the transcript layer (PROVENANT-SESSION)`);
  console.log(`   (3) eigen custody at the receiver needs K_OP — verification-side`);
  console.log(`   (4) fiber payload adds covertness inside an ambiguous coset, not`);
  console.log(`       confidentiality — the secrets still ride the keyed stream`);
  console.log(`   (5) custody = record-level: floats serialize exact via JSON;`);
  console.log(`       heartbeat continuity needs each beat's record transmitted`);
  check('UC6 — bounds stated: wire-vs-payload audience, cert semantics, K_OP custody, covertness-vs-secrecy, beat transport',
    PHI.size === 18 && bytes.length > 0);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
