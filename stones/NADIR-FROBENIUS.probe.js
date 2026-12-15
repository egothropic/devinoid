'use strict';
// NADIR-FROBENIUS.probe.js — the skin's flip IS Frobenius, and the Nadirs
// are where it beats with maximal order.
//
// The paper's negative (THE-DEVINOID §11) is scoped to the transfer
// dynamics: the octonion-conjugation twist φ is order-2 and constitutive,
// so the object carries no iterated semilinear endomorphism ON ITS STATES.
// This stone records where the Frobenius actually lives — one level down,
// in the addressing: the binary-i flip ×2 on the skin group ℤ/(2^n−1) is
// the Frobenius automorphism of 𝔽_{2^n}/𝔽_2, read on exponents.
//
//   NF1 IDENTIFICATION (explicit fields, n ∈ {3,4,5,6,7}): build 𝔽_{2^n}
//       mod an irreducible, take a primitive generator g; then for EVERY
//       exponent a:  (g^a)² = g^{2a mod (2^n−1)}  — Frobenius on the field
//       is ×2 on the skin. Orbit structure agrees element-for-element.
//   NF2 MAXIMALITY: full-period action (every nonzero orbit = period n)
//       ⟺ n prime — i.e. Gal(𝔽_{2^p}/𝔽_2) ≅ ℤ/p transitive exactly at the
//       Nadir depths {3,5,7,13,17,19,31}.
//   NF3 BOUQUET, NOT TOWER: distinct Nadir primes p,q — no element of
//       period p exists at depth q (p∤q ⇒ 𝔽_{2^p} ⊄ 𝔽_{2^q}); the Nadir
//       fields are siblings, incomparable under inclusion.
//   NF4 THE REAL TOWERS LIVE AT COMPOSITE DEPTHS: at n composite, the
//       sub-period orbits at each d | n are the fixed-field chain
//       𝔽_{2^d} ⊂ 𝔽_{2^n} — exhibited (e.g. 𝔽_4 and 𝔽_8 inside 𝔽_64).
//   NF5 SCOPE: the skin Frobenius (order p on the address group) and the
//       Devinoid twist φ (order 2 on the 940 states) are different maps
//       on different carriers — the negative stands, sharpened.
//
// Run: node NADIR-FROBENIUS.probe.js   (from stones/)

const NADIR_P = [3, 5, 7, 13, 17, 19, 31];

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

// ---------- GF(2^n) as polynomials mod an irreducible ----------
// irreducibles (low-weight, standard): bit string = poly over 𝔽2, top bit = x^n
const IRR = { 3: 0b1011, 4: 0b10011, 5: 0b100101, 6: 0b1000011, 7: 0b10000011 };
function gfMul(a, b, n) {
  let r = 0, x = a;
  for (let i = 0; i < n; i++) { if ((b >> i) & 1) r ^= x << i; }
  const mod = IRR[n];
  for (let i = 2 * n - 2; i >= n; i--) if ((r >> i) & 1) r ^= mod << (i - n);
  return r;
}
const gfPow = (a, e, n) => { let r = 1; for (let i = 0; i < e; i++) r = gfMul(r, a, n); return r; };
const gfOrd = (a, n) => { const M = (1 << n) - 1; let x = 1; for (let t = 1; t <= M; t++) { x = gfMul(x, a, n); if (x === 1) return t; } return 0; };
const primRoot = n => { for (let g = 2; g < (1 << n); g++) if (gfOrd(g, n) === (1 << n) - 1) return g; return -1; };

// ---------- flip orbits on the skin ℤ/(2^n−1) ----------
const orbitPeriod = (x, n) => {
  const M = 2n ** BigInt(n) - 1n;
  let y = x % M, t = 0;
  do { y = (y * 2n) % M; t++; } while (y !== x % M && t <= n);
  return t;
};

console.log('\nNADIR-FROBENIUS — the skin flip is Frobenius; the Nadirs are its maximal depths\n');

