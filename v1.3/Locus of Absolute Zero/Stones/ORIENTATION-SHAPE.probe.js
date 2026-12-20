'use strict';
// ORIENTATION-SHAPE.probe.js — the boundary characterization of O, the
// anti-mirror (sine) channel. Two open edges from SECOND-CHANNEL:
//   (i) does O have an e*-analog — a distinguished vanishing modulus?
//   (ii) does sign O aggregate into a stratum-level classification?
// Answer to both: NO — and the asymmetry is the finding. w's zero was
// LEVEL-selected (the σ-sample aligning to C at 4·m0(m−1) ≡ n); O's zeros
// are ORBIT-local thinness — the orbit j·odd is mirror-STABLE under
// x ↦ C−x (v₂(C) = 2+v₂(m0) > v₂(j) preserves the 2-adic family), and at
// e ≲ 2^{v₂+2} the whole orbit collapses into mirror-paired classes and
// jv self-cancels. Above the thin zone O is alive at every level, with no
// coherence transition anywhere.
//
//   OS1  no stratum-wide O-zero above the thin zone — every zero sits at
//        k ≤ max(v₂(j)+2, v₂C); NO distinguished modulus (w's e* has no
//        analog: w's zero was level-selected alignment; O's zeros are
//        orbit/axis collapse)
//   OS2  three verbatim thin-zone mechanisms:
//        (a) k ≤ v₂C ⟹ C ≡ 0 mod e ⟹ cc[−x]=cc[x] on ALL evens ⟹
//            jv anti-part ≡ 0 — the sine channel DIES GLOBALLY while the
//            axis is unresolved (O's real zero-law)
//        (b) k ≤ v₂(j)+1 ⟹ orbit single-class ⟹ jv constant ⟹ O=0
//        (c) k = v₂(j)+2 ⟹ orbit two antipodal classes ⟹ jv alternates ±v
//   OS3  sign O never ±-rep coherent — ~50/50 at every stratum/level/frame
//   OS4  |O| and w²+O² not stratum-uniform — no magnitude law
//   OS5  sign O not level-stable — a genuine (j,e)-function, not an
//        element invariant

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
  return { bc, ind, m0: ind[2] };
};
const foldB = (v, s, e, wts) => { const n = e / 2, k = new Int32Array(n);
  for (let j = 0; j < v.length; j++) { const r = (((j + s) % e) + e) % e;
    k[r % n] += wts[(r / n) | 0] * v[j]; } return k; };
const unitsum = (k, hi) => { let s = 0;
  for (let j = 1; j < hi; j += 2) s += k[j]; return s; };

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };
const B = { b: 2, winLo: 3, winHi: 13, MOD: 8192 };
const FRAMES = [12289, 61441, 147457];

const Oramp = (cc, e, j) => { const n = e / 2; let s = 0;
  for (let t = 1; t < n; t++) if (t !== n / 2)
    s += (n / 2 - t) * (cc[(j * t) % e] - cc[(j * t + n) % e]);
  return s; };

// OS1: no stratum-wide O-zero above the thin zone
{
  let hiZero = [], zones = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), vC = v2(4 * bs.m0);
    const byS = {};
    for (let j = 2; j < 500; j += 2) (byS[v2(j)] ||= []).push(j);
    for (const [s, js] of Object.entries(byS)) {
      const sv = +s, thinMax = Math.max(sv + 2, vC);
      for (let k = 3; k <= 11; k++) {
        const e = 2 ** k, cc = bs.bc[e];
        if (js.every(j => Oramp(cc, e, j) === 0)) {
          zones++;
          if (k > thinMax) hiZero.push(`p=${p} s=${sv} k=${k}`);
        }
      }
    }
  }
  check(`OS1 every stratum-wide O-zero at k ≤ max(v₂+2, v₂C) — ${zones} zeros, ${hiZero.length} above the bound`, hiZero.length === 0);
}

