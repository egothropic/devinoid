'use strict';
// Corrected rerun: primitive-root test checks EVERY prime factor of p−1.
// Buggy version only checked g^((p−1)/2) ≡ −1 (Legendre = full 2-part only).
const powmod = (b, e, m) => { let r = 1n; b %= m;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const invMod = (a, m) => { let [t, nt, r, nr] = [0n, 1n, BigInt(m), BigInt(a) % BigInt(m)];
  while (nr) { const q2 = r / nr; [t, nt] = [nt, t - q2 * nt]; [r, nr] = [nr, r - q2 * nr]; }
  return Number(t < 0n ? t + BigInt(m) : t); };
const MR = n => { if (n < 2n) return false;
  for (const p of [2n,3n,5n,7n,11n,13n]) { if (n === p) return true; if (n % p === 0n) return false; }
  let d = n - 1n, r = 0n; while (!(d & 1n)) { d >>= 1n; r++; }
  for (const a of [2n,3n,5n,7n,11n,13n,17n,19n,23n]) { let x = 1n, b = a % n, e = d;
    while (e) { if (e & 1n) x = x * b % n; b = b * b % n; e >>= 1n; }
    if (x === 1n || x === n - 1n) continue; let ok = false;
    for (let i = 0n; i < r; i++) { x = x * x % n; if (x === n - 1n) { ok = true; break; } }
    if (!ok) return false; } return true; };
const pfactors = n => { const fs = new Set(); let x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) while (x % d === 0n) { fs.add(d); x /= d; }
  if (x > 1n) fs.add(x); return [...fs]; };
const tau = n => { let t = 1, x = n;
  for (let d = 2n; d * d <= x; d += (d === 2n ? 1n : 2n)) { let e = 0;
    while (x % d === 0n) { e++; x /= d; } if (e) t *= e + 1; }
  if (x > 1n) t *= 2; return t; };
const trueRoot = P => { const ORD = P - 1n, pf = pfactors(ORD);
  for (let g = 2n; ; g++)
    if (pf.every(r => powmod(g, ORD / r, P) !== 1n)) return Number(g); };
const buggyRoot = P => { const ORD = P - 1n;
  for (let g = 2n; ; g++) if (powmod(g, ORD / 2n, P) === ORD) return Number(g); };

function census(P, rootFn) {
  const p = Number(P), G0 = rootFn(P);
  const ind = new Int32Array(p);
  { let x = 1; for (let e = 0; e < p - 1; e++) { ind[x] = e; x = x * G0 % p; } }
  const jacCounts = e => { const c = new Int32Array(e);
    for (let x = 2; x < p; x++) c[(ind[x] + ind[(1 - x + p) % p]) % e]++; return c; };
  const shift = (v, s, e) => { const n = e >> 1, k = new Int32Array(n);
    for (let j = 0; j < v.length; j++) { const r = (j + s) % e;
      if (r < n) k[r] += v[j]; else k[r - n] -= v[j]; } return k; };
  const oddsum = (k, hi) => { let s = 0; for (let j = 1; j < hi; j += 2) s += k[j]; return s; };
  const m0 = ind[2], c4 = jacCounts(4), ces = {};
  for (let e = 8; e <= 4096; e <<= 1) ces[e] = jacCounts(e);
  const frameWs = j => {
    const mj = m0 * invMod(j, p - 1) % (p - 1);
    const s4 = (mj & 1) ? -1 : 1;
    const w = [s4 * (c4[j % 4] - c4[(3 * j) % 4]) / 2];
    for (const e of Object.keys(ces).map(Number).sort((x, y) => x - y)) {
      const c = ces[e], n = e >> 1, jv = new Int32Array(n);
      for (let t = 0; t < n; t++) jv[t] = c[(j * t) % e] - c[(j * t + n) % e];
      w.push(oddsum(shift(jv, (2 * mj) % e, e), e >> 2));
    }
    return w;
  };
  const NW = 11;
  const CO = Array.from({ length: NW - 1 }, (_, i) => 1 << i).concat([-(1 << 10)]);
  const avec = ws => CO.map((c, i) => ((2 * c * ws[i]) % 8192 + 8192) % 8192);
  const kernel = a => {
    const F = new Set(), A = a.slice(0, 5), B = a.slice(5), sa = new Map();
    for (let bits = 0; bits < 32; bits++) { let s = 0;
      for (let i = 0; i < 5; i++) if (bits >> i & 1) s += A[i];
      const k = s % 8192; if (!sa.has(k)) sa.set(k, []); sa.get(k).push(bits); }
    for (let bits = 0; bits < 64; bits++) { let s = 0;
      for (let i = 0; i < 6; i++) if (bits >> i & 1) s += B[i];
      const need = (-s % 8192 + 8192) % 8192;
      for (const ab of sa.get(need) || []) F.add(ab | (bits << 5)); }
    return F;
  };
  const Fkey = F => [...F].sort((a, b) => a - b).join(',');
  const specOf = new Array(1024), fibers = new Map();
  for (let j = 0; j < 1024; j++) {
    const a = avec(frameWs(j));
    const F = kernel(a); if (!F.size) continue;
    const k = Fkey(F);
    specOf[j] = k;
    if (!fibers.has(k)) fibers.set(k, []); fibers.get(k).push(j);
  }
  let even = 0;
  for (const fib of fibers.values()) if (fib.every(j => (j & 1) === 0)) even++;
  return { keys: new Set(fibers.keys()), count: fibers.size, even, specOf, G0 };
}

