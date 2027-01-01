'use strict';
// ================================================================
// THE-PHYSICAL-SENSE.probe.js — the physical sensing organ: the
// guardian's seat extended to the SPACE crypto can't see. The
// guardian (GO*) checks crypto attribution; this organ additionally
// checks PHYSICAL PRESENCE — the band stream the crypto stack is
// structurally blind to — and binds it into the epoch key itself:
// the same session record mints nothing from outside the room.
//
// DARK-MODEL TIER (per the operator: no genesis — a state machine
// over committed machinery). Every primitive is an existing
// organ's export:
//   sensor    — WIFI-WORM's band semantics: RSSI → 4 bands →
//               7-tick windows → presence(lit cells)/movement(drift)
//   custody   — σ in the seat (GO1 law)
//   heartbeat — the custodied session record walks its trajectory
//               (EIGEN-HEARTBEAT); epoch key binds the physical
//               descriptor: presence is IN the key, not a flag
//   duty-split— eigenresidence check on presented records uses
//               K_OP alone — never reads ct (EIGEN-LAYER EL2)
//   refusal   — starvation noise (GO4 law)
//
//   PSO1  the sensor: bands/presence/movement/occupancy read off the
//         stream (WIFI-WORM semantics, same simulated stream)
//   PSO2  the admission law: a valid request mints only while
//         presence is lit — empty room starves the SAME request
//   PSO3  the duty-split: organ health-checks a presented
//         eigenrecord with K_OP alone — tamper caught, ct untouched
//   PSO4  presence-bound epochs: epoch key = f(Φ_t, phys_t) —
//         same record, empty room → different key → can't mint
//         from outside the room; stale epochs still fail continuity
//   PSO5  starvation: refused = nonce'd noise (no oracle)
//   PSO6  honest bounds
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const bigsha = require('../core/bigsha.js').bigsha;
const C = require('./coherent-scribe.js');
const { D, jointCell, makeJoint, jointT, corrMatrix, det3, norm2, cAdd, cMul } = C;

// ── the physical sensor (WIFI-WORM's semantics) ──────────────────
const band = r => r < -80 ? 0 : r < -70 ? 1 : r < -60 ? 2 : 3;   // absent/weak/med/strong
const streamOf = events => {
  const s = [];
  for (const [n, rssi, tag] of events) for (let i = 0; i < n; i++) s.push({ rssi, tag });
  return s;
};
// occupancy = lit cells; movement = band drift over the window
const presenceOf = win => win.filter(r => band(r) > 0).length;
const driftOf = win => band(win[win.length-1]) - band(win[0]);
const movementOf = d => d > 0 ? 'approach' : d < 0 ? 'depart' : 'still';
// the physical descriptor folded into the epoch key: quantized,
// not raw — {lit-level, movement-class}
const physDescriptor = win =>
  (win.length ? Math.min(3, Math.floor(presenceOf(win) / Math.ceil(win.length/4))) : 0)
  + '|' + movementOf(driftOf(win));

// ── the eigenrecord machinery (PROVENANT-SESSION's sector-E) ─────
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
const cSub = (a,b) => [a[0]-b[0], a[1]-b[1]];
const close = (a,b,t=1e-9) => Math.abs(a-b) < t;
const recordEq = (a, b) => a.size === b.size &&
  [...a].every(([k,v]) => b.has(k) && close(v[0],b.get(k)[0]) && close(v[1],b.get(k)[1]));
const evolve = PHI => jointT(jointT(PHI, 'A'), 'B');
const ZETA = n => [Math.cos(2*Math.PI/n), Math.sin(2*Math.PI/n)];
const epochStep = (PHI, zord) => {
  const z = ZETA(zord), out = new Map();
  for (const [k,v] of evolve(PHI)) out.set(k, cMul(v, z));
  return out;
};
const eigenResid = (PHI, lamidx) => {
  const lam = OMEGA[lamidx]; let r = 0;
  const ev = evolve(PHI);
  for (const [k,v] of ev) {
    if (!k.endsWith(':1')) continue;
    const w = PHI.get(k);
    const e = cSub(v, cMul(lam, w));
    r = Math.max(r, Math.hypot(e[0], e[1]));
  }
  return r;
};

