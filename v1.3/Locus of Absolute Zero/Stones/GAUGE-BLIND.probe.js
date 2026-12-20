'use strict';
// GAUGE-BLIND.probe.js — the even-sublattice blindness is gauge-theoretic,
// not information-theoretic. §10's last open edge.
//
// On even j the ENTIRE data difference between j and −j inside the fold is
// pure index-orientation: jv_{−j} = rev(jv_j). The instrument cannot see
// it because its shift-gauge couples s ↦ −s under j ↦ −j while σ is
// mirror-COVARIANT on the sampled (odd) lattice — every s-derived readout
// is forced blind. An EXTERNAL fixed frame sees the difference immediately
// (as a value difference, not a ±-channel). The blindness is self-inflicted.
//
//   GB1  jv_{−j}[t] = (−1)^j·jv_j[n−t] verbatim — index-reversal is the
//        whole distinction (evens: bare reversal; odds: negated reversal)
//   GB2  σ_{n−t}(e−s) = σ_t(s) verbatim on ODD t, every level; unique
//        defect at self-mirror t=0 is ANTI-covariant (σ_0(e−s)=−σ_0(s))
//        and never enters the odd sample
//   GB3  s(−j) ≡ −s(j) verbatim ⟹ every σ-derived readout is covariant
//        ⟹ blind on evens — incl. random covariant weight families
//   GB4  sharpness: fixed external s separates (−j, j) on evens (~91%);
//        separation is value-generic (~10% exact −1) — the sign is real
//        and ordered in the data; only s-derived frames cannot see it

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
const B = { b: 2, winLo: 3, winHi: 13, MOD: 8192 };
const FRAMES = [12289, 61441, 147457];

// GB1: jv_{−j} = (−1)^j·rev(jv_j) — the reversal is the whole distinction
{
  let bad = [], n1 = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 2; j < 800; j++) {
      const jn = pm1 - j, sgn = j % 2 ? -1 : 1;
      for (let k = 3; k <= 10; k++) {
        const e = 2 ** k, n = e / 2, cc = bs.bc[e];
        for (let t = 1; t < n - 1; t++) {              // off self-mirror sites
          const a = cc[(jn * t) % e] - cc[(jn * t + n) % e];
          const b = cc[(j * ((n - t) % n)) % e] - cc[(j * ((n - t) % n) + n) % e];
          n1++; if (a !== sgn * b) { bad.push(`${p} j=${j} e=${e} t=${t}`); break; }
        }
      }
    }
  }
  check(`GB1 jv_{−j} = (−1)^j·rev(jv_j) verbatim (${n1} measurements)`, bad.length === 0);
}

// GB2: σ mirror-covariance — verbatim on odd t; unique defect t=0 (anti, unsampled)
{
  let covBad = 0, covN = 0, defZero = 0, defOther = [];
  for (let k = 3; k <= 12; k++) {
    const e = 2 ** k, n = e / 2;
    for (let s = 0; s < e; s += 2) for (let t = 0; t < n; t++) {
      const r = (t + s) % e; if (r === 0 || r === n) continue;   // σ boundary
      const a = (r / n | 0) === 0 ? 1 : -1;
      const tn = (n - t) % n, sn = (e - s) % e;
      const r2 = (tn + sn) % e; if (r2 === 0 || r2 === n) continue;
      const b = (r2 / n | 0) === 0 ? 1 : -1;
      covN++;
      if (a !== b) { covBad++; if (t === 0) defZero++; else defOther.push(`e=${e} s=${s} t=${t}`); }
    }
  }
  check(`GB2 σ_{n−t}(e−s)=σ_t(s) verbatim on the sampled lattice — all ${covBad}/${covN} defects at self-mirror t=0, none on odd t`,
    defOther.length === 0 && defZero === covBad && covBad > 0);
}

