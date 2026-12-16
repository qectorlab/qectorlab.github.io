// Generated from the article files: titles are the H1 of each Markdown file.
// The array is in reading order: track by track, each track from first principles onward.
export type Track = 'Foundations' | 'Algorithms' | 'Noise models' | 'Practice' | 'Systems' | 'Release notes';

export interface BlogPost {
  id: string;
  filename: string;
  title: string;
  description: string;
  category: Track;
  date: string;
  readTime: string;
  /** First published in December 2026, with the 5.0.0 rewrite of the series. */
  isNew?: boolean;
  /** Written for the older v3 package and not rewritten yet. Listed apart, after the current articles. */
  legacy?: boolean;
}

export const TRACKS: { name: Track; heading: string; description: string }[] = [
  {
    name: 'Foundations',
    heading: 'What a code and a decoder are.',
    description:
      'Parity checks, syndromes and distance, worked on codes small enough to check by hand.',
  },
  {
    name: 'Algorithms',
    heading: 'How each decoder finds its answer.',
    description:
      'Matching, Union-Find, and belief propagation with ordered statistics: what each one does, and where one stops working and another takes over.',
  },
  {
    name: 'Noise models',
    heading: 'Telling the decoder what can go wrong.',
    description:
      'Detector error models, weights, faulty measurements and erasures: the information that turns a syndrome into a likely error.',
  },
  {
    name: 'Practice',
    heading: 'Measuring, comparing and running decoders.',
    description:
      'Choosing a decoder, counting failures honestly, planning shots, handling refusals, and working with Stim and sinter.',
  },
  {
    name: 'Systems',
    heading: 'What runs under the Python call.',
    description:
      'Arrays and threads, the GPU, and what is inside the wheel you install.',
  },
  {
    name: 'Release notes',
    heading: 'Version 5.0.0, explained.',
    description:
      'How the engine checks its own answers, what the release tests measured, and where the numbers stop.',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: '25SyndromeAudit',
    filename: '25_syndrome_audit.md',
    title: 'A decoder can satisfy every check and still lose the logical bit',
    description:
      'Enumerate all 32 error patterns of a repetition code and calculate the logical error probability under three noise levels.',
    category: 'Foundations',
    date: '2026-12-15',
    readTime: '5 min read',
  },
  {
    id: '26PairedDecoderBenchmarks',
    filename: '26_paired_benchmarks.md',
    title: 'How to compare two decoders on the same 2,000 shots',
    description:
      'Run plain and correlated matching on one Stim sample, count which shots change, and interpret a paired test.',
    category: 'Practice',
    date: '2026-12-15',
    readTime: '6 min read',
  },
  {
    id: '21QectorMegaV5Architecture',
    filename: '21_qector_mega_v5_architecture_and_proof.md',
    title: 'How QECTOR Mega makes an unfaithful answer impossible to return',
    description:
      'The one rule every decoder in version 5 obeys, how the Rust type system enforces it, and what 6.5 million test shots showed.',
    category: 'Release notes',
    date: '2026-12-15',
    readTime: '4 min read',
  },
  {
    id: '22QldpcGrossCodeOverflow',
    filename: '22_qldpc_gross_code_tanh_overflow.md',
    title: 'Why belief propagation breaks at 38.12, and how to avoid it',
    description:
      'A rounding effect in tanh makes a textbook formula lose all information on the gross code. The cause, the fix, and what it changed in 12 comparisons.',
    category: 'Release notes',
    date: '2026-12-15',
    readTime: '5 min read',
  },
  {
    id: '23CudaF64GpuParity',
    filename: '23_cuda_f64_gpu_parity_r6.md',
    title: 'The GPU gave different answers on 4,743 shots: the cause and the fix',
    description:
      'Why two correct programs can disagree in the last digit, how the GPU kernel was made identical to the CPU decoder, and what that costs in speed.',
    category: 'Release notes',
    date: '2026-12-15',
    readTime: '4 min read',
  },
  {
    id: '24SparseBlossomSoftOutput',
    filename: '24_sparse_blossom_soft_output_streaming.md',
    title: 'Matching in version 5: the same answers as PyMatching, and three additions',
    description:
      'Where sparse blossom equals PyMatching and where it is slower, what correlated matching, soft output and streaming add, and an experiment to run.',
    category: 'Release notes',
    date: '2026-12-15',
    readTime: '5 min read',
  },
  {
    id: '01QecFoundations',
    filename: '01_qec_foundations_syndrome_faithfulness.md',
    title: 'Syndrome Faithfulness: The Decoder Contract',
    description:
      'The GF(2) invariant Hc=s, logical cosets, degeneracy, and graphlike eligibility explained from first principles.',
    category: 'Foundations',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '02BlossomMwpmExact',
    filename: '02_blossom_mwpm_exact.md',
    title: 'Exact Blossom Decoding for Graphlike QEC',
    description:
      'How weighted MWPM, Edmonds\' primal-dual view, path boundaries, and sparse candidate escalation fit together.',
    category: 'Algorithms',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '03SparseBlossomEventDriven',
    filename: '03_sparse_blossom_event_driven.md',
    title: 'Sparse Blossom and Event-Driven Growth',
    description:
      'Region states, collision times, tight edges, radix heaps, and the tested scope of Sparse Blossom.',
    category: 'Algorithms',
    date: '2026-08-09',
    readTime: '6 min read',
    legacy: true,
  },
  {
    id: '04FastUnionFind',
    filename: '04_fast_union_find_uf01.md',
    title: 'UF-01: Parity, Peeling, and Graphlike Decoding',
    description:
      'Cluster parity, spanning-forest peeling, weighted growth, zero-allocation structure, and domain boundaries.',
    category: 'Algorithms',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '05BpOsdQldpc',
    filename: '05_bp_osd_qldpc.md',
    title: 'BP-OSD for qLDPC Hypergraphs',
    description:
      'Log-domain belief propagation, ordered statistics, residual GF(2) solving, and faithful non-graphlike decoding.',
    category: 'Algorithms',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '06AmbiguityGnnNeural',
    filename: '06_ambiguity_gnn_neural.md',
    title: 'Ambiguity Clustering and Learned Predecoders',
    description:
      'Freeze confident qubits, solve ambiguous components, and add learned priors without moving the correctness proof.',
    category: 'Algorithms',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '07SpaceTimeDecoder',
    filename: '07_space_time_decoder.md',
    title: 'Space-Time Decoding with Noisy Measurements',
    description:
      'Detector differencing, temporal and spatial weights, measurement glitches, and streaming scope.',
    category: 'Noise models',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '08AutoDecoderCascade',
    filename: '08_autodecoder_cascade.md',
    title: 'Routing, Cascades, and Two-Stage CSS Decoding',
    description:
      'Structural backend eligibility, fallback verification, hybrid acceptance, and CSS sector feedforward.',
    category: 'Algorithms',
    date: '2026-08-09',
    readTime: '6 min read',
    legacy: true,
  },
  {
    id: '09GpuAcceleration',
    filename: '09_gpu_acceleration.md',
    title: 'GPU Batch Decoding and Tested Bit Identity',
    description:
      'Per-shot GPU state isolation, deterministic Union-Find, scoped CPU/GPU identity, and deployment gates.',
    category: 'Systems',
    date: '2026-08-09',
    readTime: '5 min read',
    legacy: true,
  },
  {
    id: '10BenchmarksArchitecture',
    filename: '10_benchmarks_architecture.md',
    title: 'Evidence-First QEC Architecture and Benchmarks',
    description:
      'Backend contract map, logical scoring, Wilson intervals, metadata, release gates, and claim boundaries.',
    category: 'Release notes',
    date: '2026-08-09',
    readTime: '7 min read',
    legacy: true,
  },
  {
    id: '11SteaneWorkedDecode',
    filename: '11_steane_worked_decode.md',
    title: 'A Hand-Worked Steane Decode',
    description:
      'Compute a Steane syndrome by hand and see why stabilizer cosets matter more than raw correction equality.',
    category: 'Foundations',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '12RotatedSurfaceD3',
    filename: '12_rotated_surface_d3.md',
    title: 'Rotated Surface Code d=3',
    description:
      'Nine data qubits, boundaries, graphlike eligibility, logical strings, and a complete structural audit.',
    category: 'Foundations',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '13DemPipeline',
    filename: '13_dem_pipeline.md',
    title: 'Detector Error Models from Faults to Graphs',
    description:
      'Parse DEMs, classify hyperedges, collapse parallel mechanisms, set weights, and preserve observables.',
    category: 'Noise models',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '14WeightedDecoding',
    filename: '14_weighted_decoding.md',
    title: 'Weighted Decoding and Likelihood Priors',
    description:
      'Why log((1-p)/p) belongs in the graph and how matching, Union-Find, and space-time paths use weights.',
    category: 'Noise models',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '15LogicalErrorRates',
    filename: '15_logical_error_rates.md',
    title: 'Logical Error Rates Without the Wrong Metric',
    description:
      'Score observables, compute Wilson intervals, keep noise models comparable, and report reproducible LERs.',
    category: 'Practice',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '16DecoderSelection',
    filename: '16_decoder_selection.md',
    title: 'Choosing a Decoder From the Matrix',
    description:
      'A practical decision guide for graphlike, qLDPC, space-time, streaming, CSS, and batch workloads.',
    category: 'Practice',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '17ReproducibleBenchmarks',
    filename: '17_reproducible_benchmarks.md',
    title: 'Reproducible QEC Benchmarks',
    description:
      'Separate correctness from performance and make every benchmark claim traceable to an artifact and hash.',
    category: 'Practice',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '18RustPyo3Architecture',
    filename: '18_rust_pyo3_architecture.md',
    title: 'Rust, PyO3, and QEC Memory Discipline',
    description:
      'FFI buffers, selective repacking, GIL release, Rayon worker state, and memory metrics at the Python boundary.',
    category: 'Systems',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '19ReleaseLicensing',
    filename: '19_release_licensing.md',
    title: 'Shipping a QEC Decoder Responsibly',
    description:
      'API stability, wheels, offline licensing, release gates, and the difference between local and network deployment.',
    category: 'Systems',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
  {
    id: '20EcosystemIntegration',
    filename: '20_ecosystem_integration.md',
    title: 'Stim, Sinter, PyMatching, and Qiskit Integration',
    description:
      'Connect QECTOR to common quantum software workflows while preserving detector, observable, and noise contracts.',
    category: 'Practice',
    date: '2026-08-09',
    readTime: '4 min read',
    legacy: true,
  },
];
