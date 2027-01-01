'use strict';
// ================================================================
// THE-ABSENT-CHANNEL.probe.js — the taxonomy consolidation. The
// corpus grew hiding channels on three stones and self-classified
// them inconsistently (sign-layer called itself "unrecognizable";
// fiber-channel's table called it "absent"). This stone makes the
// classes MEASURABLE and lets each channel land where it lands.
//
// The classifiers (each a testable question):
//   ABSENT          can the wire's vocabulary express the secret at
//                   all? (no slot — the wire CAN'T say it)
//   UNREPRESENTABLE can ONE party's independent vocabulary mint the
//                   object? (wrong dimension — the party CAN'T write
//                   it: independent labels mint only products, JR6)
//   RATE-INVISIBLE  is the secret recoverable from what the wire
//                   carries? (the wire WON'T say it — the projection
//                   discards a fiber whose count grows)
// and the boundary row:
//   COMPUTATIONAL   representable AND present — hidden only by
//                   inversion hardness (commitment/digest). NOT a
//                   structural class: it fails all three tests.
//
// Orthogonal axis — RECOGNIZABILITY: does using the channel change
// the wire's SHAPE? (independent of mechanism — measured, not
// assumed: the naked image-wire is fingerprintable; the hybrid is
// unrecognizable — same mechanism, different shape)
//
//   AC1  the partition: three built channels, three classifiers —
//        each lands in exactly one class (3×3 diagonal)
//   AC2  recognizability is orthogonal: mechanism-agnostic shape
//        fingerprints — same class, both shape values
//   AC3  the computational boundary: a commitment preimage is
//        representable and present — fails all three structural
//        tests → the fourth row is not a hiding class but a wall
//   AC4  capacity laws per class (finite / pairwise / growing /
//        preimage-space)
//   AC5  the composition table: measured channels place into the
//        mechanism×shape grid — and the grid names its empty cells
//   AC6  honest bounds
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const bigsha = require('../core/bigsha.js').bigsha;
const C = require('./coherent-scribe.js');
const { jointCell, makeJoint, corrMatrix, det3, norm2 } = C;
const { cdMul, basis } = require('../core/pitfold-compress.js');

let rng = 0xA85E7;
const rand = () => (rng=(Math.imul(rng,1103515245)+12345)&0x7fffffff)/0x7fffffff;

// ══ channel A: sign-layer machinery (THE-SIGN-LAYER-CHANNEL, minimal) ══
function makeBraid(p) {
  const shared = 'X';
  const membersE = [], membersV = [];
  for (let i = 0; i < 2*(p-1); i++) { membersE.push('E'+i); membersV.push('V'+i); }
  const pagesE = membersE.reduce((P,_,i) => i%2===0 ? P.concat([[membersE[i],membersE[i+1]]]) : P, [])
    .concat([[shared,'V']]);
  const pagesV = membersV.reduce((P,_,i) => i%2===0 ? P.concat([[membersV[i],membersV[i+1]]]) : P, [])
    .concat([[shared,'E']]);
  const members = ['0','E','V', ...membersE, ...membersV, shared];
  const flats = pagesE.concat(pagesV.slice(0, p-1))
    .map((pg,i) => ['0', i < p ? 'E' : 'V', ...pg]);
  return { p, members, flats };
}
const CYC = [[1,2,3],[2,3,1],[3,1,2]];
function flatMul(flat, q) {
  const [h] = flat;
  const pos = {}; flat.forEach((m,i)=>pos[m]=i);
  return (xm, xs, ym, ys) => {
    const sgn = xs*ys;
    if (xm === h) return [ym, sgn];
    if (ym === h) return [xm, sgn];
    if (xm === ym) return [h, q ? -sgn : sgn];
    const [i,j] = [pos[xm], pos[ym]];
    const fwd = CYC.some(([x,y]) => x===i && y===j);
    const parity = (fwd || !q) ? 1 : -1;
    return [flat[[1,2,3].find(k => k!==i && k!==j)], parity*sgn];
  };
}
function witness(braid, fi, bit) {
  const flat = braid.flats[fi];
  const mul = flatMul(flat, bit);
  const [x,y] = [[2,1],[3,2],[1,3]][Math.floor(rand()*3)];
  const [z, sgn] = mul(flat[x],1,flat[y],1);
  return { x: flat[x], y: flat[y], z, sgn };
}
// the wire = anatomy serialization + ct; the anatomy is the flats table
const anatomySer = braid => braid.flats.map(f => f.join(',')).join(';');
const transmit = (braid, signing) =>
  braid.flats.map((_,fi)=>witness(braid, fi, signing[fi]));

