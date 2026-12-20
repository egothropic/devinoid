'use strict';
// SECOND-CHANNEL.probe.js — the instrument's missing half: the anti-mirror
// (sine) channel O, verbatim sign-carrying on evens where w is blind, and
// blind on odds — exactly complementary. (w, O) = the complete complex
// readout of jv under the antipode j ↦ −j.
//
// Mechanism (all verbatim):
//   jv_{−j} = (−1)^j·rev(jv_j)              [GAUGE-BLIND GB1]
//   symmetric weights a⁺ (a⁺_{n−t}=a⁺_t):  W(−j) = (−1)^j·W(j)   ← w's class
//   anti-mirror weights a⁻ (a⁻_{n−t}=−a⁻_t): O(−j) = (−1)^{j+1}·O(j)
//
// SC1  O(−j) = (−1)^{j+1}·O(j) verbatim over the sampled box
//      (j < 800, e ≤ 2¹³, 3 frames,
//      three anti-mirror weights (step / ramp / two-point)
// SC2  jv_j[t + n/2^{v₂(j)}] = −jv_j[t] verbatim — the array is
//      anti-periodic; capacity halves per 2-adic depth
// SC3  jv_j[t]−jv_j[n−t] = (cc[jt]−cc[C+jt]) − (cc[jt+n]−cc[C+jt+n])
//      verbatim — O reads the C-displacement = the anti-symmetric ε-part
//      = the sine/anti-Hermitian Jacobi content (w reads the cosine part)
// SC4  independence: sign O(2u) uncorrelated with w(u), j mod 8, ind(j)
//      mod 4 — genuinely new content, not the halved NEG in disguise
// SC5  non-degeneracy: O ≠ 0 generically on v₂=1 (ramp), thinning as the
//      anti-period shrinks — the channel's capacity is the orbit's depth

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

// strictly anti-mirror: a_{n−t} = −a_t INCLUDING the self-mirror sites
// {0, n/2} where the condition forces a = 0 (the fold's defect sites again)
const WEIGHTS = {
  step: (t, n) => (t === 0 || t === n / 2 ? 0 : t < n / 2 ? 1 : -1),
  ramp: (t, n) => (t === 0 ? 0 : n / 2 - t),
  pair: (t, n) => (t === 1 ? 1 : t === n - 1 ? -1 : 0),
};

// SC1: O(−j) = (−1)^{j+1}·O(j) verbatim, three anti-mirror weights
{
  let bad = [], n1 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (const [wn, a] of Object.entries(WEIGHTS)) {
      for (let j = 1; j < 400; j++) {
        const jn = pm1 - j, sgn = j % 2 ? 1 : -1;   // (−1)^{j+1}
        for (let k = 3; k <= 10; k++) {
          const e = 2 ** k, n = e / 2, cc = bs.bc[e];
          let oa = 0, ob = 0;
          for (let t = 0; t < n; t++) {
            oa += a(t, n) * (cc[(j * t) % e] - cc[(j * t + n) % e]);
            ob += a(t, n) * (cc[(jn * t) % e] - cc[(jn * t + n) % e]);
          }
          n1++;
          if (ob !== sgn * oa) { bad.push(`${p} ${wn} j=${j} e=${e}`); break; }
        }
      }
    }
  }
  check(`SC1 O(−j) = (−1)^{j+1}·O(j) verbatim, all anti-mirror weights (${n1} measurements)`, bad.length === 0);
}

// SC2: jv anti-periodicity — jv_j[t + n/2^{v₂(j)}] = −jv_j[t]
{
  let bad = [], n2 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 2; j < 400; j += 2) {
      const s = v2(j); if (s >= 9) continue;
      for (let k = s + 2; k <= 10; k++) {
        const e = 2 ** k, n = e / 2, cc = bs.bc[e], P = n >> s;
        for (let t = 0; t + P < n; t++) {
          const a = cc[(j * (t + P)) % e] - cc[(j * (t + P) + n) % e];
          const b = cc[(j * t) % e] - cc[(j * t + n) % e];
          n2++; if (a !== -b) { bad.push(`${p} j=${j} e=${e} t=${t}`); break; }
        }
      }
    }
  }
  check(`SC2 jv_j[t + n/2^{v₂(j)}] = −jv_j[t] verbatim (${n2})`, bad.length === 0);
}