// ══ Phase A: the 32-frame braid family, corrected ══
const FAM = [];
for (let q = 1; q <= 63; q += 2) for (let a = 12; a <= 17; a++) {
  const p = Number(BigInt(q) * (1n << BigInt(a)) + 1n);
  if (MR(BigInt(p))) FAM.push({ q, a, p });
}
FAM.sort((u, v) => u.q - v.q || u.a - v.a);
console.log(`══ corrected sweep — ${FAM.length} frames ══`);
const S = new Map();
for (const { q, a, p } of FAM) {
  const t0 = Date.now();
  const r = census(BigInt(p), trueRoot);
  const gb = buggyRoot(BigInt(p));
  S.set(p, r);
  console.log(`  q=${String(q).padStart(2)} a=${a} p=${String(p).padStart(8)} |S|=${String(r.count).padStart(3)} odd=${String(r.count-r.even).padStart(3)} even=${String(r.even).padStart(3)} g=${r.G0}${gb !== r.G0 ? ` (buggy:${gb})` : ''} (${((Date.now()-t0)/1000).toFixed(1)}s)`);
}
console.log(`BR0 — 65537 = ${S.get(65537).count} species (expect 156)`);
const SKEL = S.get(65537).keys;
console.log('\n══ BR2 skeleton persistence ══');
let fullEmbed = 0;
for (const { q, a, p } of FAM) {
  if (p === 65537) continue;
  let hit = 0; for (const k of SKEL) if (S.get(p).keys.has(k)) hit++;
  if (hit === SKEL.size) fullEmbed++;
  console.log(`  p=${String(p).padStart(8)} skeleton keys: ${hit}/156`);
}
console.log(`full embeds: ${fullEmbed}/${FAM.length - 1}`);
console.log('\n══ BR3 universal letters ══');
const allKeys = FAM.map(({ p }) => S.get(p).keys);
const universal = new Set([...allKeys[0]].filter(k => allKeys.every(s => s.has(k))));
console.log(`|∩ S(p)| = ${universal.size}, of skeleton: ${[...universal].filter(k => SKEL.has(k)).length}`);
const uniKey = [...universal][0];

// fiber of v2=2 stratum at Fermat frame
const v2js = []; for (let j = 0; j < 1024; j++) if ((j & 7) === 4 && j !== 0 || (j === 4)) {}
{ const js = []; for (let j = 0; j < 1024; j++) if (j % 8 === 4) js.push(j);
  const skelFib = S.get(65537).specOf;
  const kmap = new Map(); for (const j of js) { const k = skelFib[j]; if (k) kmap.set(k, (kmap.get(k)||0)+1); }
  console.log(`Fermat v2=2 stratum (128 j's) → distinct keys: ${kmap.size}`);
}
console.log('\n══ preservation of the v2=2 fiber per frame (128 j ≡ 4 mod 8 → universal key) ══');
const pres = new Map();
for (const { q, a, p } of FAM) {
  const sp = S.get(p).specOf;
  let n = 0; for (let j = 0; j < 1024; j++) if (j % 8 === 4 && sp[j] === uniKey) n++;
  pres.set(p, n);
  console.log(`  p=${String(p).padStart(8)} preserved: ${n}/128`);
}
console.log('\n══ BR4 — count by q ══');
const byQ = new Map();
for (const { q, a, p } of FAM) { if (!byQ.has(q)) byQ.set(q, []); byQ.get(q).push({ a, count: S.get(p).count }); }
for (const [q, rows] of byQ) console.log(`  q=${String(q).padStart(2)}  ${rows.map(r => `${r.a}:${r.count}`).join('  ')}`);
const singleQ = FAM.filter(({ q }) => MR(BigInt(q)));
const compQ = FAM.filter(({ q }) => !MR(BigInt(q)) && q > 1);
console.log(`  mean |S| — prime odd parts (${singleQ.length}): ${(singleQ.reduce((s,{p}) => s + S.get(p).count, 0) / singleQ.length).toFixed(1)}  composite (${compQ.length}): ${(compQ.reduce((s,{p}) => s + S.get(p).count, 0) / compQ.length).toFixed(1)}`);

