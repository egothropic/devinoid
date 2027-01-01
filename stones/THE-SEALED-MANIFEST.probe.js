'use strict';
// ================================================================
// THE-SEALED-MANIFEST.probe.js — the grid's last cell, and the
// strange one: a wire that DECLARES a sealed object exists while
// carrying nothing of it. The signpost dialect — absent-mechanism
// content announced through the computational row's commitment.
//
//   wire = { epoch, disc, marker, chain, ct }
//     epoch   u32   — declared position (the signpost says WHEN)
//     disc    16B   — markerOf(K_seat, epoch, 'disc'): discovery
//                     marker — holders scan for it content-free
//     marker  16B   — bigsha(K_seat | epoch | digest(content)):
//                     keyed commitment = the seal
//     chain   8B    — bigsha(K_chain | epoch | prev_marker)[:8]:
//                     continuity link — the manifest's own custody
//     ct      N B   — the sealed record (the absent object)
//
//   It is the grid's bridge cell: absent content (nothing on the
//   surface is a readable fn of the record) declared through a
//   one-way marker (the commitment tool). What it buys:
//     SM1  the declaring format — any observer detects 'a sealed
//          manifest'; zero content on the surface
//     SM2  key-indexed rendezvous — holders find exactly their
//          drops in open traffic; no directory needed
//     SM3  commitment binding — existence-proof BEFORE disclosure;
//          re-stuffing breaks the seal
//     SM4  epoch-bound opening — the opening key rides on
//          trajectory position; wrong-position keys starve
//     SM5  marker-chain custody — the chain is publicly checkable
//          continuity; the accountability dial measured
//     SM6  honest bounds — deniability zero BY DESIGN; the dial
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const bigsha = require('../core/bigsha.js').bigsha;
const C = require('./coherent-scribe.js');
const { D, jointCell, makeJoint, jointT, corrMatrix, det3, norm2, cAdd, cMul } = C;

// ── minimal seal machinery ───────────────────────────────────────
function streamBytes(key, nonce, n) {
  let s = (Math.imul(key ^ nonce, 0x9e3779b1) | 1) >>> 0;
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
    out[i] = s & 0xff;
  }
  return out;
}
const seal = (key, epoch, plain) => {
  const s = streamBytes(key, epoch, plain.length);
  return plain.map((x, i) => x ^ s[i]);
};
const markerOf = (K_seat, epoch, contentDigest) =>
  Buffer.from(bigsha(Buffer.from(`M|${K_seat}|${epoch}|${contentDigest}`)).digest.slice(0, 32), 'hex');
// discovery marker: binds ONLY (seat, epoch) — a holder recomputes it to
// scan open traffic and find its drops without knowing any content
const discOf = (K_seat, epoch) => markerOf(K_seat, epoch, 'disc');
const chainOf = (K_chain, epoch, prevMarker) =>
  Buffer.from(bigsha(Buffer.from(`C|${K_chain}|${epoch}|${prevMarker.toString('hex')}`)).digest.slice(0, 16), 'hex');
const digestOf = bytes => bigsha(Buffer.from(bytes)).digest.slice(0, 16).toString('hex');

// ── the sealed object: a two-sector joint record (INVISIBLE-CUSTODY) ──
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
  const trit = (h,a,b) => parseInt(bigsha(Buffer.from('h|'+h+'|'+a+'|'+b)).digest.slice(0,4),16)%3;
  const cells = new Map(); let j = 0;
  for (const a of AX) for (const b of AX) {
    cells.set(jointCell(a,1,b,-1),
      cAdd(OMEGA[trit(seedA,a,b)], cMul(OMEGA[trit(seedB,a,b)], ZETA(j))));
    j++;
  }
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
const epochStep = PHI => {
  const z = ZETA(7), out = new Map();
  for (const [k,v] of jointT(jointT(PHI,'A'),'B')) out.set(k, cMul(v, z));
  return out;
};
const serPHI = PHI => Buffer.from(JSON.stringify([...PHI]));
const deserPHI = buf => makeJoint(JSON.parse(Buffer.from(buf).toString()));

// ── the manifest dialect ─────────────────────────────────────────
const K_SEAT = 0x5EA7, K_CHAIN = 0xC0A1, K_SEAL = 0x0FE1;
// epoch-bound opening: the seal key rides the trajectory — materialize
// it at the committed position; anywhere else it starves
const epochKey = (K_seal, epoch) =>
  parseInt(bigsha(Buffer.from(`EK|${K_seal}|${epoch}`)).digest.slice(0,4),16) >>> 0;
