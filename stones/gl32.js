// ================================================================
// gl32.js — GL(3,2) = PSL(2,7) on the corpus's own MATS carrier
// (NEW ORGAN — shared group machinery for the GROUP-FOURIER vein)
// ---------------------------------------------------------------
// Elements: 3x3 invertible binary matrices, encoded as integer ids —
// three columns of 3 bits: id = c1 | c2<<3 | c3<<6, identity = 273.
//   mat(id): vector action (v -> image)        comp: multiplication
//   det2: invertibility test                   G: all 168 ids
//   ID: the identity's id                      INV[g]: inverse
//   ord(g): order                              pos: id -> index in G
//   classes: six conjugacy classes sorted by (order, size)
//            [1A, 2A, 3A, 4A, 7A, 7B] = sizes 1,21,56,42,24,24
//   clsIdx[g]: class index                     CST: class-algebra
//            structure constants CST[i][j][k]
//   btranspose(g), binv(g): the dual door (g -> g^{-T}) helpers
// ================================================================
const ID = 273;
const mat = id => { const c = [0, id & 7, (id >> 3) & 7, (id >> 6) & 7];
  return v => ((v & 1) ? c[1] : 0) ^ ((v & 2) ? c[2] : 0) ^ ((v & 4) ? c[3] : 0); };
const comp = (a, b) => { const fa = mat(a), fb = mat(b);
  return fa(fb(1)) | (fa(fb(2)) << 3) | (fa(fb(4)) << 6); };
const det2 = id => { const c1 = id & 7, c2 = (id >> 3) & 7, c3 = (id >> 6) & 7;
  if (!c1 || !c2 || !c3 || c2 === c1) return 0;
  return [0, c1, c2, c1 ^ c2].includes(c3) ? 0 : 1; };
const G = [...Array(512).keys()].filter(det2);
const pos = {}; G.forEach((g, i) => { pos[g] = i; });
const INV = {}; G.forEach(g => { INV[g] = G.find(h => comp(g, h) === ID); });
const ord = g => { let h = ID, n = 0; do { h = comp(g, h); n++; } while (h !== ID); return n; };
const classes = (() => { const seen = new Set(); const out = [];
  for (const g of G) { if (seen.has(g)) continue;
    const cl = [...new Set(G.map(h => comp(comp(h, g), INV[h])))];
    cl.forEach(x => seen.add(x)); out.push(cl); }
  out.sort((a, b) => ord(a[0]) - ord(b[0]) || a.length - b.length); return out; })();
const clsIdx = {}; classes.forEach((cl, i) => cl.forEach(g => { clsIdx[g] = i; }));
const CST = (() => { const n = classes.length;
  const C = Array.from({ length: n }, () => Array.from({ length: n }, () => new Array(n).fill(0)));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    const zk = classes[k][0]; let cnt = 0;
    for (const x of classes[i]) for (const y of classes[j]) if (comp(x, y) === zk) cnt++;
    C[i][j][k] = cnt; } return C; })();
const btranspose = g => { const f = mat(g); // rows -> columns
  const r = [1, 2, 4].map(bit => (f(1) & bit ? 1 : 0) | (f(2) & bit ? 2 : 0) | (f(4) & bit ? 4 : 0));
  return r[0] | (r[1] << 3) | (r[2] << 6); };
const binv = g => INV[g];

module.exports = { mat, comp, det2, G, ID, INV, pos, ord, classes, clsIdx, CST, btranspose, binv };
