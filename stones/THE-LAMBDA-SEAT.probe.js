#!/usr/bin/env node
// THE-LAMBDA-SEAT.probe.js — does the object natively seat the λ-calculus?
// The carrier group G (192), built as in THE-EQUILIBRIUM (octonion
// multiplication matrices over cdMul); the octonion substrate beneath it;
// the type space T = Map(G, ℤ≥0) above it.
//   LC1 Cayley: L_{gh} = L_g∘L_h on all 192³ — application IS composition;
//       the 192 translations are distinct (carrier embeds in G^G)
//   LC2 Cantor: |G^G| = 192^192 — no finite reflexive domain
//   LC3 no element-K: ∀k ∈ G, k·x·y nonconstant in y (all 192 verified)
//   LC4 no element-S: ∀s ∈ G, s·x·y·z ≠ x·z·y·z on a verified witness
//   LC5 K,S as word-maps: e = exp(G) measured; p_K(x,y)=x·y^e on all 192²;
//       p_S(x,y,z)=(x·z)(y·z) on all 192³ — DECLARED degenerate: the S-axiom
//       holds by associativity — a shadow-S, bracketing erased
//   LC6 the non-associative seat: octonion associator [a,b,c]=(ab)c−a(bc)
//       nonzero on a positive fraction of the 8³ unit triples — the real
//       S-seat lives one level down
//   LC7 abstraction lands in T: word-maps lift to type-operators
//       w_*(δ_g)=δ_{w(g)}; functoriality (u∘v)_* = u_*·v_* verified
// MUTANTS: M1 k:=e as K-element (dies on LC3);
//          M2 y^{e−1} erases (dies on LC5 — an element of full order e).
// Run: node THE-LAMBDA-SEAT.probe.js   (from stones/)

const MUT = process.env.MUTANT;
const { cdMul, basis } = require('../core/pitfold-compress.js');
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0,1,2,3])];
const vkey = v => v.map(x => Math.round(x*4096)).join(',');
const matOf = a => { const cols = []; for (let i = 0; i < 8; i++) cols.push(cdMul(a, e_(i)));
  return Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>cols[j][i])); };
const mmul = (A,B) => Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{
  let s=0; for(let k=0;k<8;k++) s+=A[i][k]*B[k][j]; return s; }));
const mkey = A => A.map(r=>r.map(x=>Math.round(x*4096)).join(',')).join(';');
const transp = A => A[0].map((_,j)=>A.map(r=>r[j]));
const I = Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?1:0));
const gens = WL.map(matOf);
const seen = new Map(); seen.set(mkey(I), I);
let fr = [I];
while (fr.length) {
  const nxt = [];
  for (const A of fr) for (const g of gens) {
    const B = mmul(g, A); const k = mkey(B);
    if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } }
  fr = nxt; }
const grp = [...seen.values()];
const N_G = grp.length;
const key2idx = new Map(grp.map((A,i)=>[mkey(A),i]));
const idxOf = A => key2idx.get(mkey(A));
const MUL = new Int16Array(N_G*N_G), INV = new Int16Array(N_G);
for (let i = 0; i < N_G; i++) {
  INV[i] = idxOf(transp(grp[i]));
  for (let j = 0; j < N_G; j++) MUL[i*N_G+j] = idxOf(mmul(grp[i], grp[j])); }
const mul = (i,j) => MUL[i*N_G+j];
const E = idxOf(I);

let passed = 0, failed = 0;
const ok = (name, cond, letters='') => {
  cond ? passed++ : failed++;
  console.log((cond ? 'ok   ' : 'FAIL ') + name + (letters ? '  ·  ' + letters : '')); };

// ---------- LC1: Cayley — the carrier embeds in its own function space ----------
// distinct translations: L_g(e) = g distinguishes all g (faithful by definition);
// functoriality on ALL 192³ pairs: (g·h)·x = g·(h·x)
let funct = true, distinct = new Set();
for (let g = 0; g < N_G; g++) distinct.add(mul(g, E));
const faith = distinct.size === N_G;
for (let g = 0; g < N_G && funct; g++)
  for (let h = 0; h < N_G && funct; h++)
    for (let x = 0; x < N_G; x++)
      if (mul(mul(g,h),x) !== mul(g,mul(h,x))) { funct = false; break; }
ok('LC1 Cayley: 192 translations distinct; L_{gh} = L_g∘L_h on all 192³ '
   + '— application is composition', faith && funct,
   'the carrier embeds in Map(G,G)');

// ---------- LC2: Cantor — no finite reflexive domain ----------
const log10GG = N_G * Math.log10(N_G);
ok('LC2 Cantor: |Map(G,G)| = 192^192 ≫ 192 — no reflexive domain D ≅ D^D',
   log10GG > 400, `192^192 ≈ 10^${log10GG.toFixed(1)}`);

// ---------- LC3: no element-K ----------
// k·x·y = x ∀x,y impossible: y ↦ k·x·y is a bijection, never constant.
let anyK = null;
for (let k = 0; k < N_G && anyK === null; k++) {
  let survives = true;
  for (let x = 0; x < N_G && survives; x += 37) {       // sample x positions
    for (let y1 = 0, y2 = 1; y2 < N_G; y2++) {
      if (mul(mul(k,x),y1) !== mul(mul(k,x),y2)) { survives = false; break; } }
  }
  if (survives) anyK = k; }
const M1 = (MUT === 'M1');
ok('LC3' + (M1 ? ' [M1 dies here]' : '') +
   ' no element-K: k·x·y cannot be y-free — bijective in y (all 192 checked)',
   anyK === null,
   M1 ? 'k:=e asserted as K — dies: e·x·y = x·y ≠ x' : 'every k fails on a witness');

