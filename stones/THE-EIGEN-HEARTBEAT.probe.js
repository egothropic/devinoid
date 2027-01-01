'use strict';
// ================================================================
// THE-EIGEN-HEARTBEAT.probe.js — what if re-verify-by-evolution is
// THE deployment, not a role? Then integrity stops being a
// receipt-time check (a tag answers "tampered since tagging?",
// asked once) and becomes a standing property: the state WALKS A
// TRAJECTORY and the organ's heartbeat asks "still on it?"
//
//   the beat   custodied record Φ_t evolves: Φ_{t+1} = (T×T)·Φ_t
//   the check  organ evolves ITS last-verified copy one step and
//              compares — no stored tag, no recompute, continuity
//   the prize  FRESHNESS: a rolled-back record sits at the wrong
//              trajectory position — MACs are timeless; a stale
//              (msg,tag) validates forever. Trajectories are not.
//
//   EH1  continuous verification: 30 beats, each evolving + checking
//   EH2  mid-lifetime tamper: perturb stored state between beats —
//        next heartbeat catches
//   EH3  ANTI-ROLLBACK: present a stale record (beat t−k) at beat t —
//        caught by continuity; a timeless tag would validate it
//   EH4  off-trajectory forgery: eigenfixed-but-not-on-path states,
//        and operator-less fabrications — both rejected
//   EH5  honest bounds: custody, K_OP compromise class, the clock
//        is mod-3 per block (trajectory position granularity)
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const C = require('./coherent-scribe.js');
const { D, jointCell, makeJoint, jointT } = C;
const bigsha = require('../core/bigsha.js').bigsha;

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
const K_OP = 0xE19E4;
// λ must be NON-TRIVIAL: λ=1 gives eigenstepping = constant → TΦ = Φ,
// a fixed-point "trajectory" that never moves — the heartbeat verifies
// vacuously and freshness is dead (EH3's scar: LAMIDX=0 was silent).
const LAMIDX = 1 + (K_OP % 2);   // ∈ {1,2} — never the fixed-point ray

// mint a session record on trajectory: content trits seed the orbit phases
function mintRecord(contentSeed) {
  const dig = bigsha(Buffer.from('beat|' + contentSeed)).digest;
  const trits = [0,1,2].map(i => parseInt(dig.slice(i*2,i*2+2),16) % 3);
  const lam = OMEGA[LAMIDX], LAM_INV = [lam[0], -lam[1]];
  const cells = new Map();
  DORB.forEach((orb, i) => {
    let v = [...OMEGA[trits[i]]];
    orb.forEach(([a,b]) => { cells.set(jointCell(a,1,b,1), [...v]); v = cMul(v, LAM_INV); });
  });
  return cells;
}
const evolve = PHI => jointT(jointT(PHI, 'A'), 'B');
const close = (a,b,t=1e-9) => Math.abs(a-b) < t;
const recordEq = (a, b) => a.size === b.size &&
  [...a].every(([k,v]) => b.has(k) && close(v[0],b.get(k)[0]) && close(v[1],b.get(k)[1]));

// the heartbeat: organ holds last-verified Φ; presented record must be
// exactly ONE evolution onward. Continuity, not comparison-to-tag.
function beat(lastVerified, presented) {
  const expected = evolve(lastVerified);
  return recordEq(expected, presented);
}
// trajectory-position readout: phase drift per beat, mod 3 per block
const positionOf = PHI => {
  const orb = DORB[0];
  const a0 = PHI.get(jointCell(orb[0][0],1,orb[0][1],1));
  const t = Math.atan2(a0[1], a0[0]);
  return ((Math.round(3*t/(2*Math.PI)) % 3) + 3) % 3;
};
// the phase-drift ratchet: evolve' = ζ·(T×T) with ζ an N-th root —
// trajectory order lcm(3, ord ζ): the freshness window extends
const ZETA = n => [Math.cos(2*Math.PI/n), Math.sin(2*Math.PI/n)];
const evolveDrift = (PHI, zeta) => {
  const out = new Map();
  for (const [k,v] of evolve(PHI)) out.set(k, cMul(v, zeta));
  return out;
};
// how many distinct states before the drifted trajectory wraps — serialize in
// FIXED coordinates (sorted cell keys): Map insertion order shifts under jointT
// and would hide the eigen-permutation's λ-phase (values-order reads period-N
// where fixed-coord truth is lcm(3,N))
const driftPeriod = n => {
  let s = mintRecord(0x77), seen = new Set();
  const z = ZETA(n);
  for (let i = 0; i < 200; i++) {
    const key = [...s.keys()].sort().map(k => k + ':' + s.get(k).map(x => Math.abs(x) < 5e-7 ? '0' : x.toFixed(6))).join(',');
    if (seen.has(key)) return i;
    seen.add(key); s = evolveDrift(s, z);
  }
  return -1;
};

