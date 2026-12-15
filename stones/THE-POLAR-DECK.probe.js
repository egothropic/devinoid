'use strict';
// THE-POLAR-DECK.probe.js — every paired SCC-block of the 940-type attractor
// is a regular ℤ/2-cover; on the 74/650 the deck involution is the group's
// central −I (element h=4). The Aurifeuilian twins A19/B19 are the two sheets.
// Run: node THE-POLAR-DECK.probe.js   (from stones/)
const fs = require('fs');
const { cdMul, basis } = require('../core/pitfold-compress.js');
let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('ok   ' + name); } else { fail++; console.log('FAIL ' + name); } };

/* ---------- group machinery (192-element fiber product) ---------- */
const e_ = a => basis(a, 3);
const half = L4 => { const q = new Array(8).fill(0); L4.forEach(i => q[i] = 0.5); return q; };
const WL = [e_(1), e_(2), half([0, 1, 2, 3])];
const matOf = a => { const c = []; for (let i = 0; i < 8; i++) c.push(cdMul(a, e_(i)));
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => c[j][i])); };
const mmul = (A, B) => A.map((r, i) => { const o = new Array(8); for (let j = 0; j < 8; j++) { let s = 0; for (let k = 0; k < 8; k++) s += A[i][k] * B[k][j]; o[j] = s; } return o; });
const mkey = A => A.map(r => r.map(x => Math.round(x * 4096)).join(',')).join(';');
const I = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? 1 : 0));
const grp = (() => { const seen = new Map(); seen.set(mkey(I), I); let fr = [I];
  while (fr.length) { const nxt = []; for (const A of fr) for (const g of WL.map(matOf)) {
    const B = mmul(g, A), k = mkey(B); if (!seen.has(k)) { seen.set(k, B); nxt.push(B); } } fr = nxt; }
  return [...seen.values()]; })();
const idxOf = A => grp.findIndex(B => mkey(B) === mkey(A));
const MUL = new Int16Array(192 * 192);
for (let i = 0; i < 192; i++) for (let j = 0; j < 192; j++) MUL[i * 192 + j] = idxOf(mmul(grp[i], grp[j]));
const mul = (i, j) => MUL[i * 192 + j];
const negI = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => i === j ? -1 : 0));

/* ---------- attractor graph + types ---------- */
const D = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data','THE-INNER-CYCLE.types.json')));
const types = D.types.map(t => Array.isArray(t) ? t : Object.keys(t).sort((a, b) => a - b).map(k => t[k]));
const typeSet = new Map(types.map((t, i) => [t.join(','), i]));
const norm = d => { const m = Math.min(...d); return d.map(v => v - m).join(','); };
const piR = a => Array.from({ length: 192 }, (_, g) => mul(g, a));
const piL = a => Array.from({ length: 192 }, (_, g) => mul(a, g));
const R = (t, a) => norm(piR(a).map(g => t[g]));
const L = (t, a) => norm(piL(a).map(g => t[g]));
const n = D.n;
const adj = {}, radj = {}, wmap = {};
for (const [a, b, w] of D.trans) { (adj[a] = adj[a] || []).push(b); (radj[b] = radj[b] || []).push(a); wmap[a + ',' + b] = w; }
/* SCC via Kosaraju */
const s1 = new Uint8Array(n), ord = [];
for (let s = 0; s < n; s++) { if (s1[s]) continue; const st = [[s, 0]]; s1[s] = 1;
  while (st.length) { const t = st[st.length - 1], u = t[0];
    if (t[1] < (adj[u] || []).length) { const v = adj[u][t[1]++]; if (!s1[v]) { s1[v] = 1; st.push([v, 0]); } }
    else { ord.push(u); st.pop(); } } }
const comp = new Int32Array(n).fill(-1); let nc = 0;
for (let i = n - 1; i >= 0; i--) { const u = ord[i]; if (comp[u] < 0) { comp[u] = nc++; const st = [u];
  while (st.length) { const x = st.pop(); for (const v of (radj[x] || [])) if (comp[v] < 0) { comp[v] = nc - 1; st.push(v); } } } }
const sizes = {}; for (let i = 0; i < n; i++) sizes[comp[i]] = (sizes[comp[i]] || 0) + 1;

