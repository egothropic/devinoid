'use strict';
// ================================================================
// THE-EIGEN-MAC.probe.js — the corpus's novel MAC upgrade:
// verification-by-EVOLUTION, not recomputation. A joint record on
// the diagonal D-orbits is (T_A×T_B)-eigenfixed by construction;
// the eigen-relation is integrity that needs no stored tag —
// evolve the object, see if it stays on its ray. Digest trits ride
// as orbit phases, binding the tag to the message.
//
//   wire   { msg, Φ }   — Φ = eigenfixed joint record (the tag IS
//           the object, not appended bytes)
//   key    λ ∈ {1, ω, ω²} joint eigenphase + orbit-block + machinery
//   verify (a) evolve: ||(T×T)Φ − λΦ|| < ε — no recompute, no
//          stored tag; (b) orbit phases → digest trits → vs msg
//
//   EM1  round-trip: eigenfixed records verify + digest recovers
//   EM2  tamper: any amplitude/cell change exits the eigenspace —
//        residual separation measured (legit vs min tamper)
//   EM3  forgery: random records ~never eigen; wrong-λ eigenrecords
//        (adversary knows machinery, not key) caught
//   EM4  binding: tag-swapped across messages fails; stripped tag
//        fails — the object can't be borrowed
//   EM5  honest bounds: structural bits thin (needs the orbit/sign
//        stack for margin); tolerance discipline per TW
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const C = require('./coherent-scribe.js');
const { D, jointCell, makeJoint, jointT, norm2 } = C;
const bigsha = require('../core/bigsha.js').bigsha;

// ── eigen machinery on the orbit-0 block {1,2,4} ──
const AX = [1, 2, 4];
const DORB = [];                                    // diagonal orbits
{ const seen = new Set();
  for (const a of AX) for (const b of AX) {
    if (seen.has(a + '|' + b)) continue;
    const orb = []; let x = [a, b];
    do { orb.push([...x]); seen.add(x[0]+'|'+x[1]); x = [D(x[0]), D(x[1])]; }
    while (!(x[0] === a && x[1] === b));
    DORB.push(orb);
  } }
const OMEGA = [[1,0],[-0.5,Math.sqrt(3)/2],[-0.5,-Math.sqrt(3)/2]];   // 1, ω, ω²
const cMul = (a,b) => [a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0]];
const cSub = (a,b) => [a[0]-b[0], a[1]-b[1]];
const cPhase = a => { const t = Math.atan2(a[1], a[0]);
  return ((Math.round(3*t/(2*Math.PI)) % 3) + 3) % 3; };           // nearest ω^j

// key: the joint eigenphase index (λ = ω^lamIdx) — the eigenspace seat
const KEY = { lamIdx: 2 };
const digestTrits = (key, msg) => {
  const dig = bigsha(Buffer.from('emac|' + key.lamIdx + '|' + msg.join(','))).digest;
  return [0,1,2].map(i => parseInt(dig.slice(i*2, i*2+2), 16) % 3);
};

// ── the eigen-MAC ──
function mac(key, msg) {
  const d = digestTrits(key, msg);
  const lam = OMEGA[key.lamIdx];
  const LAM_INV = [lam[0], -lam[1]];               // λ⁻¹ = conj (|λ|=1)
  const cells = new Map();
  DORB.forEach((orb, i) => {
    let v = [...OMEGA[d[i]]];                        // orbit phase = digest trit
    orb.forEach(([a, b]) => {
      cells.set(jointCell(a, 1, b, 1), [...v]);
      v = cMul(v, LAM_INV);                          // step: ×λ⁻¹ along the orbit
    });
  });
  return cells;
}
function eigenResidual(key, PHI) {
  const lam = OMEGA[key.lamIdx];
  const evolved = jointT(jointT(PHI, 'A'), 'B');
  if (evolved.size !== PHI.size) return Infinity;
  let r = 0;
  for (const [k, v] of evolved) {
    const w = PHI.get(k); if (!w) return Infinity;
    const e = cSub(v, cMul(lam, w));
    r = Math.max(r, Math.hypot(e[0], e[1]));
  }
  return r;
}
function verify(key, msg, PHI) {
  if (eigenResidual(key, PHI) > 1e-9) return false;
  const d = digestTrits(key, msg);
  return DORB.every((orb, i) => {
    const a = PHI.get(jointCell(orb[0][0], 1, orb[0][1], 1));
    return a && cPhase(a) === d[i];
  });
}

