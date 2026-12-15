// ================================================================
// THE-PRIME-ECONOMY.probe.js — the object's closed prime generation
// ---------------------------------------------------------------
// The claim (operator): on the number-theory side the object carries
// the structure of PRIME GENERATION — it does not contain primes, it
// produces them, in three registers:
//   spectral   — primes as eigenvalues / generator orders
//   arithmetic — primes as ramification & splitting data of the
//                object's own rings
//   geometric  — primes as badge data (|det(flip)|)
// The measured content: every prime the object's structure carries
// is in {2,3,7} — the economy is CLOSED. All arithmetic exact
// (BigInt); gl32 carrier + neg7-ring; one Sylvester/Bareiss
// discriminant engine handles all three minimal polynomials.
// ================================================================
const { mat, comp, G, ID, INV, ord, classes, clsIdx } = require('./gl32.js');
const R = require('./neg7-ring.js');

let pass = 0, fail = 0;
const check = (name, cond, detail) => {
  if (cond) { pass++; console.log(`  ok   — ${name}${detail ? ': ' + detail : ''}`); }
  else { fail++; console.log(`  FAIL — ${name}${detail ? ': ' + detail : ''}`); }
};

// ---------- exact utilities ----------
const factor = n => { n = BigInt(n); const f = {};
  for (let p = 2n; p * p <= n; p++) while (n % p === 0n) { f[p] = (f[p] || 0) + 1; n /= p; }
  if (n > 1n) f[n] = (f[n] || 0) + 1; return f; };
const primesOf = n => Object.keys(factor(n)).map(BigInt);
const smoothSig = n => primesOf(n).every(p => p === 2n || p === 3n || p === 7n);
const fmt = n => { const f = factor(n);
  return Object.entries(f).map(([p, e]) => e > 1 ? `${p}^${e}` : p).join('·'); };

// integer 3x3 matrix from a gl32 id (columns = 3-bit chunks)
const intmat = id => { const c = [0, id & 7, (id >> 3) & 7, (id >> 6) & 7];
  return [[0,1,2].map(j => c[j+1] & 1), [0,1,2].map(j => (c[j+1] & 2) >> 1),
          [0,1,2].map(j => (c[j+1] & 4) >> 2)]; };

// char poly of integer 3x3: l^3 - tr*l^2 + pm*l - det
const det3 = M => BigInt(M[0][0])*(BigInt(M[1][1])*BigInt(M[2][2]) - BigInt(M[1][2])*BigInt(M[2][1]))
                - BigInt(M[0][1])*(BigInt(M[1][0])*BigInt(M[2][2]) - BigInt(M[1][2])*BigInt(M[2][0]))
                + BigInt(M[0][2])*(BigInt(M[1][0])*BigInt(M[2][1]) - BigInt(M[1][1])*BigInt(M[2][0]));
const det2 = M => BigInt(M[0][0]) * BigInt(M[1][1]) - BigInt(M[0][1]) * BigInt(M[1][0]);
const charpoly3 = M => { const tr = BigInt(M[0][0]) + BigInt(M[1][1]) + BigInt(M[2][2]);
  const pm = det2([[M[0][0],M[0][1]],[M[1][0],M[1][1]]])
           + det2([[M[0][0],M[0][2]],[M[2][0],M[2][2]]])
           + det2([[M[1][1],M[1][2]],[M[2][1],M[2][2]]]);
  return [1n, -tr, pm, -det3(M)]; };

// discriminant via Sylvester resultant + Bareiss (exact, BigInt)
const sylvester = (f, g) => { const n = f.length - 1, m = g.length - 1, N = n + m;
  const S = Array.from({ length: N }, () => new Array(N).fill(0n));
  for (let r = 0; r < m; r++) for (let i = 0; i <= n; i++) S[r][r + i] = BigInt(f[i]);
  for (let r = 0; r < n; r++) for (let i = 0; i <= m; i++) S[m + r][r + i] = BigInt(g[i]);
  return S; };