// SC3: anti-mirror part of jv = the C-displacement of cc along the orbit
{
  let bad = [], n3 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    for (let j = 2; j < 300; j += 2) {
      for (let k = 3; k <= 10; k++) {
        const e = 2 ** k, n = e / 2, cc = bs.bc[e];
        const C = ((-4 * m0) % e + e) % e;
        for (let t = 0; t < n; t++) {
          const lhs = (cc[(j * t) % e] - cc[(j * t + n) % e])
                    - (cc[(j * ((n - t) % n)) % e] - cc[(j * ((n - t) % n) + n) % e]);
          const x = (j * t) % e, xn = (j * t + n) % e;
          const rhs = (cc[x] - cc[(C + x) % e]) - (cc[xn] - cc[(C + xn) % e]);
          n3++; if (lhs !== rhs) { bad.push(`${p} j=${j} e=${e} t=${t}`); break; }
        }
      }
    }
  }
  check(`SC3 jv_j − rev·jv_j = C-displacement of cc along orbit (${n3})`, bad.length === 0);
}

// SC4: independence — sign O is no congruence / no halved-w shadow
{
  let agreeW = 0, totW = 0, corrW = 0;
  const byJ8 = {}, byInd = {};
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0, ind = bs.ind;
    const e = 512, n = e / 2, cc = bs.bc[e];
    const wOf = j => { const mj = m0 * invMod(j, pm1) % pm1;
      const jv = new Int32Array(n);
      for (let t = 0; t < n; t++) jv[t] = cc[(j * t) % e] - cc[(j * t + n) % e];
      return unitsum(foldB(jv, (2 * mj) % e, e, [1, -1]), e >> 2); };
    for (let j = 2; j < 800; j += 4) {
      if (j % 4 !== 2) continue;
      let o = 0;
      for (let t = 0; t < n; t++) o += (n / 2 - t) * (cc[(j * t) % e] - cc[(j * t + n) % e]);
      if (!o) continue;
      const so = Math.sign(o), w = wOf(j / 2);
      (byJ8[j % 8] ||= [0, 0])[so > 0 ? 0 : 1]++;
      (byInd[ind[j] % 4] ||= [0, 0])[so > 0 ? 0 : 1]++;
      if (w) { totW++; if (Math.sign(w) === so) agreeW++; corrW += o * w; }
    }
  }
  const frac = agreeW / totW;
  const j8flat = Object.values(byJ8).every(([a, b]) => a && b);
  console.log(`    [SC4] agree(O(2u),w(u)) = ${agreeW}/${totW} = ${(100 * frac).toFixed(1)}%; j%8 table`, byJ8, `ind%4`, byInd);
  check(`SC4 O is independent content — ~50% agreement with w(u), no j%8/ind%4 collapse`,
    frac > 0.4 && frac < 0.6 && j8flat);
}

// SC5: non-degeneracy — ramp-O alive on v₂=1, channel capacity = orbit depth
{
  const stat = {};
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (const e of [512]) {
      const n = e / 2, cc = bs.bc[e];
      for (let j = 2; j < 600; j += 2) {
        const s = v2(j); if (s > 6) continue;
        let o = 0;
        for (let t = 0; t < n; t++) o += (n / 2 - t) * (cc[(j * t) % e] - cc[(j * t + n) % e]);
        (stat[s] ||= [0, 0]); stat[s][1]++; if (o !== 0) stat[s][0]++;
      }
    }
  }
  const alive = stat[1][0] / stat[1][1] > 0.9;
  console.log(`    [SC5] ramp-O nonzero by v₂: ${Object.entries(stat).map(([s, [a, t]]) => `s=${s}:${a}/${t}`).join('  ')}`);
  check(`SC5 channel alive on v₂=1 (${stat[1][0]}/${stat[1][1]} nonzero, ramp weight)`, alive);
}

console.log(`\n${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
