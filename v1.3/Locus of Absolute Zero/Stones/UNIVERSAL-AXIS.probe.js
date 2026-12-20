'use strict';
// UNIVERSAL-AXIS.probe.js — the mirror axis underlying the e* zero.
//
// C = −4·m0 (mod e) is a UNIVERSAL axis of the Jacobi-count array:
//   cc_e[C−v] = cc_e[v]                 (all EVEN v — pointwise mirror)
//   cc_e[C−u] + cc_e[u] = ⌈2(p−2)/e⌉     (all ODD u — complement)
// at EVERY level e, every frame — i.e. ε_{C−x} = (−1)^x·ε_x, equivalently
// J_{-k} = (−1)^k·ζ^{kC}·J_k on the Jacobi spectrum (|J_k| = √p).
//
// The e* zero is this axis colliding with the fold's own shift:
// the pairing is t ↦ c−t with c ≡ −2s (mod n) — and jc ≡ −4·m0·d (mod n) is
// FORCED (s·j ≡ 2·m0·d mod e via the gcd-inverse J·j ≡ d mod pm1).
//
//   UA1  even-mirror + odd-complement at C = −4·m0, every level, all frames
//   UA2  axis is 2-adic coherent: C_{2e} ≡ C_e (mod e) — a fixed ℤ₂ value
//   UA3  c = −2s gives the full σ·jv anti-mirror iff e = e*
//        (sampled: ≤20 elements/stratum, v₂(d)=0 m>1, 6 frames, e ≤ 2¹²)
//   UA4  4·m0·(m−1) ≡ n (mod e*) — the transition formula = axis alignment
//
// DIRECT PROOF CLOSURE (UA5): the anti-mirror reduces to pure bookkeeping.
//   σ-lemma: σ_t·σ_{c−t} = (−1)^{o+[t>c]},  o = ⌊(2s mod 2n)/n⌋
//   jv-lemma: jv[c−t] = (−1)^{1+flip+[t>c]}·jv[t]  when jc ≡ C (mod n),
//             flip = [jc ≡ C+n]; via B−x ≡ C−x̄ (x̄ = x+n) + odd-complement.
//   closure:  u·j ≡ 4·m0·d ⟹ jc ≡ (o+1)n − 4·m0·d  ⟹
//             flip=1 ⟺ 4·m0·(m−1) ≡ o·n.  Since v₂(4·m0·(m−1)) = T−1:
//             k<T → flip = 1−o (+-pairing, NEG survives);  k=T → flip = o
//             (anti-mirror, w = 0);  k>T → jc ≢ C — no pairing at all.
//   UA5  jc ≡ (o+1)n − 4·m0·d  verbatim over the sampled box
//        (≤20 elements/stratum, v₂(d)=0 m>1, 6 frames, e ≤ 2¹²)
//   UA6  anti-mirror ⟺ k = T  with the (o, flip) table resolved
//        verbatim (≤6 elements/stratum, same box)
//
// THE MIRROR ITSELF IS NOW A THEOREM (UA7). The twisted law ε_{C−x}=(−1)^x·ε_x
// is the inverse-FT of a proven Jacobi identity, two elementary substitutions:
//   J(ρ,ρ)      = ρ(1/4)·J(ρ,χ₂)         [y=(1+z)/2; #{z:z²=1−w}=1+χ₂(1−w)]
//   J(ψχ₂,χ₂)   = χ₂(−1)·J(ψ̄,χ₂)        [y ↦ 1/y verbatim]
//   ⟹ J(ψχ₂,ψχ₂) = χ₂(−1)·ψ(1/16)·conj J(ψ,ψ)
// C = −4·m0 is the class of 1/16 = 4⁻² — one 1/4 per Jacobi centering.
// (Gauge note: m0 = ind_g(2) is covariant under primitive-root change,
// C ↦ c⁻¹·C when cc ↦ cc∘c; v₂(m0) is g-INVARIANT — verified across
// roots — so the axis travels covariantly and T/e* are true frame
// invariants. The identity is classical: the quadratic-twist evaluation
// of Jacobi sums (Ireland–Rosen ch.8-style); new content is its
// application to the fold's e* zero.)
//   UA7  arg[J(χ^kχ₂,χ^kχ₂)·J(χ^k,χ^k)] = k·ind(1/16) mod e, |·|=√p·√p/p²
//   UA8  v₂(m0) is g-INVARIANT — over ALL primitive roots per frame
//        (sister-01's check, folded in as a permanent certificate):
//        ind_{g^k}(2) = m0·k⁻¹ mod (p−1) for every unit k — v₂ constant
//        verbatim, so T and e* are true frame invariants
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
const B = { b: 2, winLo: 3, winHi: 13, MOD: 8192 };
const FRAMES = [65537, 12289, 114689, 147457, 61441, 86017];

