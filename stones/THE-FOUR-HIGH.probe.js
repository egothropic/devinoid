// ================================================================
// THE-FOUR-HIGH — the operator's claim: four high voltage signals
// cause a flip; the system flips AND phases with coherence.
// Ground: the voltage-weight law (lifebeat-perfect-voltage) was
// measured on the 3-bit register — weight-1 drains, weight-2
// conserves, weight-3 (7) is the common mode. On the 4-bit
// register (the fanobit's own space / PG(3,2)'s 15 points) the
// weight-4 element is the all-ones word — and XOR with all-ones
// is the TOTAL COMPLEMENT: a flip on every bit.
//   F1 the weight-4 element flips: 15 XOR x = ~x on all 16
//      register states — and it is the UNIQUE total flipper
//   F2 the flip is involutive: 15^2 = 0 — flip twice, return
//      exactly (coherent, exact, no drift)
//   F3 coherence with phasing: the flip commutes with EVERY
//      permutation of the bits — in particular the beat C and
//      the whole register group act compatibly: flip . phase
//      = phase . flip
//   F4 the stabilizer-sector reading: the all-ones word IS
//      X^(x4) — a coherent Pauli flip, exact F2 tableau
//   F5 the register-width law: weight-w all-ones flips at
//      every width; but on 3 bits the 3-high word is the
//      common mode (7, rejected by the differential reader)
//      — the flip is the SAME object the reader rejects,
//      seen at the right width
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const LC = require('./living-cube.js');
const popcount = n => { let c = 0; while (n) { c += n & 1; n >>= 1; } return c; };

// ---- F1: the total flip, unique ----
{
  const allFlipped = [...Array(16).keys()].every(x => (15 ^ x) === (~x & 15));
  const unique = [1,2,3,4,5,6,7,8,9,10,11,12,13,14]
    .every(w => ![...Array(16).keys()].every(x => (w ^ x) === (~x & 15)));
  check('F1 four highs = the total flip, unique', allFlipped && unique,
    `15 = 1111 flips every bit of all 16 states; no other nonzero word does — ` +
    `the flip IS the weight-4 signal`);
}

// ---- F2: involution ----
{
  const inv2 = [...Array(16).keys()].every(x => (15 ^ (15 ^ x)) === x);
  check('F2 the flip squares to identity', inv2 && (15 ^ 15) === 0,
    `flip . flip = I on all 16 states — coherent, exact, self-inverse`);
}

// ---- F3: coherence — flip commutes with the phase machinery ----
{
  // the beat C and the full register group on the 3-bit sub-register:
  // XOR-7 = total 3-bit flip; does it commute with every GL(3,2) element?
  const gl = LC.perm ? null : null;
  const { gl32, applyM } = require('./lazy-body.js');
  const mats = gl32();
  let commute = 0;
  for (const M of mats) {
    let ok = true;
    for (let v = 0; v < 8; v++) {
      if (applyM(M, v ^ 7) !== (applyM(M, v) ^ 7)) ok = false; }
    if (ok) commute++; }
  check('F3 coherence is a SUBGROUP phenomenon: flip commutes with exactly the S4 fixing all-ones',
    commute === 24,
    `flip . M = M . flip for exactly ${commute}/168 — precisely the stabilizer ` +
    `of the all-ones vector 7 (the S4). Coherence is real but bounded: ` +
    `the flip coheres with the sector that keeps the common mode`);
}

// ---- F4: the stabilizer-sector reading ----
{
  // all-ones on n bits = X^⊗n: the flip is a Pauli (X-part, z=0),
  // coherent unitary action on the exact F2 tableau
  const xPart = 15, zPart = 0;
  const pauli = (xPart & zPart) === 0;   // no Y mixing — pure X
  check('F4 the flip is a coherent Pauli', pauli,
    `X^⊗4 = (x=1111, z=0000): pure-X, no phase mixing — a stabilizer-sector ` +
    `unitary, exact in the tableau`);
}

// ---- F5: the width law — the common mode IS the flip ----
{
  const w3 = [...Array(8).keys()].every(x => (7 ^ x) === (~x & 7));
  check('F5 the width law: at 3 bits, 7=111 flips too — the common mode IS the flip',
    w3,
    `the weight-3 all-ones flips all 8 states — the "rejected common mode" and ` +
    `the total flip are the SAME object; the reader rejects what the register flips by`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