// ══ Phase B: T2 sweep — square-q + controls, a∈[12,22], p<4e7 ══
console.log('\n══ T2 rerun — square-q sweep ══');
const SQ = [];
for (let s = 3; s <= 63; s += 2) { const q = s * s;
  for (let a = 12; a <= 22; a++) {
    const p = Number(BigInt(q) * (1n << BigInt(a)) + 1n);
    if (p < 4e7 && MR(BigInt(p))) SQ.push({ q, a, p });
  }
}
console.log(`square-q primes found: ${SQ.length}`);
const T2 = [];
for (const { q, a, p } of SQ) {
  const t0 = Date.now();
  const r = census(BigInt(p), trueRoot);
  let n = 0; for (let j = 0; j < 1024; j++) if (j % 8 === 4 && r.specOf[j] === uniKey) n++;
  T2.push({ q, a, p, count: r.count, pres: n });
  console.log(`  q=${q} a=${a} p=${String(p).padStart(9)} |S|=${String(r.count).padStart(3)} pres=${n}/128 (${((Date.now()-t0)/1000).toFixed(1)}s)`);
}
const allT2 = [...FAM.map(({ q, a, p }) => ({ q, a, p, count: S.get(p).count, pres: pres.get(p) })), ...T2];
const full = allT2.filter(r => r.pres === 128);
console.log(`\nfull preservation (128/128): ${full.length}/${allT2.length} frames`);
for (const r of full) console.log(`   q=${r.q} a=${r.a} p=${r.p}`);

// ══ Phase C: T3 correlations on the 55-frame set ══
console.log('\n══ T3 rerun — correlations ══');
const corr = (xs, ys) => { const n = xs.length, mx = xs.reduce((a,b)=>a+b)/n, my = ys.reduce((a,b)=>a+b)/n;
  let sxy = 0, sx = 0, sy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i]-mx)*(ys[i]-my); sx += (xs[i]-mx)**2; sy += (ys[i]-my)**2; }
  return sxy / Math.sqrt(sx * sy); };
const cnts = allT2.map(r => r.count);
const taup = allT2.map(r => tau(BigInt(r.p) - 1n));
const tauq = allT2.map(r => tau(BigInt(r.q)));
const omq  = allT2.map(r => pfactors(BigInt(r.q)).length);
const aa   = allT2.map(r => r.a);
const lq   = allT2.map(r => Math.log(r.q));
console.log(`  corr(|S|, τ(p−1)) = ${corr(cnts, taup).toFixed(3)}`);
console.log(`  corr(|S|, τ(q))   = ${corr(cnts, tauq).toFixed(3)}`);
console.log(`  corr(|S|, ω(q))   = ${corr(cnts, omq).toFixed(3)}`);
console.log(`  corr(|S|, a)      = ${corr(cnts, aa).toFixed(3)}`);
console.log(`  corr(|S|, log q)  = ${corr(cnts, lq).toFixed(3)}`);

// ══ Phase D: MISSING-TWELVE-C corrupt entries ══
console.log('\n══ MISSING-TWELVE table re-measure ══');
for (const p of [786433, 61441]) {
  const r = census(BigInt(p), trueRoot);
  const gb = buggyRoot(BigInt(p));
  console.log(`  p=${p}: |S|=${r.count} (odd=${r.count-r.even} even=${r.even}) g=${r.G0} (buggy g0=${gb})`);
}