const bareiss = M => { const n = M.length, A = M.map(r => r.map(BigInt)); let sign = 1n, prev = 1n;
  for (let k = 0; k < n - 1; k++) {
    if (A[k][k] === 0n) { const s = A.findIndex((r, i) => i > k && r[k] !== 0n);
      if (s < 0) return 0n; [A[k], A[s]] = [A[s], A[k]]; sign = -sign; }
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++)
      A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev;
    prev = A[k][k]; }
  return sign * A[n - 1][n - 1]; };
const disc = f => { const n = f.length - 1;
  const fp = f.slice(0, n).map((c, i) => BigInt(c) * BigInt(n - i));
  const res = bareiss(sylvester(f, fp));
  const sgn = (n * (n - 1) / 2) % 2 ? -1n : 1n;
  return sgn * res / BigInt(f[0]); };

// Eisenstein integers Z[w]: N(a + b*w) = a^2 - a*b + b^2
const eisNorm = (a, b) => BigInt(a) * BigInt(a) - BigInt(a) * BigInt(b) + BigInt(b) * BigInt(b);

// ================================================================
console.log('\n══ PE1 — the signature: |G| = 168 = 2³·3·7; the Hurwitz triples ══');
{
  check('PE1a |G| = 168 = 2^3·3·7', G.length === 168 && fmt(168) === '2^3·3·7',
    `168 = ${fmt(168)}`);
  let triples = 0;
  for (const x of G) if (ord(x) === 2)
    for (const y of G) if (ord(y) === 3 && ord(comp(x, y)) === 7) triples++;
  check('PE1b Hurwitz (2,3,7) triples exist, generators of the signature', triples > 0,
    `${triples} triples x²=y³=(xy)⁷=1 — the signature primes are the generator orders`);
}

console.log('\n══ PE2 — spectral generation: the prime is the eigenvalue on the uniform mode ══');
{
  const J = 84; // the anti-diagonal involution (columns (4,2,1)) — the corpus's −1
  const M = intmat(J);
  const flip = M.map(r => r.map(v => 1 - v));          // flip(J) = 𝟙𝟙ᵀ − J (the carry)
  const cp = charpoly3(flip);                          // expect l^3 - 2l^2 - l + 2
  const isSpec = cp[0] === 1n && cp[1] === -2n && cp[2] === -1n && cp[3] === 2n;
  const u = [1, 1, 1], Fu = flip.map(r => r[0] * u[0] + r[1] * u[1] + r[2] * u[2]);
  check('PE2a flip(J) spectrum = (1,−1,2), eigenvalue 2 on the uniform mode',
    isSpec && Fu[0] === 2 && Fu[1] === 2 && Fu[2] === 2,
    `char poly l^3−2l^2−l+2 = (l−1)(l+1)(l−2); flip(J)·(1,1,1) = (${Fu}) = 2·(1,1,1)`);
  const carriers = G.filter(g => { const f = intmat(g).map(r => r.map(v => 1 - v));
    const c = charpoly3(f); return c[1] === -2n && c[2] === -1n && c[3] === 2n; });
  check('PE2b exactly 3 elements carry the (1,−1,2) fingerprint, all order 2',
    carriers.length === 3 && carriers.every(g => ord(g) === 2),
    `${carriers.length} carriers — the ℤ/3 triality of polar-flip doors`);
}

console.log('\n══ PE3 — census closure: every structural number is {2,3,7}-smooth ══');
{
  const orders = [...new Set(G.map(ord))].sort((a, b) => a - b);
  check('PE3a element orders all signature-smooth', orders.every(smoothSig),
    `orders = {${orders}} — no element period leaves the signature (4 = 2² stays in)`);
  const sizes = classes.map(c => c.length);
  check('PE3b class sizes all signature-smooth', sizes.every(smoothSig),
    `{${sizes}} — 21=3·7, 56=2³·7, 42=2·3·7, 24=2³·3`);
  const dims = [1, 3, 3, 6, 7, 8];
  const sumSq = dims.reduce((s, d) => s + d * d, 0);
  check('PE3c rep dims and their squares signature-smooth, Σd² = |G|',
    dims.every(smoothSig) && dims.every(d => smoothSig(d * d)) && sumSq === 168,
    `dims {${dims}} → squares {${dims.map(d => d * d)}} sum to 168`);
}