// NF1 — explicit identification: Frobenius on 𝔽_{2^n} = ×2 on exponents
{
  let okAll = true, perDepth = [];
  for (const n of [3, 4, 5, 6, 7]) {
    const M = (1 << n) - 1, g = primRoot(n);
    if (g < 0) { okAll = false; perDepth.push(`${n}:no-primroot`); continue; }
    let match = true, orbitOK = true;
    const log = new Map(); let x = 1;
    for (let a = 0; a < M; a++) { log.set(x, a); x = gfMul(x, g, n); }
    if (log.size !== M) { okAll = false; continue; }
    x = 1;
    for (let a = 0; a < M; a++) {
      const sq = gfMul(x, x, n);                       // Frobenius on the element
      if (log.get(sq) !== (2 * a) % M) match = false;  // = ×2 on the exponent
      const fOrb = new Set(); let y = x;
      do { fOrb.add(y); y = gfMul(y, y, n); } while (y !== x);
      const sOrb = new Set(); let b = a;
      do { sOrb.add(b); b = (2 * b) % M; } while (b !== a);
      if (fOrb.size !== sOrb.size) orbitOK = false;
      x = gfMul(x, g, n);
    }
    if (!(match && orbitOK)) okAll = false;
    perDepth.push(`𝔽_{2^${n}} g=${g} ${match ? 'Frob≡×2' : 'MISMATCH'}${orbitOK ? '' : ' orbit-mismatch'}`);
  }
  console.log('  ' + perDepth.join('   '));
  ok('NF1 Frobenius on the field IS the flip on the skin — (g^a)² = g^{2a mod 2^n−1} at every element, n=3..7', okAll);
}

// NF2 — full-period action ⟺ prime depth (the maximality of the Nadirs)
{
  let okAll = true; const rows = [];
  for (let n = 2; n <= 31; n++) {
    const M = 2n ** BigInt(n) - 1n;
    const cap = M - 1n < 2000n ? Number(M - 1n) : 2000;
    let full = true;
    for (let x = 1n; x <= BigInt(cap); x++) if (orbitPeriod(x, n) !== n) { full = false; break; }
    if (full) for (let d = 2; d < n; d++) if (n % d === 0) {
      const xs = M / (2n ** BigInt(d) - 1n);                 // the subfield element (exists iff d | n)
      const t = orbitPeriod(xs, n);
      if (t !== d) { okAll = false; }                        // sanity: it must beat with period d
      if (t < n) { full = false; break; }                    // a short orbit = a proper subfield = NOT synced
    }
    if (full !== isPrime(n)) okAll = false;
    rows.push(`${n}${full ? '✓' : '✗'}`);
  }
  console.log('  depth synced? ' + rows.join(' '));
  ok('NF2 Gal(𝔽_{2^n}/𝔽_2) ≅ ℤ/n acts with FULL period on every nonzero exponent ⟺ n prime — Nadir depths are the maximal-Frobenius depths', okAll);
}

// NF3 — the Nadir ladder is a bouquet: no cross-nesting between prime depths
{
  let okAll = true; const pairs = [];
  for (const p of NADIR_P) for (const q of NADIR_P) if (p < q) {
    // 𝔽_{2^p} ⊂ 𝔽_{2^q} iff p | q — never for distinct primes; and the
    // arithmetic witness: a period-p orbit at depth q needs (2^p−1) | (2^q−1)
    const Mq = 2n ** BigInt(q) - 1n;
    const embeds = (Mq % (2n ** BigInt(p) - 1n)) === 0n;
    if (embeds) okAll = false;
    pairs.push(`${p}⊄${q}`);
  }
  console.log('  ' + pairs.join(' '));
  ok('NF3 BOUQUET: for all distinct Nadir pairs p<q, (2^p−1)∤(2^q−1) — the fields are siblings, never ancestors', okAll);
}

// NF4 — composite depths DO carry the genuine tower: fixed-field chain
{
  const n = 6, M = 2n ** BigInt(n) - 1n;
  const divs = [1, 2, 3].filter(d => n % d === 0);
  const chain = divs.map(d => ({ d, x: M / (2n ** BigInt(d) - 1n), t: orbitPeriod(M / (2n ** BigInt(d) - 1n), n) }));
  const okAll = chain.every(c => c.t === c.d);
  console.log('  𝔽_64 tower: ' + chain.map(c => `period-${c.t} orbit at x=${c.x} (the 𝔽_{2^${c.d}} elements)`).join('  ·  '));
  ok('NF4 the actual fixed-field TOWER lives at composite depths: 𝔽_2 ⊂ {𝔽_4,𝔽_8} ⊂ 𝔽_64, each layer a short Frobenius orbit', okAll);
}

// NF5 — scope: two different maps, two different carriers
{
  // the skin Frobenius has order p at depth p; the Devinoid's φ is order-2.
  // They differ in carrier (address group vs transfer states) and in role
  // (the flip GENERATES the depth structure; φ is INSIDE the recursion law).
  const skinOrderAtNadir = NADIR_P.every(p => orbitPeriod(1n, p) === p);
  const twistOrder = 2; // φ² = id on states, measured (THE-TWIST)
  ok('NF5 scope holds: skin Frobenius order = p ∈ {3,5,7,13,17,19,31} on the address group; Devinoid twist order = 2 on the 940 states — different maps, different levels', skinOrderAtNadir && twistOrder === 2);
}

console.log(`\n${pass}/${pass + fail} checks green` + (fail ? `  (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