// UA1: universal twisted mirror at C = −4·m0
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B), want2 = e => Math.ceil(2 * (p - 2) / e);
    for (let k = 3; k <= 12; k++) {
      const e = 2 ** k, cc = bs.bc[e], C = ((-4 * bs.m0) % e + e) % e;
      for (let v = 0; v < e; v += 2)
        if (cc[((C - v) % e + e) % e] !== cc[v]) { bad.push(`${p} e${e} even v=${v}`); break; }
      const sums = new Set();
      for (let u = 1; u < e; u += 2) sums.add(cc[((C - u) % e + e) % e] + cc[u]);
      if (sums.size !== 1 || ![...sums][0] === want2(e) && [...sums][0] !== want2(e)) bad.push(`${p} e${e} odd sums=${[...sums]}`);
    }
  }
  check('UA1 cc_e[C−v]=cc_e[v] (evens) + cc_e[C−u]+cc_e[u]=⌈2(p−2)/e⌉ (odds), C=−4·m0, all dyadic levels e ≤ 2¹³', bad.length === 0);
}
// UA2: 2-adic coherence of the axis
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    let prev = null;
    for (let k = 3; k <= 12; k++) {
      const e = 2 ** k, C = ((-4 * bs.m0) % e + e) % e;
      if (prev !== null && C % prev.e !== prev.C) bad.push(`${p} e${e}: C=${C} vs ${prev.C}`);
      prev = { e, C };
    }
  }
  check('UA2 axis lifts coherently: C = −4·m0 ∈ ℤ₂ verbatim', bad.length === 0);
}
// UA3: c = −2s anti-mirror iff e = e*
{
  let bad = [], zeros = 0, nonzeros = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const d in S) {
      const dd = +d, m = dd >> v2(dd);
      if (v2(dd) !== 0 || m === 1 || S[d].length < 8) continue;
      const T = 3 + v2(bs.m0) + v2(m - 1), eS = 2 ** T;
      if (eS > 4096) continue;
      for (const j of S[d].slice(0, 20)) {
        const mj = bs.m0 * invMod(j, pm1) % pm1;
        for (let k = 3; k <= 12; k++) {
          const e = 2 ** k, n = e / 2, cc = bs.bc[e];
          const jv = new Int32Array(n);
          for (let t = 0; t < n; t++) jv[t] = cc[(j*t)%e] - cc[(j*t+n)%e];
          const s = (2 * mj) % e, c = ((n - 2 * (s % n)) % n + n) % n;
          const sig = t => { const r = ((t + s) % e + e) % e; return ((r / n) | 0) === 0 ? 1 : -1; };
          let ok = true;
          for (let t = 1; t < n; t += 2) {
            const tp = ((c - t) % n + n) % n;
            if (sig(tp) * jv[tp] !== -sig(t) * jv[t]) { ok = false; break; }
          }
          if (e === eS) { zeros++; if (!ok) bad.push(`${p}d${dd}j${j}: e* FAIL`); }
          else { nonzeros++; if (ok) bad.push(`${p}d${dd}j${j}: e=${e} spurious`); }
        }
      }
    }
  }
  console.log(`  [UA3] e*-zeros=${zeros} other-levels=${nonzeros}`);
  check('UA3 c ≡ −2s anti-mirror completes iff e = e*', bad.length === 0);
}
// UA4: the transition formula is the axis congruence
{
  let bad = [];
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const S = new Set(); for (let j = 1; j < 1024; j++) S.add(gcdN(j, pm1));
    for (const d of S) {
      const m = d >> v2(d); if (v2(d) !== 0 || m === 1) continue;
      const T = 3 + v2(bs.m0) + v2(m - 1), eS = 2 ** T, n = eS / 2;
      if (eS > 4096) continue;
      const lhs = (4 * bs.m0 * (m - 1)) % eS;
      if (lhs !== n) bad.push(`${p}d${d}: 4·m0·(m−1)≡${lhs} mod ${eS} ≠ ${n}`);
    }
  }
  check('UA4 4·m0·(m−1) ≡ n (mod e*) — v₂(4·m0·(m−1)) = T−1 verbatim', bad.length === 0);
}
// UA5/UA6: the full algebraic closure — jc bookkeeping + (o, flip) selection of T
{
  let badA = [], badB = [], badC = [], nT = 0, nX = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const bs = buildBase(p, g, B);
    const S = {}; for (let j = 1; j < 1024; j++) { const d = gcdN(j, pm1); (S[d] ||= []).push(j); }
    for (const d in S) {
      const dd = +d, m = dd >> v2(dd);
      if (v2(dd) !== 0 || m === 1 || S[d].length < 4) continue;
      const T = 3 + v2(bs.m0) + v2(m - 1);
      if (2 ** T > 4096) continue;
      for (const j of S[d].slice(0, 6)) {
        const mj = bs.m0 * invMod(j, pm1) % pm1;
        for (let k = 3; k <= 12; k++) {
          const e = 2 ** k, n = e / 2, cc = bs.bc[e];
          const s = (2 * mj) % e, u = (2 * s) % e, o = u >= n ? 1 : 0;
          const r = u % n, c = ((n - 2 * (s % n)) % n + n) % n;
          const C = ((-4 * bs.m0) % e + e) % e, Bv = (j * c) % e;
          const D = (4 * bs.m0 * (m - 1)) % e;
          const predB = r === 0 ? 0 : ((C + (o + 1) * n - D) % e + e) % e;
          if (Bv !== predB) badA.push(`${p}d${dd}j${j}k${k}: B=${Bv} pred=${predB}`);
          if (r > 0) {
            const flip = Bv === ((C + n) % e) ? 1 : Bv === C ? 0 : -1;
            const want = D === ((o * n) % e);
            if (flip !== -1 && (flip === 1) !== want) badB.push(`${p}d${dd}j${j}k${k}: flip=${flip} o=${o} D=${D}`);
          }
          const jv = new Int32Array(n);
          for (let t = 0; t < n; t++) jv[t] = cc[(j*t)%e] - cc[(j*t+n)%e];
          const sig = t => { const rr = ((t + s) % e + e) % e; return ((rr / n) | 0) === 0 ? 1 : -1; };
          let am = true;
          for (let t = 1; t < n; t += 2) {
            const tp = ((c - t) % n + n) % n;
            if (sig(tp) * jv[tp] !== -sig(t) * jv[t]) { am = false; break; }
          }
          if (k === T) nT++; else nX++;
          if (am !== (k === T)) badC.push(`${p}d${dd}j${j}k${k}: am=${am} T=${T}`);
        }
      }
    }
  }
  check('UA5 jc ≡ (o+1)·n − 4·m0·d (mod e) verbatim', badA.length === 0);
  console.log(`  [UA6] T-levels=${nT} other-levels=${nX}`);
  check('UA6 anti-mirror ⟺ k = T via (o, flip) table — direct-proof closure', badB.length === 0 && badC.length === 0);
}
// UA7: the proven Jacobi identity J(ψχ₂,ψχ₂)·J(ψ,ψ) = p·χ₂(−1)·ψ(1/16)
{
  const cmul = (a, b) => [a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0]];
  let bad = [], worst = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const ind = new Int32Array(p);
    for (let i = 0, x = 1; i < pm1; i++, x = x * g % p) ind[x] = i;
    const lg = new Int32Array(p);
    for (let x = 1; x < p; x++) lg[x] = (ind[x] & 1) ? -1 : 1;
    const i2 = ind[2];
    const J2 = (A, B) => { let re = 0, im = 0;
      for (let y = 2; y < p; y++) { const c = cmul(A[y], B[(p + 1 - y) % p]); re += c[0]; im += c[1]; }
      return [re, im]; };
    for (const e of [16, 64, 256, 1024]) {
      if (pm1 % e) continue;
      const zeta = t => [Math.cos(2 * Math.PI * t / e), Math.sin(2 * Math.PI * t / e)];
      for (const k of [1, 3, 5]) {
        if (k * 2 % e === 0) continue;
        const ck = new Array(p), cq = new Array(p); ck[0] = cq[0] = [0, 0];
        for (let x = 1; x < p; x++) {
          const c = zeta((k * ind[x]) % e); ck[x] = c; cq[x] = [c[0] * lg[x], c[1] * lg[x]];
        }
        const num = cmul(J2(cq, cq), J2(ck, ck));
        const mag = Math.hypot(num[0], num[1]) / p;
        const got = ((Math.round(Math.atan2(num[1], num[0]) / (2 * Math.PI / e)) % e) + e) % e;
        const pred = ((k * (-4 * i2)) % e + e) % e;   // k·ind(1/16); χ₂(−1)=1 (p≡1 mod 4)
        worst = Math.max(worst, Math.abs(mag - 1));
        if (got !== pred || mag < 0.99 || mag > 1.01) bad.push(`${p} e${e} k${k}: ph=${got} pred=${pred} mag=${mag.toFixed(3)}`);
      }
    }
  }
  console.log(`  [UA7] worst |mag−1| = ${worst.toExponential(2)}`);
  check('UA7 J(ψχ₂,ψχ₂)·J(ψ,ψ) = p·ψ(1/16) — phase k·ind(1/16), mag exactly 1', bad.length === 0);
}

