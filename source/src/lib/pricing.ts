// QECTOR Mega v5.0.0 licensing & capability configuration.
// Self-serve Stripe checkout and legacy v3 price cards are retired;
// all commercial, academic, OEM, and evaluation inquiries route directly to admin@qector.store.

import { MEGA_LINKS } from './releases';

export const LICENSING = {
  email: MEGA_LINKS.email,
  mailto: MEGA_LINKS.mailto,
  inquiryMailto: MEGA_LINKS.licensingMailto,
  tokenFormat: 'QM4.. (offline Ed25519)',
  licenseSpdx: 'LicenseRef-Qector-Proprietary',
  keyResolutionOrder: [
    'activate_license(key)',
    'QECTOR_LICENSE_KEY',
    'QECTOR_LICENSE_FILE',
    '~/.config/qector/license.key',
  ],
} as const;

export interface CapabilityGroup {
  id: string;
  name: string;
  tier: 'Community (Included)' | 'Commercial / Evaluation';
  summary: string;
  symbols: string;
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'core',
    name: 'core — Foundation Decoders',
    tier: 'Community (Included)',
    summary: 'No licence key required. 35 classes covering graphlike matching, Union-Find, BP-OSD/BP-LSD orders 0–4, soft output, DEM parsing, code generators, and Sinter/Qiskit integration.',
    symbols:
      'SparseBlossomDecoder, BlossomDecoder, UnionFindDecoder, FastUnionFindDecoder, BatchDecoder, CPUBatchDecoder, DemDecoder, CssMatchingDecoder, SoftOutputDecoder, BPOSDDecoder (order 0–4), BpLsdDecoder (order 0–4), LookupTableDecoder, HybridCascadeDecoder, TwoStageDecoder, AmbiguityClusterDecoder, ErasureBpOsdDecoder',
  },
  {
    id: 'qldpc_advanced',
    name: 'qldpc_advanced — High-Order qLDPC & Exact Small-Code',
    tier: 'Commercial / Evaluation',
    summary: 'Higher-order OSD/LSD (orders 5–8), Relay-BP layered schedules, tensor-network coset MLD, and beam search solvers.',
    symbols: 'BPOSDDecoder / BpLsdDecoder (orders 5–8), RelayBpDecoder, TensorNetworkDecoder, BeamSearchDecoder, UltraBeamDecoder',
  },
  {
    id: 'accuracy_plus',
    name: 'accuracy_plus — Belief-Matching',
    tier: 'Commercial / Evaluation',
    summary: 'DEM-level belief propagation coupled with reweighted exact matching for correlated circuit noise.',
    symbols: 'DemBeliefMatchingDecoder',
  },
  {
    id: 'streaming_realtime',
    name: 'streaming_realtime — Temporal & Multi-Block Streaming',
    tier: 'Commercial / Evaluation',
    summary: 'Bounded-latency sliding-window, streaming, 3D space-time, and multi-block tick orchestration.',
    symbols: 'StreamingDecoder, SlidingWindowDecoder, SpaceTimeDecoder, MultiBlockTick',
  },
  {
    id: 'gpu',
    name: 'gpu — CUDA & OpenCL Acceleration',
    tier: 'Commercial / Evaluation',
    summary: 'Bit-identical CUDA Union-Find, f64 CPU-parity CUDA BP-OSD, dense CUDA predecoder, and OpenCL batch execution (Linux full wheel).',
    symbols: 'CUDABatchDecoder, CUDABpOsdDecoder, DenseCudaPredecoder, OpenCLBatchDecoder',
  },
  {
    id: 'vendor_ionq',
    name: 'vendor_ionq — Trapped-Ion Presets & Auto Routing',
    tier: 'Commercial / Evaluation',
    summary: 'Trapped-ion uncalibrated presets and adaptive routing helpers.',
    symbols: 'IonQSuperionDecoder, IonQBeamDecoder, AutoDecoder',
  },
  {
    id: 'vendor_pasqal',
    name: 'vendor_pasqal — Neutral-Atom & Erasure Suite',
    tier: 'Commercial / Evaluation',
    summary: 'Neutral-atom Rydberg DEM builder, erasure beam search, zoned schedules, and error budgets.',
    symbols: 'PasqalDecoder, ErasureBeamSearchDecoder, RydbergDemBuilder, RydbergDem, NeutralAtomNoiseModel, ZonedSchedule, ErrorBudget',
  },
  {
    id: 'ml',
    name: 'ml — Experimental Neural / GNN / RL Surfaces',
    tier: 'Commercial / Evaluation',
    summary: 'Experimental learned predecoders and reinforcement-learning hooks (no pretrained weights bundled).',
    symbols: 'NeuralPredecoder, GNNPredecoder, HybridDecoder, RLDecoder',
  },
  {
    id: 'servers',
    name: 'servers — Built-in MCP & gRPC Servers',
    tier: 'Commercial / Evaluation',
    summary: '13-tool native MCP stdio server and gRPC decode service.',
    symbols: 'run_mcp_server, start_grpc_server, run_grpc_server',
  },
  {
    id: 'fpga',
    name: 'fpga — FPGA Host Interface',
    tier: 'Commercial / Evaluation',
    summary: 'Host-side driver abstraction for hardware-accelerated decoding pipelines.',
    symbols: 'FpgaHost',
  },
  {
    id: 'commercial_use',
    name: 'commercial_use & c_abi_oem',
    tier: 'Commercial / Evaluation',
    summary: 'Contractual grants for commercial deployment, SaaS/API hosting, redistribution, and linking the 32-symbol frozen C ABI.',
    symbols: 'Contractual grant (Pro, Team, Enterprise, OEM)',
  },
];