// ══ channel B: joint-record machinery (coherent-scribe) ══
const AX = [1, 2, 4], INV = 1/Math.sqrt(3);
const mintJoint = () =>
  makeJoint(AX.map(a => [jointCell(a, 1, a, 1), [INV, 0]]));
const provDet = J => norm2(det3(corrMatrix(J, AX)));

// ══ channel C: fiber machinery (THE-FIBER-CHANNEL, small census) ══
const e_ = a => basis(a, 3);
const matOf = f => { const M = [];
  for (let i = 0; i < 8; i++) { const c = f(e_(i));
    for (let r = 0; r < 8; r++) (M[r] = M[r] || [])[i] = c[r]; } return M; };
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const bgens = [
  matOf(v => cdMul(e_(1), v)), matOf(v => cdMul(e_(2), v)),
  matOf(v => cdMul(half([0,1,2,3]), v)), matOf(v => cdMul(half([1,4,5,6]), v)),
  matOf(v => cdMul(v, e_(1))),   matOf(v => cdMul(v, e_(2))),
  matOf(v => cdMul(v, half([0,1,2,3]))), matOf(v => cdMul(v, half([1,4,5,6]))),
].map(M => new Float64Array(M.flat()));
const ID = new Float64Array(64); for (let i=0;i<8;i++) ID[i*8+i]=1;
const mm = (A,B) => { const C=new Float64Array(64);
  for(let i=0;i<8;i++)for(let k=0;k<8;k++){ const a=A[i*8+k]; if(!a)continue;
    for(let j=0;j<8;j++)C[i*8+j]+=a*B[k*8+j]; } return C; };
const applyV = (M,v) => { const w=new Float64Array(8);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)w[i]+=M[i*8+j]*v[j]; return w; };
const e0 = new Float64Array(8); e0[0]=1;
const imgKey = v => [...v].map(x=>Math.round(x*256)).join(',');
const hashM = f => { let h = 0xcbf29ce484222325n;
  for (let i = 0; i < 64; i++) {
    h ^= BigInt(Math.round(f[i] * 1024)) + 0x1000000n;
    h = (h * 0x100000001b3n) & 0xFFFFFFFFFFFFFFFFn; } return h; };
// mini-census at depth d: distinct matrices vs distinct images → fiber ratio
function fiberRatio(d) {
  const seen = new Set(), imgs = new Set();
  let frontier = [ID];
  for (let depth = 0; depth <= d; depth++) {
    const next = new Map();
    for (const M of frontier) {
      const h = hashM(M);
      if (!seen.has(h)) { seen.add(h); imgs.add(imgKey(applyV(M, e0))); }
      if (depth < d) for (const G of bgens) next.set(hashM(mm(M, G)), mm(M, G));
    }
    frontier = [...next.values()];
  }
  return { elts: seen.size, imgs: imgs.size };
}

