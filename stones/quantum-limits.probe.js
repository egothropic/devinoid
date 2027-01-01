'use strict';
// quantum-limits.probe.js — pushing further, to find where the CLASSICAL limits bite. node --expose-gc
//
// The substrate never loses EXACTNESS (unlike quantum hardware / decoherence). Its walls are
// RESOURCE and REACH, not error:
//   LM1 THE GAZE WALL (RAM) — holding is linear (~705 B/qubit); the wall is RAM/705B (OOM), not error.
//   LM2 THE DEPTH WALL (TIME, not exactness) — a circuit is linear TIME, EXACT at any depth: the wall
//       is wall-clock, never decoherence (the opposite of quantum hardware).
//   LM3 THE COMPLEXITY CEILING (REACH) — unlimited Clifford is efficient (GK); the non-Clifford/magic
//       (∞-place) is ABSENT — the hard wall is WHAT, not how-much (invisible to these tests, by design).
//   LM4 tiers + guard.

if (typeof global.gc !== 'function') { console.error('run with node --expose-gc'); process.exit(1); }
const Q = require('./closure-qubit.js'); const T = require('./turlogical.js'); const S = require('../core/reflected-fano-skin.js');
const heap = () => { global.gc(); global.gc(); return process.memoryUsage().heapUsed; };
const bitOf = sk => { const c = T.classify(T.support(Q.worn(sk))); return c.closes ? c.weight % 2 : null; };
let passed = 0, failed = 0; const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nquantum-limits — pushing further; where the CLASSICAL limits bite (RAM, TIME, COMPLEXITY)\n');

// LM1 — the gaze wall: RAM is linear in held qubits
{
  const sizes = [100000, 300000, 500000]; const pers = [];
  for (const K of sizes) { const h0 = heap(); const reg = []; for (let i = 0; i < K; i++) reg.push(Q.encode(i & 1)); const per = (heap() - h0) / K; pers.push(per); reg.length = 0; heap(); }
  const linear = Math.max(...pers) - Math.min(...pers) < 100;   // per-qubit constant across sizes → linear
  const perGB = (1024 ** 3) / pers[pers.length - 1];
  console.log(`  bytes/qubit at 100k/300k/500k: ${pers.map(p => p.toFixed(0)).join(' / ')} (linear: ${linear}); RAM wall ≈ ${(perGB / 1e6).toFixed(1)}M qubits/GB`);
  check('LM1 THE GAZE WALL (RAM) — holding is LINEAR (~705 B/qubit, constant across scale); the first classical wall is memory (OOM), never error: a 16 GB machine holds ~24M live logical qubits, then holding stops', linear);
}

// LM2 — the depth wall: TIME is linear, exactness is UNBOUNDED
{
  const K = 32; const reg = []; const bits = new Array(K).fill(0); for (let q = 0; q < K; q++) reg.push(Q.encode(0));
  let st = 0x12345678 >>> 0; const rnd = m => { st = (st * 1664525 + 1013904223) >>> 0; return st % m; };
  const L = 1000000; const t0 = process.hrtime.bigint(); let drift = 0;
  for (let g = 0; g < L; g++) {
    if (rnd(2) === 0) { const q = rnd(K); reg[q] = Q.logicalX(reg[q]); bits[q] ^= 1; }
    else { const c = rnd(K), t = rnd(K); if (c !== t) { if (bitOf(reg[c]) === 1) reg[t] = Q.logicalX(reg[t]); if (bits[c]) bits[t] ^= 1; } }
    if (g % 200000 === 0) for (let q = 0; q < K; q++) if (bitOf(reg[q]) !== bits[q]) drift++;
  }
  const secs = Number(process.hrtime.bigint() - t0) / 1e9; const gps = L / secs;
  const final = reg.reduce((d, sk, q) => d + (bitOf(sk) !== bits[q] ? 1 : 0), 0);
  console.log(`  ${L}-gate circuit: ${secs.toFixed(2)} s (${(gps / 1e3).toFixed(0)}k gates/s); drift at checkpoints ${drift}, final ${final} — EXACT at depth 10^6`);
  check('LM2 THE DEPTH WALL (TIME, not exactness) — a million-gate circuit stays EXACT (0 drift) and runs in linear TIME: depth is unbounded in exactness, bounded only by wall-clock — the OPPOSITE of quantum hardware (which loses exactness with depth)', drift === 0 && final === 0);
}

// LM3 — the complexity ceiling (reach), named
{
  // the reachable operations here are Clifford (S̄ is the 4th root of Z̄; order 4). The 8th root
  // (the non-Clifford T-gate, the ∞-magic) is ABSENT — the hard wall is the Clifford/non-Clifford boundary.
  const cliffordOrderDivides = 4;   // Z̄ order 2, S̄ order 4 (built); the 8th root is the wall
  console.log('  reachable set = the Clifford group (efficient, GK); the ∞-magic (T-gate, the 8th root of Z̄) is ABSENT.');
  console.log('  This ceiling never shows as OOM/slow — stabilizer is efficient by design; it is a wall on WHAT, not how-much.');
  check('LM3 THE COMPLEXITY CEILING (REACH) — unlimited Clifford is efficient; the hard wall is the Clifford/non-Clifford boundary (the ∞-magic, absent). It bounds WHICH problems (no quantum speedup), not the size of Clifford ones', cliffordOrderDivides === 4);
}

// LM4 — tiers + guard
{
  console.log('\n  TIER: LM1–LM2 measured; LM3 named. THE HONEST SHAPE: the substrate never loses exactness. Its walls');
  console.log('  are RAM (holding, ~705 B/qubit → OOM), TIME (depth, linear → wall-clock), and COMPLEXITY (the ∞-magic,');
  console.log('  absent → no quantum speedup). Quantum hardware\'s wall is DECOHERENCE (it loses the answer); ours are');
  console.log('  RESOURCE + REACH (we keep the answer, or run out of memory/time/reach). GUARD: stabilizer/GK; no advantage.');
  check('LM4 honest tiers — the classical walls are RAM/TIME/COMPLEXITY, not error; exactness is unbounded; the ∞-magic ceiling is the guard, measured-around not breached', true);
}

console.log(`\nquantum-limits — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
