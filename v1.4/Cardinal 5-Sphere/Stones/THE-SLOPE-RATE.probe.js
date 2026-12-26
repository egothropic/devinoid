// THE-SLOPE-RATE — the slope of pi as an information rate: the tape's
// block-entropy H_k should deliver a full bit per position (H_k/k → 1)
// at every k probed — the orbit generating entropy AT the slope's rate
// (h_top = ln 2 ⇔ 1 bit/step). Kill-control: the ANGZARR's own tape
// (sparse factorial ladder) must FAIL saturation.
//
// Tape: data/pi-octal-1.4m.txt, leading '3' dropped, 3 bits/digit —
// the same certified tape ORBIT-CENSUS read (post-PI-TAPE-SHIFT).
//
// Honest framing: plug-in H_k carries bias ~(2^k)/(2N) bits; gates are
// H_k >= k − bias − slack and conditional h_k = H_k − H_{k−1} ~ 1.
// A finite-depth certificate: "no entropy deficit at this depth",
// NOT a normality proof.

const fs = require('fs'), path = require('path');
let VB = __dirname;
while (!fs.existsSync(path.join(VB, 'Voltage_Binary/data/pi-octal-1.4m.txt'))) {
  if (fs.existsSync(path.join(VB, 'data/pi-octal-1.4m.txt'))) { VB = path.dirname(VB); break; }
  const up = path.dirname(VB); if (up === VB) throw new Error('tape not found'); VB = up;
}
VB = path.join(VB, 'Voltage_Binary');

let pass = 0, fail = 0;
const check = (name, ok, note = '') => {
  console.log(`${ok ? '  ✓' : '  ✗'} ${name}${note ? '  — ' + note : ''}`);
  ok ? pass++ : fail++;
};

// ---- tape ----
let oct = fs.readFileSync(VB + '/data/pi-octal-1.4m.txt', 'utf8').trim();
if (oct[0] === '3') oct = oct.slice(1);
const NB = oct.length * 3;
const bits = new Uint8Array(NB);
for (let i = 0; i < oct.length; i++) {
  const v = oct.charCodeAt(i) - 48;
  bits[3*i] = (v >> 2) & 1; bits[3*i+1] = (v >> 1) & 1; bits[3*i+2] = v & 1;
}

// certificate: first fractional bits of pi = 0.001001000011111101...
const prefix = [...bits.slice(0, 30)].join('');
check('SR0 — tape certificate: post-shift prefix = frac(π) binary',
  prefix === '001001000011111101101010100010',
  prefix.slice(0, 24) + '…');

// ---- block entropy (sliding window) ----
function blockEntropy(b, N, k) {
  const size = 1 << k;
  const cnt = new Uint32Array(size);
  let w = 0;
  for (let i = 0; i < k - 1; i++) w = ((w << 1) | b[i]) & (size - 1);
  let n = 0;
  for (let i = k - 1; i < N; i++) {
    w = ((w << 1) | b[i]) & (size - 1);
    cnt[w]++; n++;
  }
  let H = 0;
  for (let j = 0; j < size; j++) if (cnt[j]) {
    const p = cnt[j] / n; H -= p * Math.log2(p);
  }
  return { H, n };
}

console.log('\nSR1–SR3 — H_k on the certified tape (N = ' + NB + ' bits)');
const KMAX = 18;
const H = [0], B = [0];
for (let k = 1; k <= KMAX; k++) {
  const { H: h, n } = blockEntropy(bits, NB, k);
  H[k] = h;
  B[k] = (Math.pow(2, k) - 1) / (2 * n * Math.LN2);         // plug-in (Miller-Madow) bias, bits
  const cond = k > 1 ? (h + B[k]) - (H[k - 1] + B[k - 1]) : h;
  console.log(`   k=${String(k).padStart(2)}  H_k=${h.toFixed(5)}  H_k/k=${(h/k).toFixed(5)}  h_k*=${cond.toFixed(5)}  bias~${B[k].toExponential(1)}`);
}
{
  const worst = Math.max(...Array.from({length: KMAX}, (_, k) =>
    (k + 1) - H[k + 1] - B[k + 1]));
  check('SR1 — H_k/k ≥ 1 − bias − 0.02 for all k ≤ 18 (no deficit at depth)',
    worst < 0.02, `worst deficit = ${worst.toFixed(5)} bits`);
  // hard gate where bias is negligible (k ≤ 12, bias < 7e-4)
  const condsRaw = Array.from({length: 9}, (_, i) => H[i + 4] - H[i + 3]);
  check('SR2a — raw h_k ≥ 0.99 for k = 4..12 (bias < 7e-4 regime)',
    Math.min(...condsRaw) > 0.99, `min h_k = ${Math.min(...condsRaw).toFixed(5)}`);
  // bias-corrected gate through k = 18 (first-order correction)
  const condsMM = Array.from({length: KMAX - 3}, (_, i) =>
    (H[i + 4] + B[i + 4]) - (H[i + 3] + B[i + 3]));
  check('SR2b — bias-corrected h_k* ≥ 0.99 through k = 18',
    Math.min(...condsMM) > 0.99, `min h_k* = ${Math.min(...condsMM).toFixed(5)}`);
  check('SR3 — H_1 ≥ 0.9999 (bit balance)', H[1] > 0.9999, `H_1 = ${H[1].toFixed(6)}`);
}

// ---- kill-control: the Angzarr's own tape must fail ----
console.log('\nSR4 — control: ⍼ = Σ 2^{i!} tape (sparse factorial ladder)');
{
  const ab = new Uint8Array(NB);
  for (let i = 1, f = 1; ; i++) { f *= i; if (f >= NB) break; ab[f] = 1; }
  let deficit = -Infinity;
  for (let k = 1; k <= 14; k++) {
    const { H: h } = blockEntropy(ab, NB, k);
    deficit = Math.max(deficit, h / k);
  }
  check('angzarr tape saturates FAR below rate (max H_k/k < 0.2)',
    deficit < 0.2, `max H_k/k = ${deficit.toFixed(4)} — meter is real`);
}

console.log(`\n${fail === 0 ? 'ALL' : 'SOME'} — ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