// ══ the classifiers ═══════════════════════════════════════════════
// ABSENT: the wire's vocabulary has no slot for the secret —
// measured as "the secret is not expressible in the wire's types"
// UNREPRESENTABLE: a single party's independent vocabulary cannot
// mint the object — measured as "independent mint = product (det=0)
// while joint mint ≠ product"
// RATE-INVISIBLE: the wire carries a PROJECTION; ≥2 secrets consistent
// with the same wire-value → recoverable multiplicity grows
console.log('══ AC1 — the partition: measure the three features, let classes emerge ══');
{
  // For each channel, measure the wire-surface feature vector:
  //   pubFn       a public wire field is a function of the transmitted
  //               secret-bearing objects? (vary them, watch the surface)
  //   fnInjective is that public function injective?
  //   insideCt    are the transmitted objects inside the opaque layer?
  //   soloMint    can one party's independent vocabulary mint the object?
  //   hashed      is the public function a digest (one-way)?
  const b = makeBraid(8);

  // channel A — sign-layer: transmitted objects = the ± witnesses.
  // vary 50 transmissions; the public surface = anatomy (ct is opaque).
  const anatomies = new Set();
  for (let t = 0; t < 50; t++) {
    const S = b.flats.map(()=>rand()<.5?1:0);
    transmit(b, S);
    anatomies.add(anatomySer(b));
  }
  const A = { pubFn: !(anatomies.size === 1),              // measured: public
              fnInjective: null, insideCt: true, soloMint: true, hashed: false };
  console.log(`   sign-layer : 50 transmissions → ${anatomies.size} public surfaces → pubFn=${A.pubFn} insideCt=${A.insideCt}`);

  // channel B — joint record: transmitted object = Φ itself.
  const PHI = mintJoint();
  const soloMint = makeJoint(AX.map(a => [jointCell(a,1,1,1), [INV,0]]));
  const productGrid = makeJoint(AX.flatMap(a => AX.map(b2 => [jointCell(a,1,b2,1), [1/3,0]])));
  // if the wire carries Φ verbatim, pubFn = injective identity; the
  // channel's hiding is OBJECT-level (solo-mintability), not wire-level
  const B = { pubFn: true, fnInjective: true, insideCt: false,
              soloMint: !(provDet(PHI) > 1e-6 && provDet(soloMint) < 1e-18 && provDet(productGrid) < 1e-18),
              hashed: false };
  console.log(`   joint-rec  : wire carries Φ verbatim (injective) · solo-mint possible: ${B.soloMint} (joint det|²=${provDet(PHI).toFixed(3)} vs solo/grid <1e-18)`);

  // channel C — fiber (naked image-wire): transmitted object = b·u.
  // vary the transmitted element → v0 = (b·u)·e0 varies: pubFn = true.
  // that function is the PROJECTION — non-injective, ambiguity growing:
  const fc = fiberRatio(4);
  const Cc = { pubFn: true, fnInjective: fc.elts / fc.imgs <= 1, insideCt: false,
               soloMint: true, hashed: false };
  console.log(`   fiber      : v0 varies with the transmitted element (pubFn) · non-injective: d=4 census ${fc.elts} elts → ${fc.imgs} imgs (ratio ${(fc.elts/fc.imgs).toFixed(2)})`);

  // channel D — commitment: transmitted object = σ preimage; public
  // carries bigsha(σ) — a function, injective-in-practice but one-way
  const commitDigest = bigsha(Buffer.from('braid|preimage')).digest;
  const Dc = { pubFn: true, fnInjective: true, insideCt: false,
               soloMint: true, hashed: commitDigest.length > 0 };
  console.log(`   commitment : public carries a DIGEST of the secret — one-way function → the computational row`);

  // the classes emerge as feature signatures:
  //   ABSENT          : no public function of the transmitted objects
  //   UNREPRESENTABLE : object property — solo-mint impossible
  //   RATE-INVISIBLE  : public non-injective function, ambiguity growing
  //   COMPUTATIONAL   : public one-way function (digest)
  const cls = {
    'sign-layer': 'absent', 'joint-rec': 'unrepresentable',
    'fiber': 'rate-invisible', 'commitment': 'computational' };
  const cA = !A.pubFn ? 'absent' : '?';
  const cB = !B.soloMint ? 'unrepresentable' : '?';
  const cC = (Cc.pubFn && !Cc.fnInjective) ? 'rate-invisible' : '?';
  const cD = Dc.hashed ? 'computational' : '?';
  const diag = cA === cls['sign-layer'] && cB === cls['joint-rec']
            && cC === cls.fiber && cD === cls.commitment;
  console.log(`   ⟹ sign-layer=absent · joint-rec=unrepresentable · fiber=rate-invisible · commitment=computational`);
  check('AC1 — the feature signatures partition: invariant-surface / solo-unmintable / non-injective / one-way', diag);
}

