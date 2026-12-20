'use strict';
// RAMIFICATION-CONTROL.probe.js — the law's negative test.
//
// The discharge law's candidate form: "every RAMIFIED quadratic
// place discharges a structured denominational tree — one-digit
// cuts, half of every stratum, uniform branching on the interior."
// Banked twice: Z[i] at 2 (bit cuts), Z[w] at 3 (trit cuts).
//
// A law needs the place to DO the work. Four rings at p = 2,
// one per ramification type:
//
//   Z[i]            (2) = -i(1+i)^2        RAMIFIED   e=2 — anchor
//   Z[sqrt(-2)]     (2) = (sqrt-2)^2       RAMIFIED   e=2 — third
//                    instance: same tree SHAPE, ring-specific cut —
//                    Hilbert symbol (-2,x)_2: unit cut u ≡ 1,3 mod 8
//                    (vs Z[i]'s u ≡ 1 mod 4)
//   Z[(1+sqrt5)/2]  (2) inert              UNRAMIFIED e=1, f=2 —
//                    norm surjective on units, doubles valuation:
//                    image = even-v2 strata — ALTERNATION, no cut
//   Z[(1+sqrt17)/2] (2) splits (17≡1 mod8) SPLIT — norm = product
//                    in Z_2⊕Z_2, SURJECTIVE — no cut, no tree
//
// Measured (corrected after first run):
//   RC1  Z[i]:       image = {2^k u : u ≡ 1 mod 4} ∪ {0}  (513)
//                    — the cut is u mod 4 at EVERY valuation
//   RC2  Z[sqrt-2]:  image = {2^k u : u ≡ 1,3 mod 8} ∪ {0} (514)
//                    interior (v2 ≤ 7) branching uniform 2M;
//                    boundary v2 ≥ 8 carries M (vs Z[i]: v2 ≥ 9)
//   RC3  Z[sqrt5]:   image = even-v2 strata ∪ {0} — whole strata
//                    alternate; interior branching uniform 3M/2
//   RC4  Z[sqrt17]:  image = ALL 1024 classes — no structure
//   RC5  the cut discriminates ramification exactly:
//        index-2 WITHIN strata ⟺ ramified; by strata ⟺ inert;
//        absent ⟺ split

const M = 1024;
const v2 = j => { let k = 0, t = j; while (t > 0 && t % 2 === 0) { t >>= 1; k++; } return k; };

const ring = (name, normFn) => {
  const img = new Uint8Array(M), par = new Int32Array(M);
  for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) {
    const N = ((normFn(a, b) % M) + M) % M;
    img[N] = 1; par[N]++;
  }
  return { name, img, par };
};

const R = [
  ring('Z[i]        (ramified)', (a, b) => a * a + b * b),
  ring('Z[sqrt(-2)] (ramified)', (a, b) => a * a + 2 * b * b),
  ring('Z[(1+v5)/2] (inert)   ', (a, b) => a * a + a * b - b * b),
  ring('Z[(1+v17)/2](split)   ', (a, b) => a * a + a * b - 4 * b * b),
];

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
const strata = ({ img }) => {
  const s = {};
  for (let j = 1; j < M; j++) {
    const k = v2(j); (s[k] = s[k] || { n: 0, hit: 0 }).n++;
    if (img[j]) s[k].hit++;
  }
  return s;
};
// ── RC1: Z[i] image = {u ≡ 1 mod 4} ∪ {0} ────────────────────────
{
  const { img } = R[0]; let bad = 0, nN = 0;
  for (let j = 1; j < M; j++) {
    const u = j >>> v2(j);
    if (!!img[j] !== (u % 4 === 1)) bad++;
    if (img[j]) nN++;
  }
  check(`RC1 — Z[i] image = {2^k u : u≡1 mod4} ∪ {0} (${bad} mism, |N|=${nN + 1})`, bad === 0 && nN + 1 === 513);
}