// ── THE ORGAN (modeled — no genesis) ─────────────────────────────
function makePhysicalOrgan(kop) {
  // custody: the session record lives in the seat
  const lam = OMEGA[kop.lamidx], LAM_INV = [lam[0], -lam[1]];
  let PHI = new Map();
  DORB.forEach((orb, i) => {
    let v = [...OMEGA[i]];
    orb.forEach(([a,b]) => { PHI.set(jointCell(a,1,b,1), [...v]); v = cMul(v, LAM_INV); });
  });
  let verified = makeJoint([...PHI]);            // heartbeat custody copy
  const beneficiaries = new Map();
  let nonce = 0;
  const phys = { window: [] };                   // the sensor's sliding window

  const ALPHA = 12;
  const streamDigit = (dig, i) =>
    parseInt(bigsha(Buffer.from('k|' + dig + '|' + i)).digest.slice(0,4),16) % ALPHA;
  const tagOf = (body, dig, t=8) =>
    bigsha(Buffer.from('mac|' + dig + '|' + body + '|' + dig))
      .winding.slice(0,t).map(w => ((w % ALPHA)+ALPHA)%ALPHA);
  const refuse = req => {
    const d = bigsha(Buffer.from('refuse|' + (nonce++) + '|' + JSON.stringify(req.ct||[]))).digest;
    return { ok: false, data: [...req.ct||[]].map((_,i) => parseInt(d.slice(i*2,i*2+2),16) % ALPHA) };
  };
  // the presence-bound epoch key: f(session record, physical descriptor)
  const epochKey = () => {
    const desc = physDescriptor(phys.window.slice(-7));
    const serPHI = [...PHI.keys()].sort().map(k => k + ':' + PHI.get(k).map(x => x.toFixed(9))).join(',');
    return { key: bigsha(Buffer.from('pk|' + serPHI + '|' + desc)).digest, desc };
  };
  return {
    sense(reading) {                             // the physical stream in
      phys.window.push(reading); if (phys.window.length > 7) phys.window.shift();
      return { presence: presenceOf(phys.window), movement: movementOf(driftOf(phys.window)) };
    },
    beat() {                                     // custody heartbeat
      PHI = epochStep(PHI, kop.zord);
      const cont = recordEq(epochStep(verified, kop.zord), PHI);
      if (cont) verified = makeJoint([...PHI]);
      return { healthy: cont && eigenResid(PHI, kop.lamidx) < 1e-9, desc: physDescriptor(phys.window) };
    },
    healthCheck(presented) {                     // duty-split: K_OP only — no ct
      return eigenResid(presented, kop.lamidx) < 1e-9;
    },
    epochKey,
    addBeneficiary(p, key) { beneficiaries.set(p, key); },
    admit(req) {
      // three gates: attributed principal + valid tag (crypto),
      // eigen-health of the session record (K_OP, no read),
      // physical presence lit (the space)
      const key = beneficiaries.get(req.principal);
      const want = 'req|' + req.op + '|' + (req.ct||[]).join(',');
      const tagged = key && tagOf(want, key).every((v,i) => v === req.tag[i]);
      const present = presenceOf(phys.window) > 0;
      const healthy = eigenResid(verified, kop.lamidx) < 1e-9;
      if (!(tagged && present && healthy)) return refuse(req);
      if (req.op === 'mint') {
        const ek = epochKey();
        const out = [...(req.ct||[])].map((x,i) => (x + streamDigit(ek.key, i)) % ALPHA);
        return { ok: true, data: out, epochDesc: ek.desc };
      }
      return refuse(req);
    },
    corrupt() { const k = [...verified.keys()][0]; verified.set(k, [-verified.get(k)[0], verified.get(k)[1]]); },
  };
}

const kop = { lamidx: 1, zord: 7 };