/* two-sided coarsest equitable refinement → mate map + cell list */
function pairCover(c) {
  const ns = [...Array(n).keys()].filter(i => comp[i] === c); const nset = new Set(ns);
  const inE = new Map(ns.map(v => [v, []])), outE = new Map(ns.map(v => [v, []]));
  for (const a of ns) for (const b of (adj[a] || [])) if (nset.has(b)) { inE.get(b).push(a); outE.get(a).push(b); }
  let cell = new Map(ns.map(v => [v, 0]));
  for (let it = 0; it < 400; it++) {
    const remap = new Map(), sig = new Map(); let c0 = 0;
    for (const v of ns) {
      const s = cell.get(v) + '|' + inE.get(v).map(a => cell.get(a) + ':' + wmap[a + ',' + v]).sort().join(',')
              + '|' + outE.get(v).map(b => cell.get(b) + ':' + wmap[v + ',' + b]).sort().join(',');
      if (!remap.has(s)) remap.set(s, c0++);
      sig.set(v, remap.get(s));
    }
    let same = true; for (const v of ns) if (sig.get(v) !== cell.get(v)) same = false;
    cell = sig; if (same) break;
  }
  const bc = new Map(); for (const v of ns) { const c2 = cell.get(v); if (!bc.has(c2)) bc.set(c2, []); bc.get(c2).push(v); }
  const mate = new Map();
  for (const vs of bc.values()) if (vs.length === 2) { mate.set(vs[0], vs[1]); mate.set(vs[1], vs[0]); }
  return { ns, nset, mate, cells: bc };
}
const isAuto = (ns, nset, mate) => {   // weight-preserving digraph automorphism?
  if (mate.size !== ns.length) return false;
  for (const v of ns) if (!nset.has(mate.get(v))) return false;
  for (const a of ns) {
    const ma = mate.get(a);
    const outs = new Map(); for (const b of (adj[a] || [])) if (nset.has(b)) outs.set(mate.get(b), wmap[a + ',' + b]);
    const mo = new Map(); for (const b of (adj[ma] || [])) if (nset.has(b)) mo.set(b, wmap[ma + ',' + b]);
    if (outs.size !== mo.size) return false;
    for (const [k, w] of outs) if (mo.get(k) !== w) return false;
  }
  return true;
};

const comps60 = Object.keys(sizes).map(Number).filter(c => sizes[c] === 60);
const c74 = Number(Object.keys(sizes).find(c => sizes[c] === 74));
const c650 = Number(Object.keys(sizes).find(c => sizes[c] === 650));
const c48 = Number(Object.keys(sizes).find(c => sizes[c] === 48));
const c37 = Number(Object.keys(sizes).find(c => sizes[c] === 37));

const covers = {};
for (const c of [...comps60, c74, c650]) covers[c] = pairCover(c);

/* ---------- C1: all-pairs partitions ---------- */
ok('C1 all-pairs: 650->' + covers[c650].cells.size + ', 74->' + covers[c74].cells.size +
   ', 60s->' + comps60.map(c => covers[c].cells.size),
   covers[c650].cells.size === 325 && covers[c74].cells.size === 37 &&
   comps60.every(c => covers[c].cells.size === 30) &&
   [...comps60, c74, c650].every(c => [...covers[c].cells.values()].every(vs => vs.length === 2)));

/* ---------- C2: regular covers ---------- */
ok('C2 mate is a weight-preserving digraph automorphism on all four paired blocks',
   [...comps60, c74, c650].every(c => isAuto(covers[c].ns, covers[c].nset, covers[c].mate)));

/* ---------- C3: deck = R_4 = R_{-I} on 74 & 650 ---------- */
const r4Partner = v => typeSet.get(R(types[v], 4));
let m74 = 0, m650 = 0;
for (const v of covers[c74].ns) if (r4Partner(v) === covers[c74].mate.get(v)) m74++;
for (const v of covers[c650].ns) if (r4Partner(v) === covers[c650].mate.get(v)) m650++;
ok('C3 deck involution is R_{-I}: 74 ' + m74 + '/74, 650 ' + m650 + '/650', m74 === 74 && m650 === 650);

/* ---------- C4: center = V4, action census ---------- */
const isNegI = mkey(grp[4]) === mkey(negI);
const order = h => { let x = h, k = 1; while (x !== 0) { x = mul(x, h); k++; } return k; };
const central = [...Array(192).keys()].filter(h => [...Array(192).keys()].every(g => mul(g, h) === mul(h, g)));
const blockTypes = c => covers[c] ? covers[c].ns : [...Array(n).keys()].filter(i => comp[i] === c);
const inBlockCt = (c, h) => { const ns = blockTypes(c), nset = new Set(ns); let k = 0, fx = 0;
  for (const v of ns) { const j = typeSet.get(R(types[v], h)); if (j !== undefined && nset.has(j)) { k++; if (j === v) fx++; } }
  return [k, fx]; };
