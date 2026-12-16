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
    id: '01QecFoundations',
    filename: '01_qec_foundations_syndrome_faithfulness.md',
    title: 'What a decoder does, shown on a five-bit code',
    description:
      'Use a five-bit repetition code to work out what a syndrome reveals, how to choose a correction and when a logical flip survives.',
    category: 'Foundations',
    date: '2026-12-16',
    readTime: '9 min read',
  },
  {
    id: '11SteaneWorkedDecode',
    filename: '11_steane_worked_decode.md',
    title: 'The Steane code by hand: seven qubits, three checks, eight syndromes',
    description:
      'Build the Steane parity checks and use the eight possible syndromes to locate a single error on one of seven qubits.',
    category: 'Foundations',
    date: '2026-12-16',
    readTime: '9 min read',
  },
  {
    id: '12RotatedSurfaceD3',
    filename: '12_rotated_surface_d3.md',
    title: 'Nine qubits, eight checks: the distance-3 rotated surface code',
    description:
      'Map eight checks onto nine data qubits, calculate syndromes and see how different corrections can preserve the same logical state.',
    category: 'Foundations',
    date: '2026-12-16',
    readTime: '9 min read',
  },
  {
    id: '36ValidateACode',
    filename: '36_validate_a_code.md',
    title: 'How to check a code before blaming the decoder',
    description:
      'Check commutation, count independent rows over binary arithmetic and verify that a proposed logical operator really changes the stored bit.',
    category: 'Foundations',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '25SyndromeAudit',
    filename: '25_syndrome_audit.md',
    title: 'A decoder can satisfy every check and still lose the logical bit',
    description:
      'Enumerate all 32 error patterns on five bits and see why a correction can satisfy every parity check while flipping the logical bit.',
    category: 'Foundations',
    date: '2026-12-16',
    readTime: '7 min read',
  },
  {
    id: '02BlossomMwpmExact',
    filename: '02_blossom_mwpm_exact.md',
    title: 'What exact matching promises on a graph of errors',
    description:
      'Enumerate the corrections for a short repetition code, check their costs and see why two exact matchers can disagree on a tie.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '03SparseBlossomEventDriven',
    filename: '03_sparse_blossom_event_driven.md',
    title: 'How sparse blossom finds pairs without listing every pair',
    description:
      'Trace a collision between growing regions, test every syndrome on a small graph and separate decoder construction from repeated use.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '04FastUnionFind',
    filename: '04_fast_union_find_uf01.md',
    title: 'Union-Find decoding, from growing clusters to peeling a tree',
    description:
      'Work through the parity of a growing cluster, peel a tree by hand and check the logical effect of two decoders on identical errors.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '31CssCorrelatedMatching',
    filename: '31_css_correlated_matching.md',
    title: 'How one Y error links the two halves of a CSS decoder',
    description:
      'Generate both syndromes of a surface code, check the order of the returned corrections and score plain and correlated matching together.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '05BpOsdQldpc',
    filename: '05_bp_osd_qldpc.md',
    title: 'When one flip touches three checks, try BP-OSD',
    description:
      'Build a check matrix with a three-check fault, follow a parity message and see how ordered statistics completes a correction.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '35ColorCodeBpOsd',
    filename: '35_color_code_bp_osd.md',
    title: 'Why a color code needs more than ordinary matching',
    description:
      'Inspect the columns of a triangular color code, decode all single X errors with BP-OSD and test the residual against logical Z.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '06AmbiguityGnnNeural',
    filename: '06_ambiguity_gnn_neural.md',
    title: 'How to tell what an experimental decoder actually learned',
    description:
      'Test an ambiguity decoder on every five-bit error, inspect whether a hybrid has weights and design a fair test of a learned model.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '08AutoDecoderCascade',
    filename: '08_autodecoder_cascade.md',
    title: 'When does a second decoder earn its cost?',
    description:
      'Count which shots a cascade accepts, check the answers after escalation and work out how often a first pass needs to succeed.',
    category: 'Algorithms',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '13DemPipeline',
    filename: '13_dem_pipeline.md',
    title: 'From a Stim circuit to a logical prediction',
    description:
      'Read detector error model instructions, keep sampled observables separate and verify a complete Stim decoding pipeline on a fixed batch.',
    category: 'Noise models',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '14WeightedDecoding',
    filename: '14_weighted_decoding.md',
    title: 'Why a decoder might choose two flips over one',
    description:
      'Turn independent error probabilities into matching weights and check the winning correction against the full probability of each pattern.',
    category: 'Noise models',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '07SpaceTimeDecoder',
    filename: '07_space_time_decoder.md',
    title: 'A measurement can lie: why decoders work in space and time',
    description:
      'Follow a sequence of noisy checks across rounds to see how a decoder distinguishes a bad measurement from a data error.',
    category: 'Noise models',
    date: '2026-12-16',
    readTime: '8 min read',
  },
  {
    id: '29ErasureDecoding',
    filename: '29_erasure_decoding.md',
    title: 'Decoding when you know which qubits were lost',
    description:
      'Pass known loss locations to an erasure decoder and see how the extra information changes the correction for a measured syndrome.',
    category: 'Noise models',
    date: '2026-12-16',
    readTime: '8 min read',
    isNew: true,
  },
  {
    id: '16DecoderSelection',
    filename: '16_decoder_selection.md',
    title: 'Which decoder should you use? A decision guide',
    description:
      'Choose a first decoder from the checks, noise model and output you need, then compare three candidates on the same circuit shots.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '10 min read',
  },
  {
    id: '15LogicalErrorRates',
    filename: '15_logical_error_rates.md',
    title: 'Logical error rate: say exactly what you counted',
    description:
      'Define logical failure for one or more observables, distinguish rates per shot and per round, and put an interval around a count.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '8 min read',
  },
  {
    id: '27ShotsAndConfidence',
    filename: '27_shots_and_confidence_intervals.md',
    title: 'How many shots do you need to measure a logical error rate?',
    description:
      'Plan a sample size for a target logical error rate, calculate a Wilson interval and interpret a batch with zero failures.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '10 min read',
    isNew: true,
  },
  {
    id: '26PairedDecoderBenchmarks',
    filename: '26_paired_benchmarks.md',
    title: 'How to compare two decoders on the same 2,000 shots',
    description:
      'Compare plain and correlated matching on the same Stim sample and use the shots where they disagree to interpret the difference.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '8 min read',
  },
  {
    id: '28PostSelectionThreshold',
    filename: '28_post_selection_gap_threshold.md',
    title: 'Throwing away the doubtful shots: how to choose a gap threshold',
    description:
      'Choose a complementary gap threshold on one sample and measure both the rejection rate and the remaining errors on another.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '8 min read',
    isNew: true,
  },
  {
    id: '33CodeSizeEstimate',
    filename: '33_how_large_a_code.md',
    title: 'How large a code would meet your error budget?',
    description:
      'Translate a memory lifetime into a per-round target, fit a simple distance model and see how sensitive the proposed size is to assumptions.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '17ReproducibleBenchmarks',
    filename: '17_reproducible_benchmarks.md',
    title: 'What to save before you publish a decoder benchmark',
    description:
      'Fingerprint a circuit and its sampled arrays, replay a batch from saved bytes and detect a row permutation that changes the experiment.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '30HandlingDecoderErrors',
    filename: '30_handling_decoder_errors.md',
    title: 'Handling decoder errors without losing a shot',
    description:
      'Trace four inputs through a decoder, distinguish invalid data from retryable failures and keep every shot aligned with its prediction.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '20EcosystemIntegration',
    filename: '20_ecosystem_integration.md',
    title: 'How Stim, sinter and a decoder agree on the same bits',
    description:
      'Pack detector rows for a sinter plugin, compare its logical predictions with a direct call and catch a common bit-order mistake.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '32StreamingWindows',
    filename: '32_streaming_window_decoding.md',
    title: 'What a streaming decoder can commit before the last round',
    description:
      'Follow a syndrome through a moving window, distinguish incremental corrections from the total and test the effect of a rejected round.',
    category: 'Practice',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '18RustPyo3Architecture',
    filename: '18_rust_pyo3_architecture.md',
    title: 'What crosses the Python and Rust boundary during a decode',
    description:
      'Inspect the arrays passed to a compiled decoder, test a reusable output buffer and trace a malformed syndrome back to the caller.',
    category: 'Systems',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '34BatchThreads',
    filename: '34_batches_and_threads.md',
    title: 'How to check a batch decoder before adding threads',
    description:
      'Set a CPU thread count, compare batch results with single shots and trace a bad syndrome byte back to its row and column.',
    category: 'Systems',
    date: '2026-12-16',
    readTime: '5 min read',
    isNew: true,
  },
  {
    id: '09GpuAcceleration',
    filename: '09_gpu_acceleration.md',
    title: 'When a GPU helps a decoder',
    description:
      'Recalculate six published CPU and GPU comparisons, combine two workloads by elapsed time and decide what to measure on your own host.',
    category: 'Systems',
    date: '2026-12-16',
    readTime: '5 min read',
  },
  {
    id: '19ReleaseLicensing',
    filename: '19_release_licensing.md',
    title: 'What a wheel installs and what a licence key enables',
    description:
      'Check a wheel version, inspect the capabilities available with no key and distinguish a missing feature from an installation problem.',
    category: 'Systems',
    date: '2026-12-16',
    readTime: '5 min read',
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
    readTime: '5 min read',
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
    id: '10BenchmarksArchitecture',
    filename: '10_benchmarks_architecture.md',
    title: 'How the 5.0.0 release was tested, and how to read the results',
    description:
      'Read a paired benchmark row, interpret the release checks and reproduce a small comparison using the same shots for both decoders.',
    category: 'Release notes',
    date: '2026-12-16',
    readTime: '10 min read',
  },
];
