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
  /** French summary, shown on /fr/pricing. */
  summaryFr: string;
  symbols: string;
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'core',
    name: 'core · Foundation Decoders',
    tier: 'Community (Included)',
    summary: 'No licence key required. 35 classes covering graphlike matching, Union-Find, BP-OSD/BP-LSD orders 0–4, soft output, DEM parsing, code generators, and Sinter/Qiskit integration.',
    summaryFr: 'Aucune clé de licence requise. 35 classes couvrant l’appariement sur graphes, Union-Find, BP-OSD et BP-LSD d’ordres 0 à 4, la sortie souple, l’analyse des DEM, les générateurs de codes et l’intégration Sinter et Qiskit.',
    symbols:
      'SparseBlossomDecoder, BlossomDecoder, UnionFindDecoder, FastUnionFindDecoder, BatchDecoder, CPUBatchDecoder, DemDecoder, CssMatchingDecoder, SoftOutputDecoder, BPOSDDecoder (order 0–4), BpLsdDecoder (order 0–4), LookupTableDecoder, HybridCascadeDecoder, TwoStageDecoder, AmbiguityClusterDecoder, ErasureBpOsdDecoder',
  },
  {
    id: 'qldpc_advanced',
    name: 'qldpc_advanced · High-Order qLDPC & Exact Small-Code',
    tier: 'Commercial / Evaluation',
    summary: 'Higher-order OSD/LSD (orders 5–8), Relay-BP layered schedules, tensor-network coset MLD, and beam search solvers.',
    summaryFr: 'OSD et LSD d’ordre supérieur (ordres 5 à 8), ordonnancements en couches Relay-BP, MLD par cosets en réseau de tenseurs et solveurs par recherche en faisceau.',
    symbols: 'BPOSDDecoder / BpLsdDecoder (orders 5–8), RelayBpDecoder, TensorNetworkDecoder, BeamSearchDecoder, UltraBeamDecoder',
  },
  {
    id: 'accuracy_plus',
    name: 'accuracy_plus · Belief-Matching',
    tier: 'Commercial / Evaluation',
    summary: 'DEM-level belief propagation coupled with reweighted exact matching for correlated circuit noise.',
    summaryFr: 'Propagation de croyances au niveau du DEM, couplée à un appariement exact repondéré pour le bruit de circuit corrélé.',
    symbols: 'DemBeliefMatchingDecoder',
  },
  {
    id: 'streaming_realtime',
    name: 'streaming_realtime · Temporal & Multi-Block Streaming',
    tier: 'Commercial / Evaluation',
    summary: 'Bounded-latency sliding-window, streaming, 3D space-time, and multi-block tick orchestration.',
    summaryFr: 'Fenêtre glissante à latence bornée, flux continu, espace-temps 3D et orchestration de ticks multiblocs.',
    symbols: 'StreamingDecoder, SlidingWindowDecoder, SpaceTimeDecoder, MultiBlockTick',
  },
  {
    id: 'gpu',
    name: 'gpu · CUDA & OpenCL Acceleration',
    tier: 'Commercial / Evaluation',
    summary: 'Bit-identical CUDA Union-Find, f64 CPU-parity CUDA BP-OSD, dense CUDA predecoder, and OpenCL batch execution (Linux full wheel).',
    summaryFr: 'Union-Find CUDA identique au bit près, BP-OSD CUDA f64 à parité avec le CPU, prédécodeur CUDA dense et exécution par lots OpenCL (roue Linux complète).',
    symbols: 'CUDABatchDecoder, CUDABpOsdDecoder, DenseCudaPredecoder, OpenCLBatchDecoder',
  },
  {
    id: 'vendor_ionq',
    name: 'vendor_ionq · Trapped-Ion Presets & Auto Routing',
    tier: 'Commercial / Evaluation',
    summary: 'Trapped-ion uncalibrated presets and adaptive routing helpers.',
    summaryFr: 'Préréglages non calibrés pour ions piégés et aides au routage adaptatif.',
    symbols: 'IonQSuperionDecoder, IonQBeamDecoder, AutoDecoder',
  },
  {
    id: 'vendor_pasqal',
    name: 'vendor_pasqal · Neutral-Atom & Erasure Suite',
    tier: 'Commercial / Evaluation',
    summary: 'Neutral-atom Rydberg DEM builder, erasure beam search, zoned schedules, and error budgets.',
    summaryFr: 'Constructeur de DEM Rydberg pour atomes neutres, recherche en faisceau avec effacements, ordonnancements par zones et budgets d’erreur.',
    symbols: 'PasqalDecoder, ErasureBeamSearchDecoder, RydbergDemBuilder, RydbergDem, NeutralAtomNoiseModel, ZonedSchedule, ErrorBudget',
  },
  {
    id: 'ml',
    name: 'ml · Experimental Neural / GNN / RL Surfaces',
    tier: 'Commercial / Evaluation',
    summary: 'Experimental learned predecoders and reinforcement-learning hooks (no pretrained weights bundled).',
    summaryFr: 'Prédécodeurs appris et points d’entrée d’apprentissage par renforcement, expérimentaux (aucun poids préentraîné fourni).',
    symbols: 'NeuralPredecoder, GNNPredecoder, HybridDecoder, RLDecoder',
  },
  {
    id: 'servers',
    name: 'servers · Built-in MCP & gRPC Servers',
    tier: 'Commercial / Evaluation',
    summary: '13-tool native MCP stdio server and gRPC decode service.',
    summaryFr: 'Serveur MCP stdio natif de 13 outils et service de décodage gRPC.',
    symbols: 'run_mcp_server, start_grpc_server, run_grpc_server',
  },
  {
    id: 'fpga',
    name: 'fpga · FPGA Host Interface',
    tier: 'Commercial / Evaluation',
    summary: 'Host-side driver abstraction for hardware-accelerated decoding pipelines.',
    summaryFr: 'Abstraction de pilote côté hôte pour les chaînes de décodage accélérées par matériel.',
    symbols: 'FpgaHost',
  },
  {
    id: 'commercial_use',
    name: 'commercial_use & c_abi_oem',
    tier: 'Commercial / Evaluation',
    summary: 'Contractual grants for commercial deployment, SaaS/API hosting, redistribution, and linking the 32-symbol frozen C ABI.',
    summaryFr: 'Droits contractuels pour le déploiement commercial, l’hébergement SaaS ou API, la redistribution et la liaison à l’ABI C figée de 32 symboles.',
    symbols: 'Contractual grant (Pro, Team, Enterprise, OEM)',
  },
];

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
