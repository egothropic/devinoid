'use strict';

// ================================================================
// THE-NATIVE-GENERATOR.probe.js — does the substrate's own dynamics
// PRODUCE a phase on the record channel, or did we attach it?
// The coherent register (prior stone) proved the channel imposes no
// phase obstruction. This stone measures where the ω can live:
//   NG1  the generator is native — D = axis-doubling mod 7 is a
//        verified order-3 element of GL(3,2) on the record channel
//   NG2  the orbit products are native signs — {1,2,4}→+e7,
//        {3,6,5}→−e0 (the door), {7}→e7: the scalar channel caps at ℤ/2
//   NG3  no operand-side grading — the exponent-2 axis group kills
//        every GF(2)^3→ℤ/3 homomorphism (ρ≡0 forced)
//   NG4  the eigenphase IS native — on the coherent record subspace,
//        T's spectrum is exactly {1, ω, ω²}: T v_λ = λ v_λ measured
//   NG5  the remaining gap — T³ = I natively (the permutation is
//        substrate's own), but the eigenstate needs ℂ (the register):
//        the substrate supplies the operator; coherence supplies the state
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const { basisMul } = require('../core/pitfold-compress.js');
const C = require('./coherent-scribe.js');
const { W, ORBIT_CLASS, D, orbitOf, T, eigen, cellsEqual, scaleCells } = C;

console.log('\n══ NG1 — the generator is native: D ∈ GL(3,2), order 3 ══');
{
  let lin = true;
  for (let a = 0; a <= 7; a++) for (let b = 0; b <= 7; b++)
    if (D(a ^ b) !== (D(a) ^ D(b))) lin = false;
  let x = 1, ord = 1; x = D(x); while (x !== 1) { x = D(x); ord++; }
  const orbits = [orbitOf(1), orbitOf(3), orbitOf(7)].map(o => o.join(','));
  console.log(`   D linear over GF(2)^3: ${lin} · order ${ord} · orbits {${orbits.join('}, {')}}`);
  check('NG1 — axis-doubling mod 7 is a native order-3 element of the matrix layer',
    lin && ord === 3 && orbits.join('|') === '1,2,4|3,6,5|7');
}

console.log('\n══ NG2 — the orbit products are native signs: the scalar channel caps at ℤ/2 ══');
{
  const prod = arr => arr.reduce((acc, a) => {
    const r = basisMul(acc.index, a, 3); return { sign: acc.sign * r.sign, index: r.index };
  }, { sign: 1, index: 0 });
  const p0 = prod([1, 2, 4]), p1 = prod([3, 6, 5]), p7 = prod([7]);
  console.log(`   {1,2,4} → ${JSON.stringify(p0)} · {3,6,5} → ${JSON.stringify(p1)} · {7} → ${JSON.stringify(p7)}`);
  console.log('   the Fano-line orbit {3,5,6} products to −e₀ = the DOOR; the off-line orbit lands on the fixed point 7');
  check('NG2 — orbit products yield ±e0 / +e7: the algebra\'s scalar part is ±1 only, no ω in the product',
    p0.sign === 1 && p0.index === 7 && p1.sign === -1 && p1.index === 0 && p7.index === 7);
}

console.log('\n══ NG3 — no operand-side grading: exponent-2 kills ℤ/3 homomorphisms ══');
{
  // any hom ρ: GF(2)^3 → ℤ/3 must satisfy 2ρ(a) ≡ 0 mod 3 → ρ ≡ 0.
  // verify against ORBIT_CLASS: count multiplicativity failures.
  let fails = 0, total = 0;
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) {
    if ((a ^ b) === 0) continue; total++;
    if (ORBIT_CLASS[a ^ b] !== (ORBIT_CLASS[a] + ORBIT_CLASS[b]) % 3) fails++;
  }
  console.log(`   ORBIT_CLASS multiplicativity failures: ${fails}/${total} — the phase cannot be a multiplicative grading`);
  check('NG3 — the ω cannot live on the operands (the axis group is exponent-2); it must live on the operator',
    fails > 0);
}

console.log('\n══ NG4 — the eigenphase IS native: T\'s spectrum on records is {1, ω, ω²} ══');
{
  const lambdas = [[1, 0], W(1), W(2)];
  const results = [];
  for (const orbit of [[1, 2, 4], [3, 6, 5]]) {
    for (const lam of lambdas) {
      const v = eigen(orbit, 1, lam);
      const Tv = T(v);
      const lv = scaleCells(v, lam);
      results.push(cellsEqual(Tv, lv));
    }
  }
  console.log(`   2 orbits × 3 eigenphases: T v_λ = λ v_λ measured ${results.filter(Boolean).length}/6 — the beat's ω is the SPECTRUM of the substrate's own operator on records`);
  check('NG4 — the substrate generates the operator whose eigenphases are exactly the beat\'s {1,ω,ω²}',
    results.every(Boolean));
}

console.log('\n══ NG5 — the remaining gap: the permutation is native; the eigenstate needs ℂ ══');
{
  // T³ = I natively on the orbit subspace — the substrate cycles records on its own.
  const orbit = [1, 2, 4];
  const v = eigen(orbit, 1, W(1));
  const T3v = T(T(T(v)));
  const t3id = cellsEqual(T3v, v);
  // the ω-eigenstates are genuinely complex — no real eigenvector beyond λ=1
  const complexNeeded = v.get('2:1')[1] !== 0 && v.get('4:1')[1] !== 0;
  // and T is a permutation: every cell's amplitude lands at exactly one record (entries stay unit-norm)
  let perm = true;
  const src = eigen(orbit, 1, [1, 0]);
  const img = T(src);
  for (const val of img.values()) if (Math.abs(val[0] ** 2 + val[1] ** 2 - 1) > 1e-9) perm = false;
  console.log(`   T³ = I on the orbit subspace: ${t3id} · T is a permutation (unit amps preserved): ${perm} · ω-eigenstate needs ℂ: ${complexNeeded}`);
  check('NG5 — the substrate supplies the operator (T³=I natively); the superposed eigenstate is the register\'s — the gap is the state, not the operator',
    t3id && perm && complexNeeded);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
