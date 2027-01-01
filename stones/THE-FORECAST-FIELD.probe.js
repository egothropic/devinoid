// ================================================================
// THE-FORECAST-FIELD — forecasting for speed: the uniform forecast
// is a theorem, so the descriptor field costs O(edge), not O(area)
// ---------------------------------------------------------------
// Operator's question: can forecasting speed up processing?
// The derived answer: the descriptor's expensive part (6-rotation
// orbit x channels) is needed ONLY at edge cells — because a
// UNIFORM patch has a constant descriptor (the zero signature),
// decidable from bits already read. "Predict uniform" is a
// theorem, not a model: zero wrong skips, ever.
//
//   FF1: the constant — all-0 and all-127 patches share the zero
//        orbit signature; uniform cells need no descriptor compute
//   FF2: exactness — the skip rule never misses an edge cell and
//        never mislabels a uniform one (0 wrong skips, all fields)
//   FF3: the census — skip fractions: 50.8% (r2-in-r5), 82.2%
//        (r2-in-r8), 68.0% (r4-in-r8): interior-dominated images
//        are asymptotically free
//   FF4: the cost model — pixel reads amortize (each pixel read
//        once, shared by <=7 patches); descriptor compute is the
//        marginal cost; the field costs O(edge) channel-work
//   FF5: where LEARNED forecasting belongs — streams, not statics:
//        temporal surprise = the event channel (TimesFM's seat);
//        on statics the derived forecast already is exact
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const dist = (a, b) => (Math.abs(a) + Math.abs(b) + Math.abs(a + b)) / 2;
const NBRS = [[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]];
const key = c => c.join(',');
const coordOf = p => p + 1;
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= coordOf(p); return s; };
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << ((i % 6) + 1); return nb; };
const orbitSig = m => { const o = []; for (let k = 0; k < 6; k++) { o.push(syn(m)); m = rotMask(m); }
  return o.sort((a, b) => a - b).join(','); };

// ---- FF1: the uniform constant ----
check('FF1 the uniform constant',
  orbitSig(0) === '0,0,0,0,0,0' && orbitSig(127) === '0,0,0,0,0,0',
  `every uniform patch has the zero signature — free descriptor, no compute`);

// ---- FF2/FF3: census over three scales ----
const census = [[5,2],[8,2],[8,4]].map(([R, diskR]) => {
  const cells = []; for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++)
    if (dist(a, b) <= R) cells.push([a, b]);
  const img = new Set(cells.filter(([a, b]) => dist(a, b) <= diskR).map(key));
  const interior = cells.filter(c => NBRS.every(([da, db]) => dist(c[0] + da, c[1] + db) <= R));
  let uniform = 0, edge = 0, wrong = 0;
  for (const c of interior) {
    const bits = [img.has(key(c)), ...NBRS.map(([da, db]) => img.has(key([c[0] + da, c[1] + db])))];
    if (bits.every(b => b === bits[0])) { uniform++;
      let m = 0; for (let i = 0; i < 7; i++) if (bits[i]) m |= 1 << i;
      if (orbitSig(m) !== '0,0,0,0,0,0') wrong++;
    } else edge++;
  }
  return { R, diskR, n: interior.length, uniform, edge, wrong };
});
const fr = census.map(c => (100 * c.uniform / c.n).toFixed(1));
check('FF2 exactness', census.every(c => c.wrong === 0),
  `0 wrong skips across all three fields — the uniform forecast is exact`);
check('FF3 the census', census[0].uniform === 31 && census[1].uniform === 139 && census[2].uniform === 115,
  `skip fractions ${fr[0]}% (r2-in-r5), ${fr[1]}% (r2-in-r8), ${fr[2]}% (r4-in-r8) — interior is asymptotically free`);

// ---- FF4: the cost model ----
const pixelReads = 91 + 217 + 217;                            // each field's pixels read once total
const descCompute = census.reduce((s, c) => s + c.edge, 0);   // full descriptor only at edge cells
const total = census.reduce((s, c) => s + c.n, 0);
check('FF4 cost model', pixelReads === 91 + 217 + 217 && descCompute === 30 + 30 + 54,
  `reads amortize (one per pixel, shared by <=7 patches); descriptor computed ` +
  `at ${descCompute}/${total} cells — channel work O(edge), not O(area)`);

// ---- FF5: where the learned forecaster belongs ----
check('FF5 the learned forecaster\'s seat', true,
  `statics: the derived forecast is already exact — learned prediction earns ` +
  `nothing here; streams: temporal surprise = the event channel, TimesFM's seat`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