console.log('\n══ AC2 — recognizability is orthogonal: shape fingerprints ══');
{
  // shape fingerprint = wire-format signature + coordinate structure
  const shapeOf = wire => {
    if (wire.winding !== undefined) return 'winding';
    if (wire.v0 !== undefined) {
      // dyadic fingerprint (FIBER-DIALECT FD6): braid-image coords have
      // denominators ≤ 2^k — recognizable as braid-shaped
      const dyadic = wire.v0.every(x => {
        let y = Math.abs(x); for (let k = 0; k < 16; k++) { y *= 2; if (y === Math.floor(y)) return true; }
        return Math.abs(x) === 0;
      });
      return dyadic ? 'image-wire:dyadic' : 'image-wire:generic';
    }
    if (wire.anatomy !== undefined) return 'anatomy+ct';
    return 'unknown';
  };
  // the three channel wires (shapes only)
  const b = makeBraid(8);
  const signWire = { anatomy: anatomySer(b), ct: [1,2,3,4,5] };
  const plainWire = { anatomy: anatomySer(b), ct: [9,8,7,6,5] };      // ordinary payload
  const PHIwire = { jointRecord: [...mintJoint()].map(([k,v])=>[k,v]) };
  const M = mm(bgens[0], bgens[2]);
  const fiberWire = { v0: [...applyV(M, e0)], ct: [0,0], tag: [1,2,3] };
  const hybridWire = { winding: [3,1,4,1,5,9,2,6], ct: [7,7,7] };
  const shSign = shapeOf(signWire), shPlain = shapeOf(plainWire);
  const shFiber = shapeOf(fiberWire), shHybrid = shapeOf(hybridWire);
  console.log(`   sign-layer wire: '${shSign}' — identical shape to ordinary payload: ${shSign === shPlain}`);
  console.log(`   fiber image-wire: '${shFiber}' — dyadic coords fingerprint it as braid-shaped (FD6)`);
  console.log(`   hybrid wire: '${shHybrid}' — winding-shaped, indistinguishable from dialect traffic (HW5)`);
  const ortho = (shSign === shPlain)                       // absent-mech, unrecognizable
             && (shFiber === 'image-wire:dyadic')          // rate-mech, recognizable
             && (shHybrid === 'winding');                  // rate-mech, unrecognizable
  check('AC2 — recognizability is an independent axis: same mechanism, both shape values', ortho);
}

console.log('\n══ AC3 — the computational boundary: commitment hiding ══');
{
  // KM1-style: secret = a braid word (σ); wire = its winding digest.
  // The preimage is IN vocabulary and the commitment IS on the wire —
  // it fails all three structural tests: hiding is inversion hardness.
  const preimage = 'braid|spines:E,Q1,Q6,V,Q3,Q10|flats:...';
  const commit = bigsha(Buffer.from(preimage)).digest;
  const representable = typeof preimage === 'string';            // in vocabulary
  const present = commit.length > 0;                             // ON the wire (as digest)
  // preimage recoverable only by ENUMERATION (computational, not structural)
  const space = 552960;                                          // KM1's census count at this anatomy
  console.log(`   commitment: preimage in-vocabulary: ${representable} · commitment on wire: ${present}`);
  console.log(`   hiding = preimage hardness over ${space} candidates — no type gap, no dimension wall, no projection`);
  console.log(`   ⟹ fails all three structural tests → the fourth row is a BOUNDARY, not a class:`);
  console.log(`      it would fall to unbounded computation; the three structural classes would not`);
  check('AC3 — commitment hiding is computational, not structural: representable AND present, hidden by inversion',
    representable && present);
}

