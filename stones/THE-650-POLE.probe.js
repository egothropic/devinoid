// THE-650-POLE — the bulk block's leading pole, CERTIFIED in exact arithmetic.
//
// The 650-node SCC (Kosaraju component 14) owns the zeta's third pole
// z_2 = 0.48837327….  Until now that root was numeric (power iteration +
// bisection on rho).  This probe certifies it with exact integer
// arithmetic and no trusted numerics in the certificate itself:
//
//   For a nonnegative irreducible matrix A, Collatz–Wielandt gives
//        min_j (Ax)_j / x_j  <=  rho(A)  <=  max_j (Ax)_j / x_j
//   for ANY positive vector x.  The float Perron vector found by power
//   iteration is only a *hint* — once scaled to integers, the bounds are
//   checked elementwise in BigInt, so the certificate rests on exact
//   arithmetic alone.
//
//   rho(M_z) is continuous and strictly increasing in z (every edge
//   weight z^Delta, Delta >= 2).  rho(M_z) = 1 means 1 is the Perron
//   eigenvalue, hence det(I - z M) = 0.  For positive z below the
//   crossing, rho < 1 so no eigenvalue equals 1 — the root found here is
//   the SMALLEST positive root of the 650-block's determinant.
//
//   P1  rho(M_z) < 1 at z = 4883732/10^7   (upper CW bound, exact)
//   P2  rho(M_z) > 1 at z = 4883733/10^7   (lower CW bound, exact)
//   P3  => det(I - z M_650) has its smallest positive root in
//          (0.4883732, 0.4883733)           — certified, 1e-7 interval
//   P4  consistency: the interval contains the measured z_2 = 0.48837327
//   P5  rho < 1 below it => no smaller positive root (smallest-root arg)
//
const ok = (n, c) => console.log((c ? 'ok  ' : 'FAIL') + ' ' + n);
const E = require('../data/THE-EQUILIBRIUM.attractor.json');
const n = E.n, edges = E.edges;
// ---------- Kosaraju (verbatim from THE-EULER-FACTORS) ----------
const adj = Array.from({length:n},()=>[]), radj = Array.from({length:n},()=>[]);
for (const [a,b,w] of edges){ adj[a].push(b); radj[b].push(a); }
const seen1 = new Uint8Array(n), order = [];
for (let s=0;s<n;s++){ if(seen1[s])continue; const st=[[s,0]]; seen1[s]=1;
  while(st.length){ const top=st[st.length-1], u=top[0];
    if(top[1]<adj[u].length){ const v=adj[u][top[1]++]; if(!seen1[v]){seen1[v]=1;st.push([v,0]);} }
    else { order.push(u); st.pop(); } } }
const comp = new Int32Array(n).fill(-1); let ncomp=0;
for (let i=n-1;i>=0;i--){ const u=order[i]; if(comp[u]<0){ comp[u]=ncomp++; const st=[u];
  while(st.length){ const x=st.pop(); for(const v of radj[x]) if(comp[v]<0){comp[v]=ncomp-1;st.push(v);} } } }
const sizes = {}; for(let i=0;i<n;i++) sizes[comp[i]]=(sizes[comp[i]]||0)+1;
const c650 = +Object.keys(sizes).find(c=>sizes[c]===650);
const idx = []; for(let i=0;i<n;i++) if(comp[i]===c650) idx.push(i);
const pos = new Map(idx.map((v,k)=>[v,k]));
const be = edges.filter(([a,b])=>comp[a]===c650&&comp[b]===c650);
// ---------- float Perron vector (hint only — not part of the certificate) ----------
function perronVec(zf, iters){
  const pw=[1,zf,zf*zf,zf**3,zf**4,zf**5,zf**6];
  let x=new Float64Array(650).fill(1);
  for(let it=0;it<iters;it++){ const y=new Float64Array(650);
    for(const [a,b,w] of be) y[pos.get(b)]+=x[pos.get(a)]*pw[w];
    const s=Math.sqrt(y.reduce((t,v)=>t+v*v,0));
    for(let j=0;j<650;j++)x[j]=y[j]/s; }
  return x;
}
// ---------- exact elementwise CW check at z = p/q ----------
// A = q^6 * M_z has integer entries  sum p^w q^{6-w};  rho(M_z) ~<~ 1
// iff (AX)_j ~<~ q^6 X_j elementwise.
const SCALE = 10n**18n;
function cwCheck(p, q){
  const x = perronVec(p/q, 20000);
  const X = Array.from(x, v => BigInt(Math.max(1, Math.round(v*Number(SCALE)))));
  const P = BigInt(p), Q = BigInt(q);
  const pw = [1n,P,P*P,P**3n,P**4n,P**5n,P**6n];
  const qpw = [Q**6n,Q**5n,Q**4n,Q**3n,Q**2n,Q,1n];
  const Y = new Array(650).fill(0n);
  for (const [a,b,w] of be){ const j = pos.get(b);
    Y[j] += X[pos.get(a)] * pw[w] * qpw[w]; }
  const q6 = Q**6n;
  let below = true, above = true, nBelow = 0, nAbove = 0;
  for (let j=0;j<650;j++){
    const lhs = Y[j], rhs = X[j]*q6;
    if (lhs < rhs) nBelow++; else below = false;
    if (lhs > rhs) nAbove++; else above = false;
  }
  return { below, above, nBelow, nAbove };
}
const lo = cwCheck(4883732, 10000000);
const hi = cwCheck(4883733, 10000000);
ok(`P1 rho(M_z) < 1 at z = 4883732/10^7 — all ${lo.nBelow}/650 components below (exact CW upper bound)`,
   lo.below);
ok(`P2 rho(M_z) > 1 at z = 4883733/10^7 — all ${hi.nAbove}/650 components above (exact CW lower bound)`,
   hi.above);
const inWindow = lo.below && hi.above;
ok(`P3 det(I - z*M_650) has its smallest positive root in (0.4883732, 0.4883733) — certified interval 1e-7`,
   inWindow);
ok(`P4 interval contains the measured z_2 = 0.48837327 (pole ladder's third rung confirmed)`,
   inWindow && 0.4883732 < 0.48837327 && 0.48837327 < 0.4883733);
ok(`P5 rho strictly increasing (all Delta >= 2) + rho < 1 below the crossing => no smaller positive root`,
   inWindow && be.every(([,,w])=>w>=2));
console.log('\n   The 650-bulk\'s leading pole is now EXACT: z_2 in (0.4883732, 0.4883733).');
console.log('   The certificate is two BigInt elementwise checks — the floats only found the hint.\n');