const k74 = inBlockCt(c74, 4)[0], k650 = inBlockCt(c650, 4)[0];
const [k48, f48] = inBlockCt(c48, 4);
const k37 = inBlockCt(c37, 4)[0];
const k60a = inBlockCt(comps60[0], 4)[0];
const k190 = inBlockCt(c650, 190)[0], k191 = inBlockCt(c650, 191)[0];
ok('C4 grp[4]=-I; Z(G)={0,4,190,191} V4; R_{-I}: 74 ' + k74 + ', 650 ' + k650 +
   ', 48 ' + k48 + '/' + f48 + 'fixed, 37 ' + k37 + ', 60 ' + k60a + ', 190/191 ' + k190 + '/' + k191,
   isNegI && central.length === 4 && central.every(h => order(h) <= 2) && mul(190, 191) === 4 &&
   k74 === 74 && k650 === 650 && k48 === 48 && f48 === 48 && k37 === 0 && k60a === 0 && k190 === 0 && k191 === 0);

/* ---------- C5: 60-block deck is type-invisible ---------- */
{
  const c = comps60[0], { ns, mate } = covers[c];
  let genFound = false;
  for (let h = 0; h < 192; h++) {
    let r = 0, l = 0;
    for (const v of ns) {
      if (typeSet.get(R(types[v], h)) === mate.get(v)) r++;
      if (typeSet.get(L(types[v], h)) === mate.get(v)) l++;
    }
    if (r === ns.length || l === ns.length) genFound = true;
  }
  let permOK = true;
  for (const v of ns) {
    const a = types[v].slice().sort((x, y) => x - y).join(',');
    const b = types[mate.get(v)].slice().sort((x, y) => x - y).join(',');
    if (a !== b) { permOK = false; break; }
  }
  ok('C5 60-block deck: no group translation generates it; mate type not a coordinate permutation',
     !genFound && !permOK);
}

/* ---------- C6–C8: sheet decomposition of det_650 (mod p gcds) ---------- */
const P = 1000033n;
const readC = f => fs.readFileSync(require('path').join(__dirname,'..','crt650',f)).toString().trim().split(',').map(BigInt);
const mod = (a, p) => ((a % p) + p) % p;
const pmul = (a, b, p) => { const r = new Array(a.length + b.length - 1).fill(0n);
  for (let i = 0; i < a.length; i++) if (a[i]) for (let j = 0; j < b.length; j++) r[i + j] = (r[i + j] + a[i] * b[j]) % p;
  return r; };
const pdiv = (a, b, p) => { if (a.length < b.length) return [[], a];
  const aa = a.slice(); const q = new Array(aa.length - b.length + 1).fill(0n);
  const invLead = modPow(mod(b[b.length - 1], p), p - 2n, p);
  for (let i = q.length - 1; i >= 0; i--) { const c = mod(aa[b.length - 1 + i] * invLead, p); q[i] = c;
    for (let j = 0; j < b.length; j++) aa[j + i] = mod(aa[j + i] - c * b[j], p); }
  return [q, aa]; };
function modPow(a, e, p) { let r = 1n, x = a; while (e) { if (e & 1n) r = r * x % p; x = x * x % p; e >>= 1n; } return r; }
const pgcd = (a, b, p) => { a = a.map(x => mod(x, p)); b = b.map(x => mod(x, p));
  const trim = x => { while (x.length && x[x.length - 1] === 0n) x.pop(); return x; };
  a = trim(a); b = trim(b);
  if (a.length < b.length) { const t = a; a = b; b = t; }
  while (b.length) { const [, r] = pdiv(a, b, p); a = b; b = trim(r.slice()); }
  return a.length - 1; };
const deg = a => a.length - 1;
const det650 = readC('f650_coeffs.txt'), dQ325 = readC('q325_coeffs.txt'),
      dQin = readC('q252in_coeffs.txt'), q907 = readC('q907_coeffs.txt'),
      dTw = readC('twist826_coeffs.txt'), X = readC('X165_coeffs.txt');