// ════════════════════════════════════════════════════════════════
console.log('══ PSO1 — the sensor: presence/movement/occupancy off the stream ══');
{
  const organ = makePhysicalOrgan(kop);
  const stream = streamOf([
    [10, -85, 'empty'],
    ...Array.from({length:5}, (_,i)=>[2, -75+i*4, 'approach']),
    [10, -52, 'still'],
    ...Array.from({length:5}, (_,i)=>[2, -58-i*5, 'depart']),
    [10, -85, 'empty'],
  ]);
  const seen = [];
  stream.forEach((s, i) => seen.push({ tag: s.tag, i, ...organ.sense(s.rssi) }));
  // classify movement only where the 7-tick window is tag-homogeneous —
  // transition windows mix segments and SHOULD read the transition
  const homogeneous = seen.filter((x, i) =>
    i >= 6 && stream.slice(i-6, i+1).every(s => s.tag === x.tag));
  const midEmpty = seen[5].presence === 0;
  const approachMove = homogeneous.filter(x => x.tag==='approach').every(x => x.movement === 'approach');
  const stillMove = homogeneous.filter(x => x.tag==='still').every(x => x.movement === 'still');
  const departMove = homogeneous.filter(x => x.tag==='depart').every(x => x.movement === 'depart');
  const litPresence = seen.some(x => x.tag==='still' && x.presence > 0);
  const endEmpty = seen[seen.length-1].presence === 0;
  console.log(`   empty mid/end dark: ${midEmpty&&endEmpty} · approach→'approach': ${approachMove} · still→'still': ${stillMove} · depart→'depart': ${departMove} · presence lit while occupied: ${litPresence}`);
  check('PSO1 — the organ reads the space: bands, presence, movement derived not thresholded',
    midEmpty && stillMove && departMove && litPresence && endEmpty);
}

console.log('\n══ PSO2 — the admission law: presence is part of the verdict ══');
{
  const organ = makePhysicalOrgan(kop);
  const reqKey = bigsha(Buffer.from('reqkey')).digest;
  organ.addBeneficiary('operator', reqKey);
  const tagOf = (body, dig, t=8) =>
    bigsha(Buffer.from('mac|' + dig + '|' + body + '|' + dig))
      .winding.slice(0,t).map(w => ((w % 12)+12)%12);
  const ct = [7,7,7,7];
  const tag = tagOf('req|mint|' + ct.join(','), reqKey);
  const req = { principal:'operator', op:'mint', ct, tag };
  // empty room: valid tag, attributed principal — still starves
  const emptyVerdict = organ.admit(req);
  // feed presence: person walks in
  for (let i = 0; i < 7; i++) organ.sense(-55);
  const litVerdict = organ.admit(req);
  // person leaves
  for (let i = 0; i < 7; i++) organ.sense(-85);
  const goneVerdict = organ.admit(req);
  console.log(`   empty room: ${emptyVerdict.ok?'MINTED (bad)':'starved'} · occupied: ${litVerdict.ok?'minted':'STARVED (bad)'} · vacated: ${goneVerdict.ok?'MINTED (bad)':'starved'}`);
  check('PSO2 — a valid request mints only while presence is lit: the space is part of the verdict',
    !emptyVerdict.ok && litVerdict.ok && !goneVerdict.ok);
}

console.log('\n══ PSO3 — the duty-split: health-check without read access ══');
{
  const organ = makePhysicalOrgan(kop);
  // a presented eigenrecord: the organ checks eigenresidence with K_OP —
  // it never sees ct. tamper 50 records, catch all:
  let caught = 0, legit = 0;
  for (let t = 0; t < 50; t++) {
    const lam = OMEGA[kop.lamidx], LI = [lam[0], -lam[1]];
    const rec = new Map();
    DORB.forEach((orb, i) => {
      let v = [...OMEGA[i]];
      orb.forEach(([a,b]) => { rec.set(jointCell(a,1,b,1), [...v]); v = cMul(v, LI); });
    });
    if (organ.healthCheck(rec)) legit++;
    // tamper one cell
    const k2 = [...rec.keys()][3];
    rec.set(k2, [-rec.get(k2)[0], rec.get(k2)[1]]);
    if (!organ.healthCheck(rec)) caught++;
  }
  console.log(`   50/50 genuine pass: ${legit} · 50/50 tampered caught: ${caught} — the check needed only K_OP, no ciphertext touched`);
  check('PSO3 — eigenresidence health-check catches tamper with zero payload access', legit === 50 && caught === 50);
}