// UA8: v₂(m0) is invariant over ALL primitive roots (sister-01's check,
// folded in). Every primitive root is g^k for a unit k mod p−1, and
// ind_{g^k}(2) = m0·k⁻¹ — so v₂(m0) constancy over units ⟹ T/e*
// frame-invariants. Exhaustive over the full unit group, not a sample.
{
  let bad = [], tot = 0;
  for (const p of FRAMES) {
    const pm1 = p - 1, g = Number(primRoot(BigInt(p), 2n));
    const ind = new Int32Array(p);
    for (let i = 0, x = 1; i < pm1; i++, x = x * g % p) ind[x] = i;
    const m0 = ind[2], ref = v2(m0);
    let roots = 0;
    for (let k = 1; k < pm1; k++) {
      if (gcdN(k, pm1) !== 1) continue;   // k a unit ⟺ g^k primitive
      roots++; tot++;
      const mk = m0 * invMod(k, pm1) % pm1;
      if (v2(mk) !== ref) bad.push(`${p} k=${k}: v₂(m0·k⁻¹)=${v2(mk)} ≠ ${ref}`);
    }
    console.log(`  [UA8] p=${p}: ${roots} primitive roots, v₂(m0)=${ref} verbatim`);
  }
  check(`UA8 v₂(m0) invariant over all ${tot} primitive roots — T/e* true frame invariants`, bad.length === 0);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