const exactDiv = (a, b) => {   // exact ℤ division via BigInt
  const aa = a.slice(), q = new Array(aa.length - b.length + 1).fill(0n);
  for (let i = q.length - 1; i >= 0; i--) {
    if (aa[b.length - 1 + i] % b[b.length - 1] !== 0n) return null;
    const c = aa[b.length - 1 + i] / b[b.length - 1]; q[i] = c;
    for (let j = 0; j < b.length; j++) aa[j + i] -= c * b[j];
  }
  return aa.slice(0, b.length - 1).every(x => x === 0n) ? q : null;
};
const q1 = exactDiv(det650, dQ325), q2 = exactDiv(dQ325, dQin);
const sameUpToSign = (a, b) => a && a.length === b.length &&
   (a.join(',') === b.join(',') || a.map(x => -x).join(',') === b.join(','));
ok('C6 det_650 = det_Q325 * det_tw (deg ' + deg(dQ325) + '+' + deg(dTw) + '), det_Q325 = det_Qin * X (X deg ' + deg(X) + ')',
   deg(dQ325) === 809 && deg(dTw) === 826 && deg(X) === 165 &&
   sameUpToSign(q1, dTw) && sameUpToSign(q2, X));
ok('C7 q_907 = q_127 * q_780: gcd degs ' + pgcd(q907, dQ325, P) + ' (base) + ' + pgcd(q907, dTw, P) + ' (twisted)',
   pgcd(q907, dQ325, P) === 127 && pgcd(q907, dTw, P) === 780 && pgcd(q907, X, P) === 127);
/* A19 / B19 from the committed factor record */
const rec = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data','THE-650-DETERMINANT.factors.json')))['f_650']['f_1533_split'];
const parse = s => { s = s.replace(/ /g, ''); const c = {};
  for (const t of s.match(/[+-]?[^+-]+/g)) {
    const m = t.match(/^([+-]?\d*)z\^?(\d*)$/);
    if (m) { let co = m[1]; co = co === '' || co === '+' ? 1 : co === '-' ? -1 : parseInt(co);
      c[m[2] === '' ? 1 : parseInt(m[2])] = co; } else c[0] = parseInt(t); }
  const arr = new Array(Math.max(...Object.keys(c).map(Number)) + 1).fill(0n);
  for (const k in c) arr[k] = BigInt(c[k]); return arr; };
const A19 = parse(rec.A19), B19 = parse(rec.B19);
ok('C8 twins are the sheets: A19|twisted(' + pgcd(A19, dTw, P) + '), B19|X(' + pgcd(B19, X, P) + ')',
   pgcd(A19, dTw, P) === 19 && pgcd(A19, X, P) === 0 && pgcd(B19, X, P) === 19 && pgcd(B19, dTw, P) === 0);

/* ---------- C9: 325-quotient is two-sided prime ---------- */
{
  const es = fs.readFileSync(require('path').join(__dirname,'..','crt650','q325_edges.txt')).toString().trim().split(/\s+/).map(Number);
  const qadj = new Map(), qradj = new Map(), qw = {};
  for (const e of es) { const i = Math.floor(e / 3250), j = Math.floor((e % 3250) / 10), w = e % 10;
    if (!qadj.has(i)) qadj.set(i, []); if (!qradj.has(j)) qradj.set(j, []);
    qadj.get(i).push(j); qradj.get(j).push(i); qw[i + ',' + j] = w; }
  const nodes = new Set([...qadj.keys(), ...qradj.keys()]);
  let cell = new Map([...nodes].map(v => [v, 0]));
  for (let it = 0; it < 400; it++) {
    const remap = new Map(), sig = new Map(); let c0 = 0;
    for (const v of nodes) {
      const s = cell.get(v) + '|' + (qradj.get(v) || []).map(a => cell.get(a) + ':' + qw[a + ',' + v]).sort().join(',')
              + '|' + (qadj.get(v) || []).map(b => cell.get(b) + ':' + qw[v + ',' + b]).sort().join(',');
      if (!remap.has(s)) remap.set(s, c0++);
      sig.set(v, remap.get(s));
    }
    let same = true; for (const v of nodes) if (sig.get(v) !== cell.get(v)) same = false;
    cell = sig; if (same) break;
  }
  const ncells = new Set(cell.values()).size;
  ok('C9 base quotient two-sided prime: ' + nodes.size + ' nodes -> ' + ncells + ' cells',
     nodes.size === 325 && ncells === 325);
}

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
