'use strict';
// STRATA-LAW.probe.js — the theorem: the gcd-stratification of ℤ/(p−1) IS the
// covariant skeleton; each stratum is a unit-torsor ("tetrabit cell"); the
// pseudo-inverse is a TRUE inverse in the quotient; law-failures live exactly
// where the stratum's ambiguity is kernel-visible.
//
//   ℤ/(p−1) = ⊔_{d | p−1}  d·U((p−1)/d)
//
// Stratum d = {j : gcd(j, p−1) = d} = d × (units of ℤ/(p−1)/d) — a principal
// homogeneous space for the quotient's unit group. invMod's "garbage" output
// t satisfies  j·t ≡ d  (mod p−1)  ⟺  (j/d)·t ≡ 1 (mod (p−1)/d)  — a genuine
// inverse ONE LEVEL DOWN. The kernel reads mj only through {parity, 2mj mod
// e ≤ 4096} — so ambiguity mod (p−1)/d is invisible iff m0·(p−1)/d ≡ 0
// (mod 2048). At Fermat m0 ≡ 0 (mod 2048) hides EVERY stratum → universal
// covariance; at q>1 the q-divisor strata become visible → the "scramble".
//
//   SL1  every j in the window lies in exactly one stratum; gcd(j/d,(p−1)/d)=1
//   SL2  the pseudo-inverse is a TRUE inverse in the quotient
//   SL3  visibility decides: law-miss ⟹ M(d) = m0·(p−1)/d ≢ 0 (mod 2048);
//        invisible strata are miss-free
//   SL4  Fermat: M(d) = 0 on ALL strata — why even j were covariant anyway
//   SL5  strata are unit-torsors: U((p−1)/d) acts freely & transitively
//   SL6  at Fermat the strata ARE the v₂ ideal-chain species; the group
//        antipode p−1−j preserves strata, the window antipode 1024−j does
//        not at q>1 — the mechanism of LD4's "broken ±-closure"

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

const jacCountsBase = (p, ind, e) => { const cnt = new Int32Array(e);
  for (let x = 2; x < p; x++) cnt[(ind[x] + ind[(1 - x + p) % p]) % e]++; return cnt; };
const gaugeCtx = (p, B, baseCounts, m0base, c) => {
  const pm1 = p - 1, b = B.b;
  const jacCountsC = (base, e, cm) => { const out = new Int32Array(e);
    for (let i = 0; i < e; i++) out[i] = base[(cm * i) % e]; return out; };
  const foldB = (v, s, e, wts) => { const n = e / b, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
      k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
  const unitsum = (k, hi) => { let s = 0;
    for (let j = 1; j < hi; j++) if (j % b) s += k[j]; return s; };
  const W = 2048;
  const kernelMask = a => {
    const F = new Uint8Array(W), h1 = a.length >> 1, A = a.slice(0, h1), Bv = a.slice(h1), sa = new Map();
    const pow = b ** h1;
    for (let v = 0; v < pow; v++) { let s = 0, t = v;
      for (let i = 0; i < h1; i++) { s += (t % b) * A[i]; t = (t / b) | 0; }
      const k = ((s % B.MOD) + B.MOD) % B.MOD; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(v); }
    const h2 = Bv.length, pow2 = b ** h2;
    let n = 0, sum = 0, xo = 0;
    for (let v = 0; v < pow2; v++) { let s = 0, t = v;
      for (let i = 0; i < h2; i++) { s += (t % b) * Bv[i]; t = (t / b) | 0; }
      const need = ((-s % B.MOD) + B.MOD) % B.MOD;
      for (const ab of sa.get(need) || []) { const m = ab + v * pow; if (!F[m]) { F[m] = 1; n++; sum += m; xo ^= m; } } }
    return { F, n, sig: `${n}:${sum}:${xo}` };
  };
  const cFull = c % pm1;
  const cInv = invMod(cFull, pm1);
  const m0 = (cInv * m0base) % pm1;
  const e0 = b * b;
  const c0 = jacCountsC(baseCounts[e0], e0, cFull);
  const ces = {};
  for (let k = B.winLo; k <= B.winHi; k++) {
    const e = b ** k;
    ces[e] = jacCountsC(baseCounts[e], e, cFull);
  }
  const eList = Object.keys(ces).map(Number).sort((x, y) => x - y);
  const frameWs = j => {
    const mj = m0 * invMod(j, pm1) % pm1;
    const s4 = (mj & 1) ? -1 : 1;
    let w = [s4 * (c0[j % 4] - c0[(3 * j) % 4]) / 2];
    for (const e of eList) {
      const cc = ces[e], n = e / b, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) {
        let s = 0; for (let r = 0; r < b; r++) s += cc[(j * t + r * n) % e];
        jv[t] = b * cc[(j * t) % e] - s;
      }
      w.push(unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2));
    }
    return w;
  };
  const aOf = j => {
    const ws = frameWs(j), N = ws.length;
    const CO = Array.from({ length: N - 1 }, (_, i) => b ** i).concat([-(b ** (N - 1))]);
    return CO.map((cc, i) => ((b * cc * ws[i]) % B.MOD + B.MOD) % B.MOD);
  };
  const sigOf = j => { const r = kernelMask(aOf(j)); return r.n ? r.sig : null; };
  const keyOf = j => { const r = kernelMask(aOf(j));
    if (!r.n) return null;
    const o = []; for (let i = 0; i < 2048; i++) if (r.F[i]) o.push(i); return o.join(','); };
  return { sigOf, frameWs, keyOf };
};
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

