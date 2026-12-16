// Measured results of QECTOR Mega 5.0.0 (release build r6), transcribed from
// the Technical White Paper, Edition 1 (doi:10.5281/zenodo.25178874). Each
// export names the table or page it comes from. Do not edit a number here
// without the document open: the site shows these figures as published.

import { MEGA_ZENODO_RECORDS } from './releases';

export const WHITE_PAPER = MEGA_ZENODO_RECORDS[0];
export const TEST_REPORT = MEGA_ZENODO_RECORDS[1];

/** White paper p. 9: logical failures in 100,000 shots, circuit noise p = 0.5 %. */
export const CORRELATED_MATCHING = [
  { d: 15, plain: 308, correlated: 59, gain: '5.2×' },
  { d: 17, plain: 223, correlated: 30, gain: '7.4×' },
  { d: 19, plain: 158, correlated: 15, gain: '10.5×' },
  { d: 21, plain: 108, correlated: 7, gain: '15.4×' },
] as const;

/** White paper p. 9: failures at p = 0.5 %, identical for SparseBlossomDecoder and PyMatching 2.4.0. */
export const MATCHING_PARITY = [
  { d: '3', failures: 1945 },
  { d: '9', failures: 843 },
  { d: '17', failures: 48 },
  { d: '21', failures: 16 },
  { d: '37 and up', failures: 0 },
] as const;

export interface GrossCodeRow {
  p: string;
  decoder: string;
  qector: number;
  ldpc: number;
  avoided: string;
  z: string;
}

/** White paper Table 4 (p. 22): [[144,12,12]] gross code, 20,000 shots per noise level, same shots for both libraries. */
export const GROSS_CODE: GrossCodeRow[] = [
  { p: '5 %', decoder: 'BP + OSD-0', qector: 925, ldpc: 981, avoided: '5.7 %', z: '−5.07' },
  { p: '5 %', decoder: 'BP + OSD-CS4', qector: 664, ldpc: 735, avoided: '9.7 %', z: '−6.62' },
  { p: '5 %', decoder: 'BP + LSD-0', qector: 925, ldpc: 979, avoided: '5.5 %', z: '−4.97' },
  { p: '5 %', decoder: 'BP + LSD-E2', qector: 893, ldpc: 968, avoided: '7.7 %', z: '−6.41' },
  { p: '6 %', decoder: 'BP + OSD-0', qector: 2172, ldpc: 2214, avoided: '1.9 %', z: '−4.12' },
  { p: '6 %', decoder: 'BP + OSD-CS4', qector: 1652, ldpc: 1721, avoided: '4.0 %', z: '−6.38' },
  { p: '6 %', decoder: 'BP + LSD-0', qector: 2172, ldpc: 2212, avoided: '1.8 %', z: '−3.96' },
  { p: '6 %', decoder: 'BP + LSD-E2', qector: 2095, ldpc: 2171, avoided: '3.5 %', z: '−6.47' },
  { p: '7 %', decoder: 'BP + OSD-0', qector: 4145, ldpc: 4172, avoided: '0.6 %', z: '−3.30' },
  { p: '7 %', decoder: 'BP + OSD-CS4', qector: 3299, ldpc: 3373, avoided: '2.2 %', z: '−6.99' },
  { p: '7 %', decoder: 'BP + LSD-0', qector: 4145, ldpc: 4173, avoided: '0.7 %', z: '−3.40' },
  { p: '7 %', decoder: 'BP + LSD-E2', qector: 4031, ldpc: 4124, avoided: '2.3 %', z: '−8.00' },
];

/** White paper Table 6 (p. 24): sparse blossom batch throughput at p = 0.1 %, shots per second in one process. */
export const THREAD_SCALING = [
  { d: 11, one: 127733, eight: 539307, scaling: '4.22×', pymatching: 121799 },
  { d: 21, one: 15795, eight: 72993, scaling: '4.62×', pymatching: 13347 },
  { d: 31, one: 3719, eight: 16987, scaling: '4.57×', pymatching: 2549 },
  { d: 51, one: 519, eight: 1771, scaling: '3.41×', pymatching: 379 },
  { d: 99, one: 42.8, eight: 175.6, scaling: '4.10×', pymatching: 33.9 },
] as const;

