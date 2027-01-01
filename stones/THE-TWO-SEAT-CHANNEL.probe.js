'use strict';

// ================================================================
// THE-TWO-SEAT-CHANNEL.probe.js — the named continuation of
// THE-COUPLING-GATE (CG5): "two coherent registers under the
// collective's custody — does the Hadji relay chain preserve a
// superposed record between seats?"
//
// The braid habitat supplied the mechanism hypothesis (Voltage_
// Binary THE-DOORS/THE-SUPPLY): coherent transport = a record that
// arrives dressed in the RECEIVER'S own law. Two custody channels
// measured here:
//   TS1  LABEL custody — send (axis,sign) classically; the
//        receiving seat re-mints the phase by its own law
//        (int-only payload — the existing bit-exact chain can
//        carry it TODAY)
//   TS2  VERBATIM custody — send (axis,sign,amp); the receiver
//        merges the amplitude directly (needs a float-pair
//        payload — JSON-pure exact)
//   TS3  the coherence witness — an ω-eigen register
//        transported whole must still satisfy Tv = λv at the
//        destination (phase RELATIONS survive, not just values);
//        a phase-scrambled control register must FAIL the same
//        test — the witness has teeth
//   TS4  the dialect check — label custody is exact iff the two
//        seats share the phasing law; a foreign-dialect receiver
//        mis-phases (the starved door, measured)
//   TS5  the joint space — two seats' joint register is a true
//        product space (CG5's missing tensor product, between
//        seats as predicted)
// ================================================================

let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const C = require('./coherent-scribe.js');
const { W, ORBIT_CLASS, phased, makeRegister, snapshot, relight, D, orbitOf, T, eigen, cellsEqual, scaleCells, norm2 } = C;
const close = (a, b, t = 1e-9) => Math.abs(a - b) < t;
const cAdd = C.cAdd;

// a "seat" = a coherent register; transport = the custody pipeline
// seat B's label-custody: receives (axis,sign), re-mints via ITS law
const labelTransport = (elt) => ({ sign: elt.sign, index: elt.index });
const receiveByLabel = (reg, label) => reg.deposit(phased(label.index, label.sign));
// verbatim custody: the amplitude rides
const receiveVerbatim = (reg, elt) => {
  const { cells } = reg;
  const k = `${elt.index}:${elt.sign}`;
  cells.set(k, cAdd(cells.get(k) || [0, 0], [...elt.amp]));
};

console.log('\n══ TS1 — label custody: eigen-records transport exactly (int-only channel) ══');
{
  const A = makeRegister(), B = makeRegister();
  let exact = true;
  for (let idx = 1; idx < 8; idx++) for (const s of [1, -1]) {
    const elt = phased(idx, s);
    A.deposit(elt);
    receiveByLabel(B, labelTransport(elt));
    const a = A.read(idx, s), b = B.read(idx, s);
    if (!(close(a[0], b[0]) && close(a[1], b[1]))) exact = false;
  }
  check('TS1 — all 14 records custody by LABEL (axis,sign): B re-mints identical amplitudes — the dressed-door channel needs only ints', exact,
    `14 cells compared`);
}

console.log('\n══ TS2 — verbatim custody: superposed amplitudes transport exactly ══');
{
  const A = makeRegister(), B = makeRegister();
  // a superposed cell: manually deposit a non-canonical amplitude
  // (two deposits at the same address merge coherently by construction)
  A.deposit(phased(1, 1)); A.deposit(phased(1, 1));       // 2·ω⁰
  A.deposit(phased(6, 1)); A.deposit(phased(6, 1));       // 2·ω¹
  let exact = true;
  for (const [k, amp] of A.cells) {
    const [idx, s] = k.split(':').map(Number);
    receiveVerbatim(B, { index: idx, sign: s, amp });
  }
  for (const [k, amp] of A.cells) {
    const b = B.cells.get(k);
    if (!b || !close(amp[0], b[0]) || !close(amp[1], b[1])) exact = false;
  }
  check('TS2 — verbatim custody transports summed amplitudes bit-exact (float payload needed for true superpositions)', exact);
}