// GB3: s(−j) ≡ −s(j) verbatim + canonical w blind + arbitrary covariant weights blind
{
  let gBad = 0, gN = 0, wBad = 0, wN = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    for (let j = 2; j < 600; j += 2) {
      const jn = pm1 - j;
      const mj = m0 * invMod(j, pm1) % pm1, mjn = m0 * invMod(jn, pm1) % pm1;
      for (let k = 3; k <= 10; k++) {
        const e = 2 ** k, n = e / 2, cc = bs.bc[e];
        gN++;
        if (((2 * mj) % e + (2 * mjn) % e) % e !== 0) gBad++;
        const s = (2 * mj) % e, sn = (2 * mjn) % e;
        const sig = (t, sv) => ((((t + sv) % e + e) % e) / n | 0) === 0 ? 1 : -1;
        let a = 0, b = 0;
        for (let t = 1; t < n; t += 2) {
          a += sig(t, s) * (cc[(j * t) % e] - cc[(j * t + n) % e]);
          b += sig(t, sn) * (cc[(jn * t) % e] - cc[(jn * t + n) % e]);
        }
        wN++; if (a !== b) wBad++;
      }
    }
  }
  check(`GB3 s(−j)≡−s(j) verbatim (${gBad}/${gN}) and canonical w blind on evens (${wBad}/${wN})`,
    gBad === 0 && wBad === 0);

  let thmBad = 0, thmN = 0, seed = 12345;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), m0 = bs.m0;
    for (let trial = 0; trial < 20; trial++) {
      const k = 4 + (trial % 6), e = 2 ** k, n = e / 2, cc = bs.bc[e];
      const A = new Map();
      for (let s = 0; s < e; s += 2) {
        A.set(s, new Int32Array(n));
        for (let t = 0; t < n; t++) A.get(s)[t] = Math.floor(rnd() * 21) - 10;
      }
      for (const [s, arr] of [...A]) {
        const sn = (e - s) % e;
        if (!A.has(sn)) A.set(sn, new Int32Array(n));
        for (let t = 0; t < n; t++) A.get(sn)[(n - t) % n] = arr[t];
      }
      for (const j of [2, 4, 6, 10, 14, 22]) {
        const jn = pm1 - j;
        const mj = m0 * invMod(j, pm1) % pm1, mjn = m0 * invMod(jn, pm1) % pm1;
        const s = (2 * mj) % e, sn = (2 * mjn) % e;
        let Wa = 0, Wb = 0;
        for (let t = 0; t < n; t++) {
          Wa += A.get(s)[t] * (cc[(j * t) % e] - cc[(j * t + n) % e]);
          Wb += A.get(sn)[t] * (cc[(jn * t) % e] - cc[(jn * t + n) % e]);
        }
        thmN++; if (Wa !== Wb) thmBad++;
      }
    }
  }
  check(`GB3b every mirror-covariant weight family blind on evens (${thmBad}/${thmN}, random sweep)`, thmBad === 0);
}

// GB4: the escape — fixed external coordinate frame sees the sign
{
  let seen = 0, tot = 0, negExact = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    for (let j = 2; j < 200; j += 2) {
      const jn = pm1 - j;
      for (let k = 4; k <= 9; k++) {
        const e = 2 ** k, n = e / 2, cc = bs.bc[e];
        const jv = new Int32Array(n), jvn = new Int32Array(n);
        for (let t = 0; t < n; t++) {
          jv[t] = cc[(j * t) % e] - cc[(j * t + n) % e];
          jvn[t] = cc[(jn * t) % e] - cc[(jn * t + n) % e];
        }
        for (let s = 0; s < e; s += 2) {
          const sig = t => ((((t + s) % e + e) % e) / n | 0) === 0 ? 1 : -1;
          let a = 0, b = 0;
          for (let t = 1; t < n; t += 2) { a += sig(t) * jv[t]; b += sig(t) * jvn[t]; }
          tot++;
          if (a !== b) { seen++; if (b === -a) negExact++; }
        }
      }
    }
  }
  check(`GB4 fixed-s frame separates evens ${seen}/${tot} (${(100 * seen / tot).toFixed(1)}%), only ${negExact} exact −1 — value-separation, not ±-channel`,
    seen / tot > 0.8 && negExact / seen < 0.2);
}

console.log(`\n${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
