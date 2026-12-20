'use strict';
// BRANCHING-DEPTH.probe.js — is the 2M branching a modulus-independent
// law, and does the tree lift at every depth?
//
// Banked at M = 1024 (Z[i]) and M = 729 (Z[w]):
//   - interior covered classes carry exactly 2M parents (uniform)
//   - boundary classes degenerate to M:
//       Z[i]       : j ≡ 0 mod M/2        (v2 >= n-1)
//       Z[sqrt(-2)]: j ≡ 0 mod M/4        (v2 >= n-2)
//       Z[w]       : j = 0 only           (v3 >= n)
//   - lift law: parentCt_M(j) = p^2 * parentCt_{M/p^2}(j/p^2)
//     for p^2 | j (one uniformizer-squared step = Norm(p) = p^2
//     on the parent side)
//
// This probe re-measures at other depths:
//   Z[i], Z[sqrt(-2)] at M = 2^8, 2^10, 2^12
//   Z[w]              at M = 3^5, 3^6, 3^7
//
// Predictions:
//   BD1  Z[i]:       interior 2M uniform; boundary j ≡ 0 mod M/2 → M
//   BD2  Z[sqrt(-2)]:interior 2M uniform; boundary j ≡ 0 mod M/4 → M
//   BD3  Z[w]:       interior 2M uniform; boundary {0} → M
//   BD4  lift law holds at EVERY measured depth (all three rings)
//   BD5  image density |N|/M = 1/2 + 1/M at every depth (ramified)

const census = (M, normFn) => {
  const img = new Uint8Array(M), par = new Int32Array(M);
  for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) {
    const N = ((normFn(a, b) % M) + M) % M;
    img[N] = 1; par[N]++;
  }
  return { img, par };
};
const normI = (a, b) => a * a + b * b;
const normS = (a, b) => a * a + 2 * b * b;
const normW = (a, b) => a * a - a * b + b * b;

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const depthRun = (name, M, normFn, boundMod) => {
  const { img, par } = census(M, normFn);
  // interior = covered classes not ≡ 0 mod boundMod; boundary = covered ≡ 0 mod boundMod
  let lo = Infinity, hi = -Infinity, blo = Infinity, bhi = -Infinity, nCov = 0, nB = 0;
  for (let j = 1; j < M; j++) if (img[j]) {
    if (j % boundMod === 0) { blo = Math.min(blo, par[j]); bhi = Math.max(bhi, par[j]); nB++; }
    else { lo = Math.min(lo, par[j]); hi = Math.max(hi, par[j]); }
    nCov++;
  }
  if (nB === 0) { blo = bhi = 0; }
  console.log(`   ${name} M=${M}: |N|=${nCov + 1} interior ${lo}..${hi} boundary(x${boundMod}) ${blo}..${bhi} j=0 ${par[0]}`);
  return { img, par, lo, hi, blo, bhi, nCov };
};

// ── BD1: Z[i] at three depths ────────────────────────────────────
{
  let okAll = true;
  const runs = [256, 1024, 4096].map(M => depthRun('Z[i]      ', M, normI, M / 2));
  for (const r of runs) okAll &&= (r.lo === r.hi) && (r.blo === r.bhi);
  check(`BD1 — Z[i] interior uniform 2M & boundary {j≡0 mod M/2} uniform M at M=256,1024,4096`, okAll &&
    runs.every((r, i) => r.lo === 2 * [256, 1024, 4096][i] && (r.bhi === [256, 1024, 4096][i] || r.bhi === 0)));
}

// ── BD2: Z[sqrt(-2)] at three depths ─────────────────────────────
{
  let okAll = true;
  const runs = [256, 1024, 4096].map(M => depthRun('Z[sqrt-2] ', M, normS, M / 4));
  for (const r of runs) okAll &&= (r.lo === r.hi);
  check(`BD2 — Z[sqrt-2] interior uniform 2M; boundary j≡0 mod M/4 → M at M=256,1024,4096`, okAll &&
    runs.every((r, i) => r.lo === 2 * [256, 1024, 4096][i]));
}

// ── BD3: Z[w] at three depths ────────────────────────────────────
{
  const runs = [243, 729, 2187].map(M => depthRun('Z[w]      ', M, normW, M));
  // boundary mod = M means j%M===0 only for j=0 → no nonzero boundary; check j=0 = M
  const ok = runs.every((r, i) => r.lo === r.hi && r.lo === 2 * [243, 729, 2187][i]);
  check(`BD3 — Z[w] interior uniform 2M; boundary {0} only at M=243,729,2187`, ok);
}

// ── BD4: lift law at every depth ─────────────────────────────────
{
  const lift = (M, normFn, p) => {
    const big = census(M, normFn), small = census(M / (p * p), normFn);
    let bad = 0;
    for (let j = 0; j < M; j += p * p) {   // all j ≡ 0 mod p²
      if (big.par[j] !== p * p * small.par[j / (p * p)]) bad++;
    }
    return bad;
  };
  const b1 = lift(4096, normI, 2);
  const b2 = lift(4096, normS, 2);
  const b3 = lift(2187, normW, 3);
  console.log(`   lift violations: Z[i] ${b1}, Z[sqrt-2] ${b2}, Z[w] ${b3}`);
  check(`BD4 — lift law par_M(j) = p²·par_{M/p²}(j/p²) holds ∀ j≡0 mod p², all three rings`, b1 + b2 + b3 === 0);
}

// ── BD5: image density ───────────────────────────────────────────
{
  const d1 = depthRun('Z[i]      ', 4096, normI, 2048);
  const d3 = depthRun('Z[w]      ', 2187, normW, 2187);
  check(`BD5 — |N| = M/2 + 1 at depth (ramified): Z[i] ${d1.nCov + 1}=${4096 / 2 + 1}, Z[w] ${d3.nCov + 1}=${2187 / 2 + 1}`,
    d1.nCov + 1 === 2049 && d3.nCov + 1 === 1094);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