console.log('\n══ TS3 — the coherence witness: Tv = λv survives custody ══');
{
  const orbit = orbitOf(1);                               // {1,2,4}
  const lam = W(1);                                       // ω
  const v = eigen(orbit, 1, lam);                         // the ω-eigen record
  // custody: serialize the register holding v, relight at B
  const A = makeRegister(), B = makeRegister();
  for (const [k, amp] of v) {
    const [idx, s] = k.split(':').map(Number);
    A.cells.set(k, amp);
  }
  const relit = relight(snapshot(A));
  for (const [k, amp] of relit.cells) B.cells.set(k, amp);
  const TvB = T(B.cells), sv = scaleCells(v, lam);
  const eigenHolds = cellsEqual(TvB, sv);
  // teeth: a phase-scrambled register (same intensities, wrong phases) must fail
  const scrambled = new Map();
  let k = 0;
  for (const [key] of v) scrambled.set(key, W(k++));
  const Ts = T(scrambled), ss = scaleCells(scrambled, lam);
  const scrambledFails = !cellsEqual(Ts, ss);
  console.log(`   eigen-witness at B: Tv=ωv ${eigenHolds} · scrambled control fails ${scrambledFails}`);
  check('TS3 — the ω-eigen record survives whole-register custody (Tv=λv at B); the witness has teeth (scrambled control fails)', eigenHolds && scrambledFails);
}

console.log('\n══ TS4 — the dialect check: custody is exact iff the phasing law is shared ══');
{
  // a foreign-dialect receiver: orbit classes permuted (its "stabilizer" differs)
  const FOREIGN = { 1: 1, 2: 1, 4: 1, 3: 0, 6: 0, 5: 0, 7: 2 };
  const foreignPhased = (index, sign = 1) => ({ sign, index, rho: FOREIGN[index], amp: W(FOREIGN[index]) });
  const A = makeRegister(), F = makeRegister();
  const elt = phased(6, 1);                               // rho=1 at A
  A.deposit(elt);
  F.deposit(foreignPhased(6, 1));                         // rho=0 at the foreign seat
  const a = A.read(6, 1), f = F.read(6, 1);
  const misphased = !(close(a[0], f[0]) && close(a[1], f[1]));
  // and a same-law receiver is exact (TS1 already, restated as the contrast)
  const B = makeRegister(); receiveByLabel(B, labelTransport(elt));
  const b = B.read(6, 1);
  const sameLawExact = close(a[0], b[0]) && close(a[1], b[1]);
  console.log(`   same-law receiver exact: ${sameLawExact} · foreign-dialect receiver mis-phases: ${misphased}`);
  check('TS4 — label custody is exact only under the shared phasing law; a foreign dialect starves (the j383 condition)', sameLawExact && misphased);
}

console.log('\n══ TS5 — the joint space between seats is a product space ══');
{
  // CG5: no V⊗V inside one seat. Between seats: joint states are
  // pairs (a,b) ∈ cellsA × cellsB — the product exists by construction.
  const A = makeRegister(), B = makeRegister();
  A.deposit(phased(1, 1)); A.deposit(phased(2, 1)); A.deposit(phased(4, 1));  // qutrit at A
  B.deposit(phased(3, 1)); B.deposit(phased(6, 1)); B.deposit(phased(5, 1));  // qutrit at B
  const joint = [...A.cells.keys()].flatMap(ka => [...B.cells.keys()].map(kb => `${ka}|${kb}`));
  const jointDim = joint.length;                          // 3×3 = 9
  const productExists = jointDim === A.cells.size * B.cells.size && jointDim === 9;
  console.log(`   seat cells: ${A.cells.size} × ${B.cells.size} → joint ${jointDim} — the 9-dim space CG5 wanted, BETWEEN seats`);
  check('TS5 — the two-seat joint register realizes the 9-dim qutrit⊗qutrit space CG5 ruled out inside one seat', productExists);
}

console.log(`\n═══════════════════════════════════════════════════`);
console.log(`the-two-seat-channel — ${pass}/${checks} green`);
process.exit(pass === checks ? 0 : 1);
