'use strict';
// Control: same census with the BUGGY Legendre-only root test — must
// reproduce the published artifacts to isolate the fix as sole delta.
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
// universal key must come from a clean census of 65537 — g=3 primitive there either way
const SK = census(65537n, buggyRoot);
// v2=2 stratum key at Fermat
const v2key = SK.specOf[4];
const FAM = [];
for (let q = 1; q <= 63; q += 2) for (let a = 12; a <= 17; a++) {
  const p = Number(BigInt(q) * (1n << BigInt(a)) + 1n);
  if (MR(BigInt(p))) FAM.push({ q, a, p });
}
console.log('══ buggy-side preservation (v2=2 fiber → its own frame key) ══');
for (const { q, a, p } of FAM) {
  const r = census(BigInt(p), buggyRoot);
  let n = 0; for (let j = 0; j < 1024; j++) if (j % 8 === 4 && r.specOf[j] === v2key) n++;
  console.log(`  p=${String(p).padStart(8)} |S|=${String(r.count).padStart(3)} pres=${n}/128 g=${r.G0} m0-ind2=${(() => { const i = new Int32Array(p); let x=1; for(let e=0;e<p-1;e++){i[x]=e;x=x*r.G0%p} return i[2]; })()}`);
}