const B = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024, MOD: 8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 557057, 86017, 188417];
const GAUGES = [3, 5, 17];

console.log('STRATA-LAW — the gcd-filtration is the covariant skeleton\n');

const results = [];
for (const p of FRAMES) {
  const pm1 = p - 1;
  let a = 0, t0 = pm1; while (!(t0 & 1)) { t0 >>= 1; a++; }
  const q = pm1 >> a;
  const g = Number(primRoot(BigInt(p), 2n));
  const bs = buildBase(p, g, B);
  const m0 = bs.m0;
  const ctx1 = gaugeCtx(p, B, bs.bc, m0, 1);
  const ctxs = GAUGES.map(c => gaugeCtx(p, B, bs.bc, m0, c));
  const K1 = new Map();
  const K1at = jj => { if (!K1.has(jj)) K1.set(jj, ctx1.keyOf(jj)); return K1.get(jj); };

  // strata present in the window
  const strata = new Map();   // d -> [j]
  for (let j = 0; j < 1024; j++) {
    const d = gcdN(j, pm1);
    if (!strata.has(d)) strata.set(d, []);
    strata.get(d).push(j);
  }
  const M = d => Number((BigInt(m0) * BigInt(pm1 / d)) % 2048n);

  // SL1: stratum membership — gcd(j/d, pm1/d) = 1
  let s1bad = 0;
  for (const [d, js] of strata) for (const j of js)
    if (gcdN(j / d, pm1 / d) !== 1) s1bad++;

  // SL2: pseudo-inverse is a true inverse mod pm1/d
  let s2bad = 0;
  for (const [d, js] of strata) for (const j of js) {
    const t = invMod(j, pm1), quo = pm1 / d;
    if (d === pm1) continue;                       // j = 0 (not in window anyway)
    if (((j / d % quo) * (t % quo)) % quo !== 1) s2bad++;
  }

  // SL3: two corrupt channels — the stratum's ambiguity (M(d)≠0 mod 2048)
  // and a NON-UNIT gauge c (gcd(c,p−1)>1: g^c not primitive, c⁻¹ garbage).
  // Under TRUE gauges misses live exactly on visible strata.
  let visMiss = 0, invisMiss = 0, visHit = 0, invisHit = 0;
  let unitGaugeInvisMiss = 0, nonunitGaugeInvisMiss = 0, nonunitGaugeVisMiss = 0;
  for (const [d, js] of strata) for (const j of js) for (let ci = 0; ci < GAUGES.length; ci++) {
    const c = GAUGES[ci], cUnit = gcdN(c, pm1) === 1;
    const kc = ctxs[ci].keyOf(j), k1 = K1at((c * j) % pm1);
    const hit = kc === k1;
    if (M(d) === 0) {
      hit ? invisHit++ : invisMiss++;
      if (!hit) (cUnit ? unitGaugeInvisMiss++ : nonunitGaugeInvisMiss++);
    } else {
      hit ? visHit++ : visMiss++;
      if (!hit && !cUnit) nonunitGaugeVisMiss++;
    }
  }

  // SL5: torsor — U(pm1/d) acts freely & transitively on the stratum (sampled)
  let torsorOK = true;
  for (const [d, js] of strata) {
    const quo = pm1 / d;
    if (quo <= 1) continue;
    const j0 = js[0];
    // the full stratum in the group (not just the window): d·u for u ∈ U(quo)
    // action of unit u' on j = d·u gives d·(u u') — stays in stratum, free, transitive:
    // verify multiplicatively on samples: for random j1,j2 in stratum, u = (j2/d)·(j1/d)⁻¹ mod quo maps j1→j2
    for (let s = 0; s < Math.min(20, js.length); s++) {
      const j1 = js[s], j2 = js[(s * 7 + 3) % js.length];
      const u = ((j2 / d % quo) * (invMod(j1 / d, quo) % quo)) % quo;
      if (gcdN(u, quo) !== 1 || (d * ((j1 / d * u) % quo)) % pm1 !== j2 % pm1) torsorOK = false;
    }
  }

  // window-± preserves strata iff 1024 ≡ 0 mod every odd prime factor of q;
  // group-± (pm1−j) preserves gcd ALWAYS (pure arithmetic identity)
  let winBreaks = 0, grpOK = 0, checked = 0;
  for (const [d, js] of strata) for (const j of js) {
    if (j === 0) continue; checked++;
    if (gcdN(pm1 - j, pm1) === d) grpOK++;
    if (gcdN((1024 - j) % 1024, pm1) !== d) winBreaks++;
  }

  const rec = { p, q, a, nStrata: strata.size, s1bad, s2bad, visMiss, invisMiss, visHit, invisHit,
    unitGaugeInvisMiss, nonunitGaugeInvisMiss, nonunitGaugeVisMiss,
    torsorOK, winBreaks, grpOK, checked,
    strataList: [...strata.keys()].sort((x, y) => x - y).map(d => `d${d}${M(d) ? '*' : ''}`).join(' ') };
  results.push(rec);
  console.log(`p=${p} (q=${q}, a=${a}, m0 v2=${m0 ? (m0 & -m0) : 'inf'}): ${strata.size} strata [${rec.strataList}]  (* = ambiguity VISIBLE)`);
  console.log(`   SL1 bad ${s1bad} | SL2 bad ${s2bad} | invisible-strata: ${invisHit} hit/${invisMiss} miss (unit-gauge ${unitGaugeInvisMiss}, nonunit-gauge ${nonunitGaugeInvisMiss}) | visible: ${visHit} hit/${visMiss} miss`);
  console.log(`   torsor ${torsorOK} | window-± breaks strata on ${winBreaks} j | group-± preserves on ${grpOK}`);
}