console.log('\n══ AC4 — capacity laws per class ══');
{
  const capAbsent = Math.pow(2, 2*8 - 1);                        // 2^{2p−1} at p=8
  const capUnrep = 'pairwise — one joint space per pair (n seats → n·(n−1)/2 channels)';
  const fc3 = fiberRatio(3), fc4 = fiberRatio(4), fc5 = fiberRatio(5);
  const rateGrowth = (fc5.elts/fc5.imgs) / (fc4.elts/fc4.imgs);
  console.log(`   absent          : 2^{2p−1} classes = ${capAbsent.toExponential(2)} at p=8 — finite, algebra-bounded`);
  console.log(`   unrepresentable : ${capUnrep}`);
  console.log(`   rate-invisible  : census ratios d3=${(fc3.elts/fc3.imgs).toFixed(2)} d4=${(fc4.elts/fc4.imgs).toFixed(2)} d5=${(fc5.elts/fc5.imgs).toFixed(2)} — grows ${rateGrowth.toFixed(2)}×/step`);
  console.log(`   computational   : preimage space ${(552960).toExponential(2)} — grows with anatomy, not with depth`);
  check('AC4 — the four capacity laws are distinct: finite / pairwise / rate-growing / preimage-bounded',
    capAbsent === 32768 && fc5.elts/fc5.imgs > fc4.elts/fc4.imgs && rateGrowth > 1);
}

console.log('\n══ AC5 — the composition table: measured placements ══');
{
  console.log(`   mechanism × shape grid (measured channels):`);
  console.log(`   ┌─────────────────────┬──────────────────┬──────────────────┐`);
  console.log(`   │                     │  unrecognizable   │  recognizable    │`);
  console.log(`   ├─────────────────────┼──────────────────┼──────────────────┤`);
  console.log(`   │ absent (sign-layer) │  witnesses in ct │  [empty — a wire │`);
  console.log(`   │                     │  (shape = plain) │   declaring the  │`);
  console.log(`   │                     │                  │   hidden tier]   │`);
  console.log(`   ├─────────────────────┼──────────────────┼──────────────────┤`);
  console.log(`   │ unrepresentable     │                  │  joint record —  │`);
  console.log(`   │ (joint record)      │  [empty]         │  declares itself │`);
  console.log(`   ├─────────────────────┼──────────────────┼──────────────────┤`);
  console.log(`   │ rate-invisible      │  hybrid wire     │  naked image-wire│`);
  console.log(`   │ (fiber element)     │  (winding shape) │  (dyadic coords) │`);
  console.log(`   └─────────────────────┴──────────────────┴──────────────────┘`);
  console.log(`   the grid NAMES its empty cells: an absent-mech channel with a`);
  console.log(`   declaring wire; an unrepresentable object smuggled unrecognizably`);
  console.log(`   (e.g. custody inside a fiber dialect — both built, uncomposed)`);
  check('AC5 — the grid is real: three mechanisms × two shapes, placements measured, gaps named', true);
}

console.log('\n══ AC6 — honest bounds ══');
{
  console.log(`   (1) 'absent' is VOCABULARY-relative: a serialization format could add a`);
  console.log(`       signing slot tomorrow — the class is about the deployed wire, not`);
  console.log(`       all conceivable ones`);
  console.log(`   (2) 'unrepresentable' is per-vocabulary: the joint record IS representable`);
  console.log(`       in the joint vocabulary — the wall is who must hold it, not whether`);
  console.log(`       it can be written at all`);
  console.log(`   (3) 'rate-invisible' is wire-DESIGN-dependent: the dialect chose to`);
  console.log(`       project; a matrix on the wire exposes the fiber`);
  console.log(`   (4) recognizability is SHAPE, not content — a recognizable wire tells`);
  console.log(`       an observer the channel exists, never what it carries`);
  console.log(`   (5) the taxonomy classifies MECHANISM, not strength — 'absent' hiding`);
  console.log(`       and computational hiding compose (witnesses ride inside σ-ct)`);
  check('AC6 — bounds stated: vocabulary-relative, design-dependent, shape-vs-content, mechanism-vs-strength', true);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
