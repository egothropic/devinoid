'use strict';
// PAIR-AXIS.probe.js — the content of the stratum-wide zero at e*.
//
// w_e(j) = Σ_{odd t} σ_t·jv[t] (σ a step function at the sector cut n−s).
// At e* = 2^T, the signed sample on odd positions is ANTI-MIRROR under a
// reflection t ↦ c−t mod n: σ_{c−t}·jv[c−t] = −σ_t·jv[t] — every
// contribution pairs with its negative, so the sum is 0.
//
// The axis is stratum-level: A = j·c mod n is CONSTANT per stratum
// (family {A, A+n}), and A ≡ ±m·e*/2^{v₂(m−1)+2} (mod n):
//   v₂(m−1)=1 → A ≡ n/2;  v₂(m−1)=2 → A ≡ n/4;  m=9 (v₂=3) → −n/8.
//
//   PA1  every element of every s=0 m>1 stratum admits an anti-mirror
//        center c on odd positions at e* — 100%
//   PA2  A = j·c is stratum-constant mod n (≤2 values, paired by n)
//   PA3  the anti-mirror is e*-EXCLUSIVE: no center at other levels
//   PA4  A ≡ (−1)^{v₂(m−1)}·4·m·2^{v₂(m0)} mod n — the axis is
//        ±4·m·(m0's 2-part), sign = (−1)^{v₂(m−1)}
const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const primRoot = (P, g0) => { const O = P - 1n, pf = pfactors(O);
  for (let g = BigInt(g0); ; g++) if (pf.every(r => powmod(g, O / r, P) !== 1n)) return g; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };
const gcdN = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const v2 = x => { let v = 0; while (x && !(x & 1)) { x >>= 1; v++; } return v; };

const jacCountsBase = (p, ind, e) => { const cnt = new Int32Array(e);
  for (let x = 2; x < p; x++) cnt[(ind[x] + ind[(1 - x + p) % p]) % e]++; return cnt; };
const buildBase = (p, g, B) => {
  const ind = new Int32Array(p); let x = 1;
  for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * g % p; }
  const bc = {}, b = B.b;
  bc[b * b] = jacCountsBase(p, ind, b * b);
  for (let k = B.winLo; k <= B.winHi; k++) bc[b ** k] = jacCountsBase(p, ind, b ** k);
  return { bc, m0: ind[2] };
};


let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
const B = { b: 2, winLo: 3, winHi: 12, MOD: 8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 86017];
const axisOf = (jv, s, e) => {
  const n = e / 2;
  const sig = t => { const r = ((t + s) % e + e) % e, slot = r % n;
    return (slot % 2 === 1 && slot < (e >> 1)) ? (((r / n) | 0) === 0 ? 1 : -1) : 0; };
  for (let c = 0; c < n; c++) {
    let ok = true, any = false;
    for (let t = 1; t < n; t += 2) {
      const sg = sig(t); if (!sg) continue;
      const u = ((c - t) % n + n) % n, sg2 = sig(u);
      if (!sg2 || sg2 * jv[u] !== -sg * jv[t]) { ok = false; break; }
      any = true;
    }
    if (ok && any) return c;
  }
  return -1;
};
const jvOf = (bs, pm1) => (j, e) => {
  const cc = bs.bc[e], n = e / 2, jv = new Int32Array(n);
  for (let t = 0; t < n; t++) jv[t] = cc[(j*t)%e] - cc[(j*t+n)%e];
  return jv;
};

// PA1+PA2: anti-mirror exists for every element at e*; A stratum-constant mod n
{
  let bad1 = [], bad2 = [], tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), jvF = jvOf(bs, pm1);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 8) continue;
      const t = 3 + v2(bs.m0) + v2(dd - 1), eS = 2 ** t, n = eS / 2;
      if (eS > 4096) continue;
      tot++;
      const As = new Set();
      let noAxis = 0;
      for (const j of S[d].slice(0, 40)) {
        const mj = bs.m0 * invMod(j, pm1) % pm1, s = (2 * mj) % eS;
        const c = axisOf(jvF(j, eS), s, eS);
        if (c < 0) { noAxis++; continue; }
        As.add((j * c) % eS % n);
      }
      if (noAxis) bad1.push(`${p}d${dd}:${noAxis} without axis`);
      if (As.size > 1) bad2.push(`${p}d${dd}: As=${[...As]}`);
    }
  }
  console.log(`  [PA1] strata=${tot} no-axis: ${bad1.join(' ') || 'none'}`);
  check('PA1 anti-mirror center exists for every element at e*', bad1.length === 0);
  console.log(`  [PA2] non-constant A: ${bad2.join(' ') || 'none'}`);
  check('PA2 A = j·c stratum-constant mod n', bad2.length === 0);
}
// PA3: e*-exclusive
{
  let leaks = 0, tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), jvF = jvOf(bs, pm1);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 8) continue;
      const t = 3 + v2(bs.m0) + v2(dd - 1), eS = 2 ** t;
      for (let k = 3; k <= 12; k++) {
        const e = 2 ** k; if (e === eS) continue;
        for (const j of S[d].slice(0, 20)) {
          const mj = bs.m0 * invMod(j, pm1) % pm1, s = (2 * mj) % e;
          tot++; if (axisOf(jvF(j, e), s, e) >= 0) leaks++;
        }
      }
    }
  }
  console.log(`  [PA3] non-e* levels with anti-mirror: ${leaks}/${tot}`);
  check('PA3 anti-mirror is e*-exclusive (<5% at other levels)', leaks / tot < 0.05);
}
// PA4: axis formula for v2(m-1) in {1,2}
{
  let bad = [], tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), jvF = jvOf(bs, pm1);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const d in S) {
      const dd = +d; if (v2(dd) !== 0 || dd === 1 || S[d].length < 8) continue;
      const m = dd, vm = v2(m - 1);
      if (vm < 1) continue;
      const t = 3 + v2(bs.m0) + vm, eS = 2 ** t, n = eS / 2;
      if (eS > 4096) continue;
      const want = (((vm % 2 ? -1 : 1) * 4 * m * (1 << v2(bs.m0))) % n + n) % n;
      const j = S[d][0];
      const mj = bs.m0 * invMod(j, pm1) % pm1, s = (2 * mj) % eS;
      const c = axisOf(jvF(j, eS), s, eS);
      tot++;
      const A = (j * c) % eS % n;
      if (A !== want && A !== (want + n) % eS % n) bad.push(`${p}d${dd}:A=${A} want≡${want}`);
    }
  }
  console.log(`  [PA4] strata=${tot} bad: ${bad.join(' ') || 'none'}`);
  check('PA4 A ≡ (-1)^{v2(m-1)}·4·m·2^{v2(m0)} mod n', bad.length === 0);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