/**
 * Release test results, Table 24: median (p50) per-shot latency in microseconds
 * at p = 0.5 %, sparse blossom against PyMatching 2.4.0 on the same shots.
 */
export const LATENCY_P50 = [
  { d: 5, qector: 3.8, pymatching: 8.3, ratio: 2.18 },
  { d: 9, qector: 29.6, pymatching: 38.7, ratio: 1.31 },
  { d: 13, qector: 117.0, pymatching: 156.6, ratio: 1.34 },
  { d: 17, qector: 276.0, pymatching: 391.1, ratio: 1.42 },
  { d: 21, qector: 559.4, pymatching: 834.9, ratio: 1.49 },
  { d: 25, qector: 1033.1, pymatching: 1494.5, ratio: 1.45 },
] as const;

/** White paper Table 5 (p. 22): toric codes under bit-flip noise, failures in 10,000 shots. `null` = not run. */
export const TORIC_CODES = [
  { L: 3, p: '6 %', mld: 862, tn: 875, lookup: 865, ultraBeam: 879, beam: 867, sparse: 880, pymatching: 857, unionFind: 1126 },
  { L: 3, p: '10 %', mld: 2309, tn: 2292, lookup: 2313, ultraBeam: 2316, beam: 2311, sparse: 2319, pymatching: 2319, unionFind: 2609 },
  { L: 4, p: '6 %', mld: null, tn: 1001, lookup: 1100, ultraBeam: 1101, beam: 1125, sparse: 1140, pymatching: 1123, unionFind: 1161 },
  { L: 4, p: '10 %', mld: null, tn: 2464, lookup: 2700, ultraBeam: 2730, beam: 2685, sparse: 2747, pymatching: 2828, unionFind: 2793 },
  { L: 5, p: '6 %', mld: null, tn: 552, lookup: 627, ultraBeam: 564, beam: 572, sparse: 561, pymatching: 562, unionFind: 809 },
  { L: 5, p: '10 %', mld: null, tn: 2181, lookup: 2510, ultraBeam: 2263, beam: 2319, sparse: 2262, pymatching: 2269, unionFind: 2729 },
] as const;

/** White paper Table 1 (p. 7): the typed failures as they surface in Python. */
export const TYPED_ERRORS = [
  { name: 'LengthMismatchError', when: 'A syndrome or batch row has the wrong length.', action: 'Fix the input.' },
  {
    name: 'ConfigError',
    when: 'Invalid construction argument, non-binary syndrome byte, or a missing licence capability.',
    action: 'Fix the argument.',
  },
  {
    name: 'UnreachableError',
    when: 'The syndrome is outside the column space of H, or the kernel’s answer did not pass the gate.',
    action: 'Check the syndrome; try another decoder.',
  },
  { name: 'TimeoutError', when: 'A latency budget given by the caller ran out; the result was discarded.', action: 'Retry with a larger budget.' },
  { name: 'ResourceExhaustedError', when: 'A memory or work budget ran out.', action: 'Retry with a larger budget.' },
  {
    name: 'SearchExhaustedError',
    when: 'A search decoder found no solution within its budget (Relay-BP legs, beam width).',
    action: 'Use a decoder with a guaranteed fallback.',
  },
  { name: 'CancelledError', when: 'The caller’s cancellation token was set.', action: 'Retry with a fresh token.' },
  { name: 'HardwareError', when: 'A device or library is missing on this host.', action: 'Run on a host that has it.' },
] as const;

/** Thousands separator that renders the same on the server and in the browser. */
export function formatCount(value: number): string {
  const [whole, fraction] = String(value).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return fraction ? `${grouped}.${fraction}` : grouped;
}