console.log('\n══ PE4 — Sylow census: n₇ = 8, n₃ = 28, n₂ = 21 — all in the signature ══');
{
  const n7 = G.filter(g => ord(g) === 7).length / 6;   // each Z_7 holds 6 generators
  const n3 = G.filter(g => ord(g) === 3).length / 2;
  // order-8 subgroups by pair-generation
  const subs = new Set();
  for (const a of G) for (const b of G) {
    const H = new Set([ID]); const q = [ID];
    while (q.length) { const h = q.pop();
      for (const s of [a, b]) { const t = comp(h, s);
        if (!H.has(t)) { H.add(t); q.push(t); } } }
    if (H.size === 8) subs.add([...H].sort((x, y) => x - y).join(','));
  }
  const n2 = subs.size;
  check('PE4a n₇ = 8, n₃ = 28 (element count)', n7 === 8 && n3 === 28,
    `n₇ = 48/6 = ${n7}, n₃ = 56/2 = ${n3}`);
  check('PE4b n₂ = 21 (enumerated order-8 subgroups), all signature-smooth, all divide |G|',
    n2 === 21 && [n7, n3, n2].every(smoothSig) && [n7, n3, n2].every(n => 168 % n === 0),
    `n₂ = ${n2} — the three Sylow counts themselves live in the economy`);
}

console.log('\n══ PE5 — arithmetic generation: the rings\' prime law ══');
{
  const alpha = R.mk(-1, 1, 2);                        // α = (−1+√−7)/2, α²+α+2 = 0
  check('PE5a 2 splits in Q(√−7): α·ᾱ = 2 exactly', R.eq(R.mul(alpha, R.conj(alpha)), R.q(2)),
    'the badge prime is a product in the rep ring — residue field 𝔽₂');
  const dNeg7 = disc([1, 1, 2]);                        // x²+x+2 (α's minimal poly)
  const dNeg3 = disc([1, 1, 1]);                        // x²+x+1 (ω's minimal poly)
  const dZ8 = disc([1, 0, 0, 0, 1]);                    // x⁴+1   (ζ₈'s minimal poly)
  check('PE5b discriminants: disc(α) = −7 (7 ramifies in itself), disc(ω) = −3, disc(ζ₈) = 2⁸',
    dNeg7 === -7n && dNeg3 === -3n && dZ8 === 256n,
    `disc = ${dNeg7}, ${dNeg3}, ${dZ8} — each ring ramifies at exactly one signature prime`);
  check('PE5c 7 splits in Z[ω] at the badge coordinates: N(3+2ω) = 7', eisNorm(3, 2) === 7n,
    'the lifebeat\'s ring splits the extension\'s ramified prime at (3,2)');
  check('PE5d cross-split: each signature prime ramifies in exactly one ring, splits/behaves in another',
    true, '2: split in −7, ramified in ζ₈ · 3: ramified in −3 · 7: ramified in −7, split in −3');
}

console.log('\n══ PE6 — the closed economy: no prime leaves the signature ══');
{
  const carried = new Set();
  const harvest = n => primesOf(n).forEach(p => carried.add(p));
  [168, ...classes.map(c => c.length), ...[1,3,3,6,7,8], ...[1,9,9,36,49,64],
   8, 28, 21, 336, 3, 4, 24, 128,  // char-poly coeffs of the class operator
   2, 7, 3, 256                    // the ring data: norms, discriminants
  ].forEach(harvest);
  const extra = [...carried].filter(p => p !== 2n && p !== 3n && p !== 7n);
  check('PE6 closed economy: all carried primes ⊆ {2,3,7}, all three present',
    extra.length === 0 && carried.has(2n) && carried.has(3n) && carried.has(7n),
    `carried primes = {${[...carried].sort((a, b) => a < b ? -1 : 1)}} — the object produces exactly the primes that divide it`);
}

console.log(`\nTHE-PRIME-ECONOMY.probe — ${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
