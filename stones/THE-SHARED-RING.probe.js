// ================================================================
// THE-SHARED-RING — the consolidated exact ring, verified against
// the sealed probes' own semantics.
// ---------------------------------------------------------------
// The corpus's probes each inline the same {a,b,e} = (a+b√2)·2^{-e/2}
// ring (five copies). voltage-ring.js extracts it clean — this probe
// proves the organ reproduces the sealed measurements, so every
// probe after this one imports instead of copying.
//   R1: the Q(zeta_8) identities — zeta^2 = i, zeta^4 = -1, zeta^8 = 1
//   R2: the real-ring laws — sqrt2^2 = 2, lift/add/neg/rmul coherent
//   R3: gate parity — the organ's QFT gate circuit on 3 qubits = the
//       direct DFT on all 8 basis states (SL3's measurement, reproduced)
//   R4: Grover parity — one oracle+diffuse on 16 cells lands sin^2(3θ)
//       exactly = 121/256, the sealed curve's own value
//   R5: custody + verdict — the organ digests and settles
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const R = require('./voltage-ring.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;
const isZero = z => R.cnorm2(z) === 0;

// ── R1: the zeta_8 identities, exact ──
{
  const z = R.zeta(1), z2 = R.cmul(z, z), z4 = R.cmul(z2, z2), z8 = R.cmul(z4, z4);
  const i_ = { re: R.zero(), im: R.one() }, m1 = R.cneg(R.cone());
  const ok = isZero(R.cadd(z2, R.cneg(i_))) && isZero(R.cadd(z4, R.cneg(m1))) && isZero(R.cadd(z8, R.cneg(R.cone())));
  check('R1 the ring is Q(zeta_8): zeta^2 = i, zeta^4 = -1, zeta^8 = 1 — all exact', ok,
    `the eighth root's orbit verified in the organ — the register's full phase alphabet is native`);
}

// ── R2: the real-ring laws ──
{
  const sq2 = R.rmul({ a: 0, b: 1, e: 0 }, { a: 0, b: 1, e: 0 });          // sqrt2 * sqrt2
  const two = R.req(sq2, { a: 2, b: 0, e: 0 });
  const lifts = R.req(R.add({ a: 1, b: 0, e: 0 }, { a: 1, b: 0, e: 2 }),   // 1 + 1/2
    { a: 3, b: 0, e: 2 });
  const inv = R.req(R.add({ a: 5, b: 3, e: 4 }, R.neg({ a: 5, b: 3, e: 4 })), R.zero());
  check('R2 the real ring\'s laws: sqrt2^2 = 2, lift-add exact, negation exact', two && lifts && inv,
    `(0+1.sqrt2)^2 = 2; 1 + 2^{-1} = 3.2^{-1} across exponent lifting; x + (-x) = 0 — no floats anywhere`);
}

// ── R3: SL3 parity — the organ's QFT gate circuit = the direct DFT ──
{
  const dft = j => {                                                    // |j> -> 2^{-3/2} sum_k zeta_8^{jk} |k>
    const A = [...Array(8).keys()].map(k => { let acc = R.cone();
      for (let m = 0; m < (j * k) % 8; m++) acc = R.cmul(acc, R.zeta(1));
      return acc; });
    return A.map(z => R.cscale(z, { a: 0, b: 1, e: 4 }));                 // 2^{-3/2} = sqrt2 * 2^{-2}
  };
  const qftGates = j => { const st = R.basis(3); [st[0], st[j]] = [st[j], st[0]];
    R.ghadamard(st, 2); R.cphase(st, 1, 2, R.zeta(2)); R.cphase(st, 0, 2, R.zeta(1));
    R.ghadamard(st, 1); R.cphase(st, 0, 1, R.zeta(2));
    R.ghadamard(st, 0); R.swap2(st, 0, 2);
    return st; };
  let ok = true;
  for (let j = 0; j < 8; j++) {
    const D = dft(j), G = qftGates(j);
    for (let k = 0; k < 8; k++) if (!isZero(R.cadd(D[k], R.cneg(G[k])))) ok = false;
  }
  check('R3 gate parity: the organ\'s QFT circuit = the direct DFT on all 8 basis states', ok,
    `H + controlled-i + controlled-zeta + swap reproduces the exact DFT on |0>..|7> — ` +
    `SL3's measurement, reproduced through the shared organ (every phase an in-ring zeta power)`);
}

// ── R4: Grover parity — sin^2(3*theta) = 121/256 at N=16, M=1 ──
{
  const N = 16, A = R.basis(4);
  for (let i = 0; i < 4; i++) R.ghadamard(A, i);                    // uniform, sin^2 theta = 1/16
  A[5] = R.cneg(A[5]);                                            // oracle marks cell 5
  const sum = A.reduce((s, x) => R.cadd(s, x), R.czero());
  const mean2 = R.cscale(sum, { a: 2, b: 0, e: 8 });                // 2/16 = 2^{-3} -> {a:2}*2^{-8/2}
  for (let x = 0; x < N; x++) A[x] = R.cadd(mean2, R.cneg(A[x]));   // 2|s><s| - I
  const mass = R.cnorm2(A[5]);
  check('R4 one oracle + one diffuse lands the sealed curve: sin^2(3*theta) = 121/256 exactly',
    Math.abs(mass - 121 / 256) < 1e-12,
    `marked-cell mass ${mass} = 121/256 — the fanobit-grover sin^2 value, reproduced through ` +
    `the organ's gates on the compact register`);
}

// ── R5: custody + verdict ──
{
  const worm = createSilverDataworm();
  results.forEach((r, i) => worm.step(wordOf(i + (r.pass ? 1 : 0)), `R${i + 1}`));
  worm.step(wordOf(8), 'zeta-order');
  check('R5 the organ digests and settles', worm.verify(worm.molt()).settles,
    `ring + complex + register layers verified against the sealed semantics — ` +
    `the corpus's probes can import one organ now`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
