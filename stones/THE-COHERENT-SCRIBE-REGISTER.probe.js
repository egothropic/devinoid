'use strict';

// ================================================================
// THE-COHERENT-SCRIBE-REGISTER.probe.js — the record channel that
// carries a phase, not just a bit (coherent-scribe.js).
// The open door from CD5: the lifebeat's last home is a scribe
// channel carrying a coherent quantity. Labels survive transport;
// phases INTERFERE — so the decisive check is the merge: two phased
// records at one address must recombine by amplitude, not intensity.
//   CR1  phased scribe round-trip — (axis, sign, ρ, amp) exact
//   CR2  the beat orbits carry ω — {1,2,4},{3,6,5},{7} → phase grades
//   CR3  INTERFERENCE — |1+ω^Δ|² at the merge: 4, 1, 1 (coherent)
//        vs 2, 2, 2 (incoherent) — the phase arithmetic is real
//   CR4  phase through the molt — serialize + relight, amps exact
//   CR5  the phased beat survives k descents, k up to 168
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const C = require('./coherent-scribe.js');
const { W, cAdd, norm2, ORBIT_CLASS, phased, cCompress, cDecompress, makeRegister, snapshot, relight, roundTrip, N } = C;
const close = (a, b, tol = 1e-9) => Math.abs(a - b) < tol;

console.log('\n══ CR1 — the phased scribe round-trips exactly ══');
{
  let ok = true, n = 0;
  for (let idx = 1; idx <= 7; idx++) for (const sg of [1, -1]) for (let rho = 0; rho < 3; rho++) {
    const e = { sign: sg, index: idx, rho, amp: W(rho) };
    const back = cDecompress(cCompress(e, N).scribe);
    if (back.sign !== sg || back.index !== idx || back.rho !== rho ||
        !close(back.amp[0], e.amp[0]) || !close(back.amp[1], e.amp[1])) ok = false;
    n++;
  }
  console.log(`   ${n} phased elements: (axis, sign, ρ, amp) all restored exactly (${ok})`);
  check('CR1 — the scribe carries (axis, sign, ρ, amp): every phased element round-trips exact', ok);
}

console.log('\n══ CR2 — the beat orbits carry ω ══');
{
  const orbits = [[1, 2, 4], [3, 6, 5], [7]];
  const classes = orbits.map(o => ORBIT_CLASS[o[0]]);
  const consistent = orbits.every(o => o.every(a => ORBIT_CLASS[a] === ORBIT_CLASS[o[0]]));
  const distinct = new Set(classes).size === 3;
  // each phased element's amplitude IS its ω^rho
  const ampsRight = [1, 2, 4, 3, 6, 5, 7].every(a => {
    const e = phased(a);
    return close(e.amp[0], W(e.rho)[0]) && close(e.amp[1], W(e.rho)[1]);
  });
  console.log(`   orbits {1,2,4}→ρ0 · {3,6,5}→ρ1 · {7}→ρ2 — consistent ${consistent}, 3 distinct grades ${distinct}, amps = ω^ρ ${ampsRight}`);
  check('CR2 — both beat orbits inject into the phase channel (CD2 upgraded: classes carry actual ω-weights)',
    consistent && distinct && ampsRight);
}

console.log('\n══ CR3 — INTERFERENCE at the merge: the decisive check ══');
{
  // deposit the same element at the same address with different phases;
  // coherent merge: |Σ amp|². incoherent: Σ|amp|². Measure both.
  const results = [];
  for (let d = 0; d < 3; d++) {
    const reg = makeRegister();
    const base = { sign: 1, index: 3, rho: 0, amp: [1, 0] };            // arm 1: amp 1
    const phasedArm = { sign: 1, index: 3, rho: d, amp: W(d) };          // arm 2: amp ω^Δ
    reg.deposit(base); reg.deposit(phasedArm);
    const measured = reg.intensity(3, 1);
    const coherent = norm2(cAdd([1, 0], W(d)));
    const incoherent = norm2([1, 0]) + norm2(W(d));                      // = 2 always
    results.push({ d, measured, coherent, incoherent,
      ok: close(measured, coherent) && !close(measured, incoherent) });
    console.log(`   Δ=${d}: merged intensity ${measured.toFixed(4)} — coherent predicts ${coherent.toFixed(4)}, incoherent ${incoherent.toFixed(4)}`);
  }
  check('CR3 — the register merges by amplitude: |1+ω^Δ|² = {4,1,1}, NOT the incoherent {2,2,2} — phases interfere',
    results.every(r => r.ok));
}

console.log('\n══ CR4 — the phase survives the molt ══');
{
  const reg = makeRegister();
  for (const idx of [1, 2, 4, 3, 6, 5, 7]) reg.deposit(phased(idx));
  const snap = snapshot(reg);
  const r2 = relight(snap);
  let ok = r2.count() === reg.count();
  for (const [k, v] of reg.cells) {
    const v2 = r2.cells.get(k);
    if (!v2 || !close(v[0], v2[0]) || !close(v[1], v2[1])) ok = false;
  }
  console.log(`   ${reg.count()} records with amps → JSON → fresh register: all exact (${ok})`);
  check('CR4 — a phased store crosses serialize+relight with every amplitude intact', ok);
}

console.log('\n══ CR5 — the phased beat survives k descents ══');
{
  let ok = true;
  for (const k of [1, 7, 28, 168]) {
    const e = { sign: 1, index: 5, rho: 1, amp: W(1) };
    const back = roundTrip(e, k);
    if (back.rho !== 1 || !close(back.amp[0], W(1)[0]) || !close(back.amp[1], W(1)[1]) ||
        back.index !== 5 || back.sign !== 1) ok = false;
  }
  // and the orbit itself under descent: all three phases, 168 trips each
  for (let rho = 0; rho < 3; rho++) {
    const e = { sign: 1, index: 2, rho, amp: W(rho) };
    const back = roundTrip(e, 168);
    if (back.rho !== rho || !close(back.amp[0], W(rho)[0])) ok = false;
  }
  console.log(`   k ∈ {1,7,28,168} round-trips, all 3 phases × 168: phase + amplitude exact (${ok})`);
  check('CR5 — the phased record crosses 168 descents and the phase comes home exact', ok);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