// OS2: the three thin-zone mechanisms, all verbatim
{
  // (a) k ≤ v₂C ⟹ C ≡ 0 ⟹ cc[−x]=cc[x] on evens ⟹ jv anti-part ≡ 0
  let aBad = 0, aN = 0, aAlive = 0, aN2 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), vC = v2(4 * bs.m0);
    for (let k = 3; k <= vC; k++) {
      const e = 2 ** k, cc = bs.bc[e];
      for (let x = 0; x < e; x += 2) { aN++; if (cc[(e - x) % e] !== cc[x]) aBad++; }
    }
    for (const k of [vC + 1, vC + 2]) {
      const e = 2 ** k, n = e / 2, cc = bs.bc[e];
      for (let j = 2; j < 200; j += 2) {
        aN2++;
        let anti = 0;
        for (let t = 1; t < n; t += 2)
          anti += Math.abs((cc[(j*t)%e]-cc[(j*t+n)%e]) - (cc[(j*((n-t)%n))%e]-cc[(j*((n-t)%n)+n)%e]));
        if (anti) aAlive++;
      }
    }
  }
  check(`OS2a k≤v₂C ⟹ cc even ⟹ jv anti-part ≡ 0 (${aBad}/${aN} cc fails; above v₂C anti-part alive ${aAlive}/${aN2})`,
    aBad === 0 && aAlive > aN2 * 0.8);

  // (b) k ≤ s+1 ⟹ orbit single-class ⟹ jv constant on odd t
  let bBad = 0, bN = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 2; j < 300; j += 2) {
      const s = v2(j);
      for (let k = s + 1 >= 3 ? 3 : 3; k <= Math.min(s + 1, 11); k++) {
        const e = 2 ** k, n = e / 2, cc = bs.bc[e];
        const vals = new Set();
        for (let t = 1; t < n; t += 2) vals.add(cc[(j * t) % e] - cc[(j * t + n) % e]);
        bN++; if (vals.size > 1) bBad++;
      }
    }
  }
  check(`OS2b k≤v₂(j)+1 ⟹ orbit single-class ⟹ jv constant on odd t (${bBad}/${bN} non-constant)`, bBad === 0);

  // (c) k = s+2 ⟹ orbit two antipodal classes ⟹ jv alternates ±v on odd t
  let cBad = 0, cN = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 2; j < 300; j += 2) {
      const s = v2(j), k = s + 2;
      if (k > 11) continue;
      const e = 2 ** k, n = e / 2, cc = bs.bc[e];
      const v = cc[j % e] - cc[(j + n) % e];   // = jv[1]
      for (let t = 1; t < n; t += 2) {
        cN++;
        const expect = (t % 4 === 1) ? v : -v;  // jt ≡ j ⟺ t ≡ 1 mod 4
        if (cc[(j * t) % e] - cc[(j * t + n) % e] !== expect) cBad++;
      }
    }
  }
  check(`OS2c k=v₂(j)+2 ⟹ orbit two antipodal classes ⟹ jv alternates ±v (${cBad}/${cN} fail)`, cBad === 0);
}

// OS3: sign O never ±-rep coherent
{
  let worst = 0, tot3 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (const d of [2, 6, 10, 14, 22]) {
      const js = [];
      for (let j = 2; j < pm1 / 2 && js.length < 60; j += 2)
        if (gcdN(j, pm1) === d) js.push(j);
      if (js.length < 10) continue;
      for (let k = 6; k <= 11; k++) {
        const e = 2 ** k, cc = bs.bc[e];
        const sg = js.map(j => Math.sign(Oramp(cc, e, j))).filter(x => x);
        if (!sg.length) continue;
        const mx = Math.max(sg.filter(x => x > 0).length, sg.filter(x => x < 0).length);
        worst = Math.max(worst, mx / sg.length); tot3++;
      }
    }
  }
  check(`OS3 sign O never ±-rep coherent (max majority ${(100 * worst).toFixed(0)}% over ${tot3} stratum-levels)`, worst < 0.8);
}

// OS4: |O| and w²+O² not stratum-uniform
{
  let uniform = 0, tot4 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    for (const e of [256, 1024]) {
      const n = e / 2, cc = bs.bc[e];
      const byD = {};
      for (let j = 2; j < 500; j += 2) {
        const d = gcdN(j, pm1);
        const mj = m0 * invMod(j, pm1) % pm1;
        const jv = new Int32Array(n);
        for (let t = 0; t < n; t++) jv[t] = cc[(j * t) % e] - cc[(j * t + n) % e];
        const w = unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2);
        const o = Oramp(cc, e, j);
        (byD[d] ||= []).push([Math.abs(o), w * w + o * o]);
      }
      for (const v of Object.values(byD)) {
        if (v.length < 6) continue;
        tot4++;
        if (new Set(v.map(x => x[0])).size <= 2 || new Set(v.map(x => x[1])).size <= 2) uniform++;
      }
    }
  }
  check(`OS4 |O| and w²+O² not stratum-uniform (${uniform}/${tot4} near-uniform)`, uniform === 0);
}

// OS5: sign O not level-stable
{
  let stable = 0, tot5 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 2; j < 600; j += 4) {
      if (j % 4 !== 2) continue;
      const signs = [];
      for (let k = 5; k <= 11; k++) {
        const o = Oramp(bs.bc[2 ** k], 2 ** k, j);
        if (o) signs.push(Math.sign(o));
      }
      if (signs.length >= 3) { tot5++; if (new Set(signs).size === 1) stable++; }
    }
  }
  check(`OS5 sign O not a level-stable element-invariant (${stable}/${tot5} stable)`, stable / tot5 < 0.1);
}

console.log(`\n${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