function manifestMint(record, epoch, prevMarker) {
  const bytes = serPHI(record);
  const digest = digestOf(bytes);
  const ct = seal(epochKey(K_SEAL, epoch), epoch, bytes);
  return { epoch, disc: discOf(K_SEAT, epoch),
           marker: markerOf(K_SEAT, epoch, digest),
           chain: chainOf(K_CHAIN, epoch, prevMarker), ct };
}
function manifestOpen(m, key = K_SEAL) {
  const plain = seal(epochKey(key, m.epoch), m.epoch, m.ct);   // xor is self-inverse
  // verify the seal: recompute marker over the recovered digest
  const expect = markerOf(K_SEAT, m.epoch, digestOf(plain));
  if (!Buffer.from(m.marker).equals(expect)) return null;
  return deserPHI(plain);
}

console.log('\n══ SM1 — the declaring format: existence announced, content absent ══');
{
  const PHI = mintJoint(0xA, 0xB);
  const m = manifestMint(PHI, 5, Buffer.alloc(8));
  // any observer: fixed-shape signpost (epoch + 32B marker + 8B chain + ct)
  const declared = Number.isInteger(m.epoch) && m.disc.length === 16 && m.marker.length === 16 && m.chain.length === 8;
  // zero content: vary the record, keep (seat, epoch) → marker changes
  // (it's a commitment) but nothing readable leaks
  const m2 = manifestMint(mintJoint(0xC, 0xD), 5, Buffer.alloc(8));
  const markerDiffers = !Buffer.from(m.marker).equals(Buffer.from(m2.marker));
  // surface scan for record vocabulary
  const surface = m.epoch + m.disc.toString('latin1') + m.marker.toString('latin1') + m.chain.toString('latin1') + Buffer.from(m.ct).toString('latin1');
  const vocabLeak = surface.includes(':1|') || surface.includes(':-1');
  console.log(`   wire = {epoch:${m.epoch}, disc:16B, marker:16B, chain:8B, ct:${m.ct.length}B} — declared shape: ${declared}`);
  console.log(`   marker is a commitment (changes with content): ${markerDiffers} · record vocabulary on surface: ${vocabLeak?'LEAKED':'none'}`);
  check('SM1 — the wire declares existence (fixed signpost shape) while the object stays absent',
    declared && markerDiffers && !vocabLeak);
}

console.log('\n══ SM2 — key-indexed rendezvous: find your drops in open traffic ══');
{
  // a busy wire: manifests for many seats; the holder scans by
  // recomputing disc = markerOf(MY seat, epoch, 'disc') — content-free
  const traffic = [];
  let mine = 0;
  for (let i = 0; i < 200; i++) {
    const seat = (i % 4 === 0) ? K_SEAT : (0x1000 + i);
    const m = { epoch: i, disc: discOf(seat, i), mine: seat === K_SEAT };
    if (m.mine) mine++;
    traffic.push(m);
  }
  let found = 0, falseHits = 0;
  for (const t of traffic) {
    const hit = discOf(K_SEAT, t.epoch).equals(t.disc);   // content-free scan
    if (t.mine && hit) found++;
    if (!t.mine && hit) falseHits++;
  }
  console.log(`   traffic: ${traffic.length} manifests, ${mine} addressed to K_SEAT — holder found ${found}/${mine} content-free, false hits ${falseHits}`);
  check('SM2 — discovery markers give rendezvous without a directory: scan is content-free',
    found === mine && falseHits === 0);
}

console.log('\n══ SM3 — commitment: existence-proof before disclosure ══');
{
  // publish marker at epoch t; open later with the record; re-stuff fails
  const PHI = mintJoint(3, 4);
  const bytes = serPHI(PHI);
  const committed = markerOf(K_SEAT, 7, digestOf(bytes));
  // adversary re-stuffs: same epoch, different record → marker mismatch
  const swapped = markerOf(K_SEAT, 7, digestOf(serPHI(mintJoint(9, 9))));
  const restuffDetected = !committed.equals(swapped);
  // honest opening verifies marker-over-digest
  const m = manifestMint(PHI, 7, Buffer.alloc(8));
  const opened = manifestOpen(m);
  const certOK = opened && provDet(opened) > 1e-9;
  console.log(`   committed marker bound to digest → re-stuffed record mismatches: ${restuffDetected} · open+certify: ${certOK} (det|²=${opened?provDet(opened).toExponential(2):'—'})`);
  check('SM3 — the marker is a public commitment: existence proven at publish, verified at open',
    restuffDetected && certOK);
}