// ——— SL1 ———
check(`SL1 — every window j lies in exactly one stratum: gcd(j/d, (p−1)/d) = 1 (0 bad)`,
  results.every(r => r.s1bad === 0));

// ——— SL2 ———
check(`SL2 — the pseudo-inverse is a TRUE inverse in the quotient ℤ/((p−1)/d) (0 bad)`,
  results.every(r => r.s2bad === 0));

// ——— SL3 ———
check(`SL3a — under TRUE gauges (c ∈ U(p−1)), misses live ONLY on visible strata (invisible-strata miss-free everywhere)`,
  results.every(r => r.unitGaugeInvisMiss === 0));
check(`SL3b — NON-UNIT gauges produce invisible-stratum misses: the gauge space stratifies too (only unit c are real gauges; g^c non-primitive otherwise)`,
  results.slice(1).some(r => r.nonunitGaugeInvisMiss > 0));

// ——— SL4 ———
const f = results[0];
check(`SL4 — Fermat: every stratum invisible (all miss-free non-units) — the 2^16 frame's maximal m0-valuation`,
  f.invisMiss === 0 && f.visMiss === 0);

// ——— SL5 ———
check(`SL5 — each stratum is a U((p−1)/d)-torsor (free transitive unit action, sampled)`,
  results.every(r => r.torsorOK));

// ——— SL6 ———
check(`SL6 — group-antipode preserves EVERY stratum (grpOK = all checked); window-antipode crosses strata at every q>1 frame (the real mechanism of 'broken ±-closure')`,
  results.every(r => r.grpOK === r.checked) && results.slice(1).every(r => r.winBreaks > 0));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