export const LICENSING_TIERS = [
  {
    name: 'Community',
    audience: 'Open evaluation & core decoding',
    capabilities: 'core (35 classes, 83 functions)',
    notes: 'No licence key required. Run SparseBlossom, Blossom, Union-Find, BP-OSD/LSD orders 0–4, DEM, Sinter, and Qiskit locally.',
  },
  {
    name: 'Evaluation / Academic',
    audience: 'Universities, public labs & hardware evaluations',
    capabilities: 'Scoped capability unlocks via time-bounded QM4 token',
    notes: 'Direct academic and hardware-team evaluation licences arranged via admin@qector.store.',
  },
  {
    name: 'Pro / Team',
    audience: 'Commercial R&D & internal production teams',
    capabilities: 'Commercial use + selected capability sets (qLDPC, streaming, GPU, servers)',
    notes: 'Offline Ed25519 QM4 tokens; air-gapped compatible with zero licence servers or telemetry.',
  },
  {
    name: 'Enterprise / OEM',
    audience: 'Hardware vendors, SaaS platforms & C ABI integrators',
    capabilities: 'All 12 capabilities + 32-symbol frozen C ABI + written SLA & custom scope',
    notes: 'Custom contractual terms for redistribution, hardware bundling, hosted APIs, and dedicated engineering support.',
  },
] as const;

export const INQUIRY_CHECKLIST = [
  'Organization, university, or quantum hardware team name',
  'Intended deployment (internal R&D, benchmark evaluation, commercial integration, OEM/C ABI, or hosted API)',
  'Target platforms and environments (Linux x86_64, Windows x64, macOS arm64; CPU, CUDA GPU, OpenCL, or FPGA)',
  'Capabilities of interest (core, qldpc_advanced, gpu, streaming_realtime, vendor presets, servers, or c_abi_oem)',
] as const;

export const INQUIRY_CHECKLIST_FR = [
  'Nom de votre organisation, université ou équipe matérielle quantique',
  'Déploiement visé (R&D interne, évaluation comparative, intégration commerciale, OEM / ABI C ou service hébergé)',
  'Plateformes et environnements cibles (Linux x86_64, Windows x64, macOS arm64; CPU, GPU CUDA, OpenCL ou FPGA)',
  'Capacités souhaitées (core, qldpc_advanced, gpu, streaming_realtime, préréglages fournisseurs, serveurs ou c_abi_oem)',
] as const;