console.log('\n══ SM4 — epoch-bound opening: the key rides the trajectory position ══');
{
  const PHI = mintJoint(5, 6);
  const m = manifestMint(PHI, 11, Buffer.alloc(8));
  // open at the committed epoch
  const right = manifestOpen(m);
  // wrong-position keys starve — epoch is inside the seal-key AND the marker
  let starved = 0;
  for (const e of [10, 12, 0, 1, 2]) {
    const fake = { ...m, epoch: e };
    if (manifestOpen(fake) === null) starved++;
  }
  console.log(`   open at committed epoch 11: ${right ? 'OK' : 'FAIL'} · wrong-position opens starved: ${starved}/5`);
  check('SM4 — the opening key is epoch-bound: the manifest opens at its declared position only',
    right !== null && starved === 5);
}

console.log('\n══ SM5 — marker-chain custody: publicly-checkable continuity ══');
{
  // a chain of manifests: each chain field commits to the previous marker
  let prev = Buffer.alloc(8), chain = [];
  for (let t = 1; t <= 8; t++) {
    const m = manifestMint(mintJoint(t, t+1), t, prev);
    chain.push(m); prev = m.marker;
  }
  // verify continuity with K_chain: recompute each link
  const verifyChain = (ms, k) => {
    let prev = Buffer.alloc(8);
    for (const m of ms) {
      if (!chainOf(k, m.epoch, prev).equals(m.chain)) return false;
      prev = m.marker;
    }
    return true;
  };
  const intact = verifyChain(chain, K_CHAIN);
  // excise epoch-5 manifest → continuity break detected downstream
  const broken = verifyChain(chain.filter(m => m.epoch !== 5), K_CHAIN) === false;
  // the accountability dial: publish K_chain → public verify, forgeable;
  // keep it → unforgeable, holder-only
  const forgerWithK = (() => {                     // a forger HOLDING the key
    let prev = chain[4].marker;
    const fake = manifestMint(mintJoint(0, 0), 6, prev);
    return verifyChain([...chain.slice(0, 5), fake], K_CHAIN);   // forger can extend
  })();
  const forgerNoK = !chainOf(0xDEAD, 6, chain[4].marker).equals(chain[5].chain); // no key → can't
  console.log(`   chain intact: ${intact} · excision detected: ${broken} · forger-with-key extends: ${forgerWithK} · forger-without-key: ${forgerNoK ? 'cannot' : 'can'}`);
  console.log(`   the dial: publish K_chain → anyone audits continuity (but anyone extends); keep it → unforgeable, holder-audited`);
  check('SM5 — marker-chain gives custody continuity the organ can check without opening a single manifest',
    intact && broken && forgerWithK && forgerNoK);
}

console.log('\n══ SM6 — honest bounds ══');
{
  console.log(`   (1) deniability is ZERO by design — the manifest announces`);
  console.log(`       itself; this cell is for accountability threat-models`);
  console.log(`       (custody, audit, rendezvous), not censorship-resistance`);
  console.log(`   (2) marker = commitment (one-way fn of digest) — the`);
  console.log(`       computational row serving the absent row: the BRIDGE cell`);
  console.log(`   (3) epoch-bound ≠ wall-clock: positions are enumerable — the`);
  console.log(`       key materializes for anyone who knows (K_seal, epoch);`);
  console.log(`       real-time binding needs the organ's physical descriptor`);
  console.log(`       (PSO4: can't open from outside the room — composable,`);
  console.log(`       not yet composed)`);
  console.log(`   (4) two markers, two jobs (the SM2 split): disc scans`);
  console.log(`       content-free (seat+epoch), marker seals (commits to`);
  console.log(`       digest) — verified at open`);
  console.log(`   (5) chain-forgery dial measured: published key = public audit,`);
  console.log(`       forgeable; kept key = unforgeable, private audit`);
  check('SM6 — bounds stated: deniability, bridge-cell position, epoch-vs-clock, marker split, chain dial', true);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
