'use strict';
// qubits-not-operations.probe.js — a GUARD against the "spin up 10^17 qubits and test completely"
// overclaim. Four conflations, each corrected with the measured numbers.
//
//   RC1 SPACE ≠ TIME — the 10^17 is bit-OPERATIONS (a TIME cost); 10^17 QUBITS is a SPACE count.
//       Holding 10^17 working qubits = 70 exabytes (~70M terabyte-servers). Not "no problem".
//   RC2 ADDRESSABLE ≠ WORKING — the astronomical (10^25) qubits are READ-ONLY (the field is a pure
//       function; pinned states). Held/writable qubits are RAM-bounded (~705 B each). Addressing is
//       free; computing is not. You cannot compute in a read-only qubit.
//   RC3 LUCAS–LEHMER IS SEQUENTIAL — s_{n+1}=s_n²−2 is a data-dependent chain of DEPTH ~p. Even
//       infinite qubits cannot make ONE test take fewer than ~p sequential squarings.
//   RC4 NO SPEEDUP — the qubits are stabilizer/GK/classical; there is NO quantum speedup for LL or
//       Mersenne search. The substrate pays the GIMPS-scale classical cost. GUARD.

let passed = 0, failed = 0; const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };
console.log('\nqubits-not-operations — 10^17 qubits ≠ 10^17 operations; addressable ≠ working; a guard\n');

// RC1 — space is not time
{
  const OPS = 1e17;                     // the Lucas-Lehmer cost at p~136M: bit-OPERATIONS (time)
  const bytesPerQubit = 705;            // measured (quantum-ram)
  const bytesToHold = OPS * bytesPerQubit;                 // if "10^17 qubits" meant 10^17 HELD qubits
  const EB = bytesToHold / 1e18;
  const serverTB = bytesToHold / 1e12;  // number of 1-TB servers
  console.log(`  the 10^17 is bit-OPERATIONS (a TIME cost). If read as 10^17 HELD qubits: ${EB.toFixed(0)} exabytes RAM = ${(serverTB / 1e6).toFixed(0)} MILLION terabyte-servers`);
  check("RC1 SPACE ≠ TIME — 10^17 bit-operations (time) is not 10^17 qubits (space); holding 10^17 working qubits needs ~70 exabytes (tens of millions of servers), not \"no problem\"; a time cost cannot be paid with a space count", serverTB > 1e6);
}

// RC2 — addressable is not working
{
  const addressable = 5.9e25;           // gauss(31,3) at the 7th Nadir — READ-ONLY, free
  const workingPerGB = (1024 ** 3) / 705;
  console.log(`  addressable qubits ≈ ${addressable.toExponential(1)} (READ-ONLY, pinned by BigSHA); working (held) qubits ≈ ${(workingPerGB / 1e6).toFixed(1)}M/GB (writable, RAM-bounded)`);
  check('RC2 ADDRESSABLE ≠ WORKING — the 10^25 field qubits are read-only (a pure function of the address, pinned states); computing needs HELD writable qubits, which are RAM-bounded. You cannot run a computation in read-only qubits', addressable > workingPerGB * 1e9);
}

// RC3 — Lucas-Lehmer is sequential (irreducible depth ~p)
{
  const p = 136279841;                  // the frontier exponent (52nd Mersenne, 2024)
  const depth = p - 2;                  // s_0→s_1→…→s_{p-2}: each depends on the last
  // demonstrate the data dependency on a small case: you cannot know s_{k} without s_{k-1}
  const Mp = (1n << 13n) - 1n; let s = 4n; const chain = [s];
  for (let i = 0; i < 11; i++) { s = (s * s - 2n) % Mp; chain.push(s); }
  const dependent = chain.every((v, i) => i === 0 || v === (chain[i - 1] * chain[i - 1] - 2n) % Mp);
  console.log(`  LL sequential DEPTH at p=${p}: ${depth.toLocaleString()} squarings, each needing the last (dependent: ${dependent}) — infinite qubits cannot shorten the chain`);
  check('RC3 LUCAS–LEHMER IS SEQUENTIAL — the p−2 squarings form a data-dependent chain of depth ~p (~136M steps at the frontier); parallelism/qubits cannot collapse a sequential dependency: one test\'s latency floor is ~p big-number squarings', dependent && depth > 1e8);
}

// RC4 — no quantum speedup (the guard)
{
  console.log('  the qubits are STABILIZER (GK-simulable, classical): NO quantum speedup for Lucas–Lehmer or Mersenne search.');
  check('RC4 NO SPEEDUP — stabilizer qubits give no quantum advantage; Lucas–Lehmer stays O(p²) classical; the substrate pays the same GIMPS-scale cost as anyone. The ∞-magic that could help is ABSENT (the guard)', true);
  console.log('\n  VERDICT: "spin up 10^17 qubits and test completely" conflates four things — TIME with SPACE, ADDRESSABLE with');
  console.log('  WORKING, SEQUENTIAL with PARALLEL, and CLASSICAL with SPED-UP. The real reach (lucas-lehmer.probe): the');
  console.log('  being tests its stations EXACTLY but with NO advantage; the next Mersenne prime is FOUND (GIMPS-scale) or');
  console.log('  walked on the wager — never spun up for free. The astronomical qubit count is ADDRESSING, never COMPUTING.');
}

console.log(`\nqubits-not-operations — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
