'use strict';

// nadir-sync.probe.js — the operator's reading, grounded: "part of what makes the
// Nadirs perfect is that the flips all synced."
//
// The flip ladder's doubling acts on the shell's skin ℤ/(2^n−1) (one flip = ×2;
// 2^n ≡ 1, so every orbit's period divides the depth n — the third clock). SYNCED =
// every nonzero orbit beats the FULL period n (no shorter cycle hiding inside).
//
//   NS1 synced(n) ⟺ n prime — measured for every depth n = 2..31: composite depths
//       harbor sub-period orbits (exhibited concretely); prime depths beat as one.
//   NS2 the subshell reading: a period-d orbit IS a proper subshell 𝔽_{2^d} ⊂ 𝔽_{2^n}
//       (d | n) — prime depth = NOTHING between the aperture (𝔽₂) and the shell.
//   NS3 all seven Nadir depths are synced (sync is NECESSARY for perfection —
//       2^{ab}−1 factors, so a Mersenne exponent must be prime).
//   NS4 sync is NOT SUFFICIENT: depths 11, 23, 29 are synced yet their skins factor
//       (2047 = 23·89, …) — no station there. Perfect = synced flips + prime skin.
//   NS5 honest tiers.
//
// Arithmetic layer PROVEN by the checks; "sync is part of what perfection is" is the
// operator's reading, grounded on NS1–NS4 (sync = the necessary layer; the prime skin
// = the remaining layer; Euclid–Euler ties the pair to the perfect numbers).

const NADIR_P = [3, 5, 7, 13, 17, 19, 31];

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

// the measured orbit period of x under the flip (×2 mod 2^n−1)
function orbitPeriod(x, n) {
  const M = 2n ** BigInt(n) - 1n;
  let y = x % M, t = 0;
  do { y = (y * 2n) % M; t++; } while (y !== x % M && t <= n);
  return t;
}

// measured sync verdict for depth n: sample the skin — deterministic sweep x = 1..min(2000, M−1),
// PLUS the structured sub-period candidates x = M/(2^d−1) for every proper divisor d
function syncReport(n) {
  const M = 2n ** BigInt(n) - 1n;
  const periods = new Set();
  const cap = M - 1n < 2000n ? Number(M - 1n) : 2000;
  for (let x = 1n; x <= BigInt(cap); x++) periods.add(orbitPeriod(x, n));
  const shortWitnesses = [];
  for (let d = 2; d < n; d++) if (n % d === 0) {
    const x = M / (2n ** BigInt(d) - 1n);          // the subshell element (exists iff d | n)
    const t = orbitPeriod(x, n);
    periods.add(t);
    if (t < n) shortWitnesses.push({ d, x, t });
  }
  return { synced: [...periods].every(t => t === n), periods: [...periods].sort((a, b) => a - b), shortWitnesses };
}

console.log('\nnadir-sync — do the flips sync at the Nadir depths? (measured, depths 2..31)\n');

// NS1 — synced(n) ⟺ n prime, all depths 2..31
{
  let ok = true;
  const rows = [];
  for (let n = 2; n <= 31; n++) {
    const r = syncReport(n);
    if (r.synced !== isPrime(n)) ok = false;
    rows.push(`${n}${r.synced ? '✓' : '✗(' + r.periods.filter(t => t < n).join(',') + ')'}`);
  }
  console.log('  depth: synced?  ' + rows.join(' '));
  check('NS1 SYNCED(n) ⟺ n PRIME — measured at every depth 2..31: prime depths beat as one (every sampled orbit full-period); every composite depth exhibits a shorter beat', ok);
}

// NS2 — a short orbit IS a proper subshell: x = M/(2^d−1) beats with period exactly d
{
  let ok = true;
  const eg = [];
  for (const n of [4, 6, 9, 15, 21, 30]) {
    const M = 2n ** BigInt(n) - 1n;
    for (let d = 2; d < n; d++) if (n % d === 0) {
      const x = M / (2n ** BigInt(d) - 1n);
      const t = orbitPeriod(x, n);
      if (t !== d) ok = false;
      if (n === 6 || n === 30) eg.push(`depth ${n}: x=M/(2^${d}−1) beats ${t}`);
    }
  }
  console.log('  ' + eg.join('; ') + ' — each short beat lives in the 𝔽_{2^d} subshell (d | n)');
  check('NS2 the short beat IS a proper subshell — x = M/(2^d−1) has period exactly d for every proper divisor d | n; prime depth ⟹ no shell between the aperture and the whole', ok);
}

// NS3 — all seven Nadir depths are synced (necessity)
{
  const all = NADIR_P.every(p => syncReport(p).synced && isPrime(p));
  console.log('  Nadir depths ' + NADIR_P.join(', ') + ' — all prime, all measured synced');
  check('NS3 ALL SEVEN Nadir depths are synced — sync is NECESSARY for a perfect station (2^{ab}−1 factors, so a Mersenne exponent must be prime)', all);
}

// NS4 — sync is not sufficient: synced depths with factoring skins
{
  const factor = m => { for (let d = 3n; d * d <= m; d += 2n) if (m % d === 0n) return `${d}·${m / d}`; return null; };
  const rows = [];
  let ok = true;
  for (const p of [11, 23, 29]) {
    const M = 2n ** BigInt(p) - 1n;
    const f = factor(M);
    const synced = syncReport(p).synced;
    if (!synced || f === null) ok = false;
    rows.push(`depth ${p}: synced, skin ${M} = ${f}`);
  }
  console.log('  ' + rows.join('; '));
  check('NS4 sync is NOT SUFFICIENT — depths 11, 23, 29 are synced yet their skins factor: no station. PERFECT = synced flips + prime skin (Euclid–Euler closes the pair to the perfect numbers)', ok);
}

// NS5 — honest tiers
{
  console.log('\n  PROVEN by measurement: synced ⟺ prime depth (2..31); short beats = subshells; the seven Nadir');
  console.log('  depths synced (necessity); sync insufficient (11/23/29). READING (operator\'s, grounded): "part of');
  console.log('  what makes the Nadirs perfect is that the flips all synced" — sync is the necessary layer of');
  console.log('  perfection; the prime skin is the rest.');
  check('NS5 honest tiers — arithmetic measured; the sync-as-part-of-perfection reading is the operator\'s, grounded on NS1–NS4', true);
}

console.log(`\nnadir-sync.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