// ── RC2: Z[sqrt-2] — third instance, ring-specific cut ───────────
{
  const { img, par } = R[1]; let bad = 0, nN = 0; const str = strata(R[1]);
  for (let j = 1; j < M; j++) {
    const u = j >>> v2(j);
    const pred = (u % 8 === 1) || (u % 8 === 3);
    if (!!img[j] !== pred) bad++;
    if (img[j]) nN++;
  }
  // interior branching: covered classes with v2 <= 7
  let lo = Infinity, hi = -Infinity;
  for (let j = 1; j < M; j++) if (img[j] && v2(j) <= 7) { lo = Math.min(lo, par[j]); hi = Math.max(hi, par[j]); }
  // boundary: covered classes with v2 >= 8
  let blo = Infinity, bhi = -Infinity;
  for (let j = 1; j < M; j++) if (img[j] && v2(j) >= 8) { blo = Math.min(blo, par[j]); bhi = Math.max(bhi, par[j]); }
  console.log(`   Z[sqrt-2] strata:`, Object.entries(str).map(([k, s]) => `v2=${k}:${s.hit}/${s.n}`).join(' '));
  console.log(`   Z[sqrt-2] branching: interior ${lo}..${hi}, boundary ${blo}..${bhi}, j=0: ${par[0]}`);
  check(`RC2a — Z[sqrt-2] image = {2^k u : u ≡ 1,3 mod 8} ∪ {0} (${bad} mism, |N|=${nN + 1})`, bad === 0);
  check(`RC2b — interior branching uniform 2M=${2 * M}; boundary (v2≥8) degenerates to M`, lo === hi && hi === 2 * M && blo === bhi && blo === M && par[0] === M);
}

// ── RC3: inert — strata alternate, uniform 3M/2 ──────────────────
{
  const { img, par } = R[2]; let bad = 0, nN = 0; const str = strata(R[2]);
  for (let j = 1; j < M; j++) {
    if (!!img[j] !== (v2(j) % 2 === 0)) bad++;
    if (img[j]) nN++;
  }
  let lo = Infinity, hi = -Infinity;
  for (let j = 1; j < M; j++) if (img[j]) { lo = Math.min(lo, par[j]); hi = Math.max(hi, par[j]); }
  console.log(`   Z[sqrt5] strata:`, Object.entries(str).map(([k, s]) => `v2=${k}:${s.hit}/${s.n}`).join(' '));
  console.log(`   Z[sqrt5] branching: interior ${lo}..${hi}, j=0: ${par[0]}`);
  check(`RC3 — inert: image = even-v2 strata — alternation, uniform branching ${lo}=${hi} (=3M/2=${3 * M / 2})`, bad === 0 && lo === hi && hi === 3 * M / 2);
}

// ── RC4: split — surjective, no tree ─────────────────────────────
{
  const { img, par } = R[3]; let nN = 0; const str = strata(R[3]);
  for (let j = 1; j < M; j++) if (img[j]) nN++;
  let lo = Infinity, hi = -Infinity;
  for (let j = 1; j < M; j++) { lo = Math.min(lo, par[j]); hi = Math.max(hi, par[j]); }
  console.log(`   Z[sqrt17] branching: ${lo}..${hi} (non-uniform — product map)`);
  check(`RC4 — split: image = ALL ${M} classes, non-uniform branching — no tree (|N|=${nN + 1})`, nN + 1 === M && lo !== hi);
}

// ── RC5: the cut discriminates ramification exactly ──────────────
{
  const r0 = strata(R[0]), r1 = strata(R[1]), r2 = strata(R[2]), r3 = strata(R[3]);
  const halfRamified = [r0, r1].every(str => Object.values(str).every(s => s.hit === s.n || s.hit * 2 === s.n));
  const alternation = Object.entries(r2).every(([k, s]) => (+k % 2 === 0) ? s.hit === s.n : s.hit === 0);
  const surj = Object.values(r3).every(s => s.hit === s.n);
  check(`RC5 — discriminant: ramified = within-stratum index-2 (${halfRamified}); inert = stratum alternation (${alternation}); split = surjective (${surj})`, halfRamified && alternation && surj);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