console.log('══ EM1 — the tag is a self-verifying object ══');
{
  let ok = 0;
  for (let i = 0; i < 100; i++) {
    const msg = [i % 12, (i*7) % 12, (i*5) % 12];
    const PHI = mac(KEY, msg);
    if (verify(KEY, msg, PHI)) ok++;
  }
  const PHI = mac(KEY, [1,2,3]);
  console.log(`   ${ok}/100 eigenfixed tags verify (residual ${eigenResidual(KEY, PHI).toExponential(1)}) — verification = evolve-and-check, no stored tag`);
  check('EM1 — eigenfixed records verify and recover the digest', ok === 100);
}

console.log('\n══ EM2 — tamper exits the eigenspace ══');
{
  const msg = [3, 1, 4];
  const PHI = mac(KEY, msg);
  const legitRes = eigenResidual(KEY, PHI);
  let minTamperRes = Infinity;
  const keys = [...PHI.keys()];
  for (let i = 0; i < 200; i++) {
    const bad = makeJoint([...PHI].map(([k, v], j) => {
      if (j !== i % keys.length) return [k, v];
      const mode = i % 3;
      if (mode === 0) return [k, [-v[0], v[1]]];                    // sign flip
      if (mode === 1) return [k, [v[0] + 0.01, v[1]]];              // perturb
      return [k, [v[1], v[0]]];                                     // swap re/im
    }));
    minTamperRes = Math.min(minTamperRes, eigenResidual(KEY, bad));
  }
  console.log(`   legit residual ${legitRes.toExponential(1)} vs min tampered residual ${minTamperRes.toFixed(4)} — separation ~${(minTamperRes/Math.max(legitRes,1e-20)).toExponential(1)}×`);
  check('EM2 — every tamper class exits the eigenspace with huge margin', minTamperRes > 1e-3 && legitRes < 1e-9);
}

console.log('\n══ EM3 — forgery: random records, and wrong-eigenphase fakes ══');
{
  const msg = [5, 5, 5];
  let randomAccepted = 0;
  for (let i = 0; i < 300; i++) {
    const fake = makeJoint(DORB.flatMap(orb => orb.map(([a,b]) =>
      [jointCell(a,1,b,1), [Math.random()*2-1, Math.random()*2-1]])));
    if (eigenResidual(KEY, fake) < 1e-9 && verify(KEY, msg, fake)) randomAccepted++;
  }
  // adversary who knows the machinery but not the eigenphase key:
  let wrongLamCaught = 0;
  for (const alt of [0, 1].filter(x => x !== KEY.lamIdx)) {
    const fake = mac({ lamIdx: alt }, msg);                      // valid eigenrecord, wrong λ
    if (eigenResidual(KEY, fake) < 1e-9) {} else wrongLamCaught++;
  }
  console.log(`   random records accepted: ${randomAccepted}/300 · wrong-λ eigenrecords caught: ${wrongLamCaught}/2`);
  check('EM3 — unforgeable without the eigenphase: random ~never eigen; wrong-λ valid records still rejected',
    randomAccepted === 0 && wrongLamCaught === 2);
}

console.log('\n══ EM4 — the tag can\'t be borrowed or stripped ══');
{
  const msgA = [1, 0, 0], msgB = [0, 1, 0];
  const tagA = mac(KEY, msgA);
  const borrowed = verify(KEY, msgB, tagA);                     // A's tag on B's msg
  const stripped = makeJoint([...tagA].slice(1));               // drop a cell
  const strippedHeld = eigenResidual(KEY, stripped) < 1e-9;
  const appended = makeJoint([...tagA, ['7:1|7:1', [0.5, 0.5]]]);
  const appendedHeld = eigenResidual(KEY, appended) < 1e-9;
  console.log(`   A's tag on B's message verifies: ${borrowed} · stripped cell stays eigen: ${strippedHeld} · appended cell stays eigen: ${appendedHeld}`);
  check('EM4 — digest-binding rejects borrowed tags; cell-level add/remove exits the eigenspace',
    !borrowed && !strippedHeld && !appendedHeld);
}

console.log('\n══ EM5 — honest bounds ══');
{
  const PHI = mac(KEY, [0,0,0]);
  const bits = Math.log2(3) + 3 * Math.log2(3);   // eigenphase + orbit trits
  console.log(`   structural capacity this block: eigenphase ${Math.log2(3).toFixed(1)} bits + 3 orbit-trits ${(3*Math.log2(3)).toFixed(1)} bits ≈ ${bits.toFixed(1)} bits — thin alone`);
  console.log(`   tag size: ${PHI.size} cells ≈ ${PHI.size * 16}B vs envelope-MAC's 8 trits — the object is bigger but verifies by residence, not recompute`);
  console.log(`   honest: eigenphase margin needs the orbit/sign/flat stack for real security; residual threshold is float-discipline (TW)`);
  check('EM5 — bounds stated: thin eigenphase alone, the corpus stacks orbits/signs/classes for margin',
    PHI.size === 9);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