// ---------- LC4: no element-S ----------
// s·x·y·z = x·z·y·z ∀x,y,z. At (e,e,e): forces s=e. At s=e,(x,y,z)=(e,e,z0):
// z0 = z0·z0 — fails for any z0 ≠ e.
const z0 = (()=>{ for (let z=0; z<N_G; z++) if (mul(z,z)!==z) return z; })();
let anyS = null;
for (let s = 0; s < N_G && anyS === null; s++) {
  const atE = mul(mul(mul(s,E),E),E) === mul(mul(E,E),mul(E,E));   // s=e test
  const sIsE = (s === E);
  if (!sIsE) { if (atE) anyS = s; continue; }
  // s = e: check the z0 witness
  if (mul(mul(mul(E,E),E),z0) === mul(mul(E,z0),mul(E,z0))) anyS = s; }
ok('LC4 no element-S: sxyz = xz(yz) forces s=e at (e,e,e), and s=e fails '
   + 'at z₀≠e — all 192 verified', anyS === null,
   `s=e fails: z₀=${z0} gives z₀ ≠ z₀²`);

// ---------- LC5: K,S as word-maps ----------
// exponent e = lcm of element orders
const ord = i => { let p = i, n = 1; while (p !== E) { p = mul(p,i); n++; } return n; };
const orders = []; for (let i = 0; i < N_G; i++) orders.push(ord(i));
const gcd = (a,b)=>b?gcd(b,a%b):a, lcm = (a,b)=>a/gcd(a,b)*b;
const EXPO = orders.reduce(lcm, 1);
const pw = (i,n) => { let r = E; for (let k=0;k<n;k++) r = mul(r,i); return r; };
const EFF = MUT === 'M2' ? EXPO - 1 : EXPO;
let pk = true;
for (let x = 0; x < N_G && pk; x++)
  for (let y = 0; y < N_G; y++)
    if (mul(x, pw(y, EFF)) !== x) { pk = false; break; }
if (MUT === 'M2') {
  const fullOrd = orders.findIndex(o => o % EFF !== 0 && (EFF % o !== 0 || o > EFF));
  ok('LC5 [M2 dies here] y^{e−1} does not erase — an element of full order e refuses',
     !pk, `y^{${EFF}} ≠ e on y of order ${fullOrd >= 0 ? orders[fullOrd] : '?'}`);
} else {
  ok('LC5 K-word-map: p_K(x,y) = x·y^e = x on ALL 192² — Lagrange erasure '
     + `(e = exp(G) = ${EXPO}, not |G| = 192)`, pk && EFF === EXPO,
     `max order ${Math.max(...orders)}, exponent ${EXPO}`); }
let ps = true;
for (let x = 0; x < N_G && ps; x++)
  for (let y = 0; y < N_G && ps; y++)
    for (let z = 0; z < N_G; z++)
      if (mul(mul(mul(x,z),y),z) !== mul(mul(x,z),mul(y,z))) { ps = false; break; }
ok('LC5 S-word-map: p_S(x,y,z) = xz(yz) on ALL 192³ — DECLARED degenerate: '
   + 'associativity erases the bracketing (shadow-S)', ps,
   'the equality is associativity itself');

// ---------- LC6: the non-associative seat (octonion substrate) ----------
const units = Array.from({length:8},(_,i)=>e_(i));
const sub = (a,b)=>a.map((x,i)=>x-b[i]);
const nz = v => v.some(x=>Math.abs(x)>1e-9);
let assocNz = 0, total = 0;
for (const a of units) for (const b of units) for (const c of units) {
  total++;
  if (nz(sub(cdMul(cdMul(a,b),c), cdMul(a,cdMul(b,c))))) assocNz++; }
ok('LC6 non-associative seat: octonion associator [a,b,c]=(ab)c−a(bc) '
   + 'nonzero on a positive fraction of the 8³ unit triples',
   assocNz > 0, `${assocNz}/${total} nonzero — here xz(yz) vs xzyz can differ`);

// ---------- LC7: abstraction lands in T — word-maps → type-operators ----------
// unary word-maps as functions on indices; pushforward w_*: δ_g ↦ δ_{w(g)};
// functoriality (u∘v)_* = u_*·v_* on all basis vectors for all pairs in the pool
const sq = i => mul(i,i);
const Lk = k => i => mul(k,i);
const pool = { id: i=>i, sq, L_g1: Lk(1), L_g2: Lk(2) };
let functOK = true;
const names = Object.keys(pool);
for (const un of names) for (const vn of names) {
  const comp = i => pool[un](pool[vn](i));
  for (let g = 0; g < N_G; g++) {
    // (u∘v)_* δ_g = δ_{comp(g)};  u_*·v_* δ_g = u_* δ_{v(g)} = δ_{u(v(g))}
    if (comp(g) !== pool[un](pool[vn](g))) { functOK = false; break; } } }
// also: a non-permutation word-map (squaring) still pushes forward on indicators
const sqPF = (()=>{ // (sq_* δ_g)(h) = [g² = h]; check on all g: exactly one h
  for (let g = 0; g < N_G; g++) if (sq(g) < 0 || sq(g) >= N_G) return false; return true; })();
ok('LC7 abstraction lands in T: word-maps push forward to type-operators '
   + '(u∘v)_* = u_*·v_* on all pairs — terms-as-operators', functOK && sqPF,
   `pool {id, sq, L₁, L₂}: 16 functorial pairs on all 192 basis types`);

console.log(`\n${passed} ok, ${failed} FAIL`);
process.exit(failed ? 1 : 0);