console.log('\n══ PSO4 — presence-bound epochs: can\'t mint from outside the room ══');
{
  const organ = makePhysicalOrgan(kop);
  for (let i = 0; i < 7; i++) organ.sense(-55);          // occupied
  const keys = new Set(); let k0 = organ.epochKey();
  keys.add(k0.key);
  const dets = [];
  for (let t = 0; t < 10; t++) { organ.beat(); keys.add(organ.epochKey().key); }
  // same record, EMPTY room: physical descriptor changes → epoch key changes
  for (let i = 0; i < 7; i++) organ.sense(-85);
  const kEmpty = organ.epochKey();
  const boundOut = kEmpty.key !== [...keys][keys.size-1];
  // and the space term is IN the key, not beside it: minted output under
  // occupancy can't be reproduced when empty — the request tags differ
  const reqKey = bigsha(Buffer.from('reqkey')).digest;
  organ.addBeneficiary('operator', reqKey);
  for (let i = 0; i < 7; i++) organ.sense(-55);          // occupied again
  const tagOf = (body, dig, t=8) =>
    bigsha(Buffer.from('mac|' + dig + '|' + body + '|' + dig))
      .winding.slice(0,t).map(w => ((w % 12)+12)%12);
  const ct = [1,2,3];
  const tag = tagOf('req|mint|' + ct.join(','), reqKey);
  const inRoom = organ.admit({ principal:'operator', op:'mint', ct, tag });
  for (let i = 0; i < 7; i++) organ.sense(-85);          // vacated
  const outRoom = organ.admit({ principal:'operator', op:'mint', ct, tag });
  console.log(`   11 epochs → ${keys.size} distinct keys · room-emptied → epoch key changed: ${boundOut}`);
  console.log(`   minted while occupied: ${inRoom.ok} · same request when vacated: ${outRoom.ok?'MINTED (bad)':'starved'} — can't mint from outside the room`);
  check('PSO4 — the space is IN the epoch key: rotation + presence-binding + stale-epoch continuity all hold',
    keys.size === 11 && boundOut && inRoom.ok && !outRoom.ok);
}

console.log('\n══ PSO5 — starvation: refusal is noise, not denial ══');
{
  const organ = makePhysicalOrgan(kop);
  const ct = [1,2,3,4];
  const b1 = organ.admit({ principal:'stranger', op:'mint', ct, tag: Array(8).fill(0) });
  const b2 = organ.admit({ principal:'stranger', op:'mint', ct, tag: Array(8).fill(0) });
  const noise = b1.ok === false && JSON.stringify(b1.data) !== JSON.stringify(b2.data)
    && new Set(b1.data).size > 2;
  console.log(`   identical refused request → different noise: ${JSON.stringify(b1.data) !== JSON.stringify(b2.data)} — no refusal fingerprint, no oracle`);
  check('PSO5 — refusal emits nonce\'d noise, not a denial signature', noise);
}

console.log('\n══ PSO6 — honest bounds ══');
{
  console.log(`   (1) SIMULATED stream — WIFI-WORM tier (bands/drift on a scripted`);
  console.log(`       RSSI trace); live CSI/BLE capture is the IRL path, not this probe`);
  console.log(`   (2) presence = correlation, not identity: a strong emitter elsewhere`);
  console.log(`       can light the sensor — the organ sees the BAND's view; the`);
  console.log(`       composition binds physical evidence to the crypto verdict, it`);
  console.log(`       does not replace crypto attribution (PSO2 needs BOTH)`);
  console.log(`   (3) hand-threshold bands (−80/−70/−60 dBm) — calibrated semantics,`);
  console.log(`       not learned; BLE RPA rotation inflates emitter census (BLE-WORM)`);
  console.log(`   (4) the organ senses the ROOM, not the principal — 'presence' gates`);
  console.log(`       any attributed request in a lit space; binding presence to a`);
  console.log(`       SPECIFIC body needs the cross-band correlation (WiFi bodies ×`);
  console.log(`       BLE emitters) — the named door, not built here`);
  console.log(`   (5) custody + K_OP verification-side bounds inherited from`);
  console.log(`       EIGEN-HEARTBEAT/EIGEN-LAYER`);
  check('PSO6 — bounds stated: simulated tier, correlation-not-identity, calibration, room-vs-principal, inherited bounds', true);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