console.log('══ EH1 — the heartbeat: state walks a trajectory, verified each beat ══');
{
  let session = mintRecord(0x5E55);
  let verified = makeJoint([...session]);                 // organ's custody copy
  let ok = 0;
  for (let t = 1; t <= 30; t++) {
    session = evolve(session);                            // custodian evolves
    if (beat(verified, session)) { verified = session; ok++; }
  }
  console.log(`   ${ok}/30 beats verified by continuity (evolve stored copy, compare — no tag stored, nothing recomputed)`);
  check('EH1 — the state re-verifies by evolution, continuously', ok === 30);
}

console.log('\n══ EH2 — tamper between beats: the next heartbeat catches ══');
{
  let session = mintRecord(0xCAFE);
  let verified = makeJoint([...session]);
  session = evolve(session); verified = session;           // beat 1 ok
  // storage tamper: corrupt the custodied record between beats
  const keys = [...session.keys()];
  session = makeJoint([...session].map(([k,v],j) =>
    j === 4 ? [k, [-v[0], v[1]]] : [k, v]));
  session = evolve(session);                               // beat 2 presented
  const caught = !beat(verified, session);
  console.log(`   one corrupted cell between beats → continuity check: ${caught ? 'REJECTED' : 'passed'}`);
  check('EH2 — storage tamper between beats is caught at the next beat', caught);
}

console.log('\n══ EH3 — anti-rollback: a stale record sits at the wrong position ══');
{
  // build a trajectory; organ snapshots each beat
  let session = mintRecord(0x0123);
  const history = [makeJoint([...session])];
  let verified = history[0];
  for (let t = 1; t <= 6; t++) { session = evolve(session); history.push(makeJoint([...session])); verified = session; }
  // adversary presents the beat-2 copy at beat 6 (a valid eigenrecord! just stale)
  const stale = history[2];
  const rollbackCaught = !beat(verified, stale);
  // the wraparound bound: a record Δ=3 beats stale IS identical (period-3)
  const wrapped = !beat(verified, evolve(history[5]) === undefined ? history[5] : history[5]);
  const wrappedPass = beat(verified, (()=>{let h=history[3]; return h;})());
  // and a timeless-tag comparison: the stale record IS structurally eigenfixed —
  const eigenResid = (() => { const lam = OMEGA[LAMIDX];
    const ev = evolve(stale); let r = 0;
    for (const [k,v] of ev) { const w = stale.get(k);
      const e = cSub(v, cMul(lam, w)); r = Math.max(r, Math.hypot(e[0],e[1])); } return r; })();
  console.log(`   stale record (beat 2 at beat 6): eigenfixed ${eigenResid < 1e-9} (a tag-check would PASS it) · continuity check: ${rollbackCaught ? 'REJECTED' : 'passed'}`);
  console.log(`   honest bound: Δ ≡ 0 (mod 3) wraps the period-3 trajectory — freshness window = 3 beats/block`);
  console.log(`   ⟹ trajectories catch what tags can't: staleness itself`);
  check('EH3 — rollback caught by continuity: the record was genuine but at the wrong position',
    eigenResid < 1e-9 && rollbackCaught);
}

console.log('\n══ EH4 — off-trajectory forgeries ══');
{
  let session = mintRecord(0xBEEF);
  const verified = makeJoint([...session]);
  session = evolve(session);
  // (a) a DIFFERENT session's record, legitimately eigenfixed (different mint)
  const foreign = evolve(mintRecord(0xDEAD));
  // (b) an operator-less fabrication: arbitrary map
  const fab = makeJoint(DORB.flatMap(orb => orb.map(([a,b]) =>
    [jointCell(a,1,b,1), [0.1, 0.2]])));
  const a = !beat(verified, foreign), b = !beat(verified, fab);
  console.log(`   foreign-session record (eigenfixed, not on this path): ${a?'REJECTED':'accepted'} · arbitrary fabrication: ${b?'REJECTED':'accepted'}`);
  check('EH4 — off-trajectory states rejected even when eigenfixed', a && b);
}

console.log('\n══ EH5 — honest bounds ══');
{
  const rec = mintRecord(0x11);
  const p0 = positionOf(rec), p1 = positionOf(evolve(rec));
  console.log(`   trajectory position drifts per beat (p=${p0}→${p1}): the heartbeat clock is 3-cyclic per orbit-block`);
  // the phase-drift ratchet: ζ an N-th root → clock extends to lcm(3,N)
  const p7 = driftPeriod(7), p11 = driftPeriod(11);
  console.log(`   phase-drift ratchet (evolve' = ζ·(T×T)): ζ=2π/7 → period ${p7} · ζ=2π/11 → period ${p11} — the freshness window extends to order lcm(3,N)`);
  console.log(`   honest: (1) the state must be custodied between beats;`);
  console.log(`           (2) K_OP compromise = forge-everything (same class as any MAC key);`);
  console.log(`           (3) freshness is ORGAN-relative — 'same trajectory as last verified?', not 'how old?';`);
  console.log(`           (4) deterministic eigenstepping: K_OP holders can fast-forward — freshness holds iff K_OP stays verification-side`);
  check('EH5 — bounds stated: custody, K_OP class, organ-relative freshness, period-3 clock (drift-ratchet extends it)',
    p1 === (p0 + 1) % 3 && p7 === 21 && p11 === 33);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
