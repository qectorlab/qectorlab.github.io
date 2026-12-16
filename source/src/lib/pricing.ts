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
    summary: 'No key needed. Union-Find, sparse blossom and blossom matching, BP-OSD and BP+LSD up to order 4, input from Stim detector error models, soft output, CSS matching, the sinter plugin and code generators: 35 of the 65 classes.',
    summaryFr: 'Aucune clé requise. Union-Find, appariement sparse blossom et blossom, BP-OSD et BP+LSD jusqu’à l’ordre 4, lecture des modèles d’erreurs de détecteurs de Stim, sortie souple, appariement CSS, module sinter et générateurs de codes : 35 des 65 classes.',
    symbols:
      'SparseBlossomDecoder, BlossomDecoder, UnionFindDecoder, FastUnionFindDecoder, BatchDecoder, CPUBatchDecoder, DemDecoder, CssMatchingDecoder, SoftOutputDecoder, BPOSDDecoder (order 0–4), BpLsdDecoder (order 0–4), LookupTableDecoder, HybridCascadeDecoder, TwoStageDecoder, AmbiguityClusterDecoder, ErasureBpOsd',
  },
  {
    id: 'qldpc_advanced',
    name: 'qldpc_advanced · High-Order qLDPC & Exact Small-Code',
    tier: 'Commercial / Evaluation',
    summary: 'BP-OSD and BP+LSD at orders 5 to 8, Relay-BP, beam search, and the tensor-network decoder for small codes.',
    summaryFr: 'BP-OSD et BP+LSD aux ordres 5 à 8, Relay-BP, recherche en faisceau et décodeur par réseau de tenseurs pour les petits codes.',
    symbols: 'BPOSDDecoder / BpLsdDecoder (orders 5–8), RelayBpDecoder, TensorNetworkDecoder, BeamSearchDecoder, UltraBeamDecoder',
  },
  {
    id: 'accuracy_plus',
    name: 'accuracy_plus · Belief-Matching',
    tier: 'Commercial / Evaluation',
    summary: 'Belief matching: belief propagation on the detector error model, followed by exact matching with the updated weights.',
    summaryFr: 'Belief matching : propagation de croyances sur le modèle d’erreurs de détecteurs, suivie d’un appariement exact aux poids mis à jour.',
    symbols: 'DemBeliefMatchingDecoder',
  },
  {
    id: 'streaming_realtime',
    name: 'streaming_realtime · Temporal & Multi-Block Streaming',
    tier: 'Commercial / Evaluation',
    summary: 'Decoding rounds as they arrive: streaming, sliding-window and space-time decoders, and the multi-block scheduler.',
    summaryFr: 'Décodage des rondes à mesure qu’elles arrivent : décodeurs en flux continu, à fenêtre glissante et espace-temps, et ordonnanceur multibloc.',
    symbols: 'StreamingDecoder, SlidingWindowDecoder, SpaceTimeDecoder, MultiBlockTick',
  },
  {
    id: 'gpu',
    name: 'gpu · CUDA & OpenCL Acceleration',
    tier: 'Commercial / Evaluation',
    summary: 'The CUDA and OpenCL decoders, in the Linux wheels. In the release tests on one Tesla T4, the CUDA decoders returned the same corrections as the CPU ones.',
    summaryFr: 'Décodeurs CUDA et OpenCL, dans les roues Linux. Aux essais de publication sur une Tesla T4, les décodeurs CUDA ont rendu les mêmes corrections que ceux du CPU.',
    symbols: 'CUDABatchDecoder, CUDABpOsdDecoder, DenseCudaPredecoder, OpenCLBatchDecoder',
  },
  {
    id: 'vendor_ionq',
    name: 'vendor_ionq · Trapped-Ion Presets & Auto Routing',
    tier: 'Commercial / Evaluation',
    summary: 'Presets for trapped-ion hardware, not calibrated on a device, and AutoDecoder, which routes each problem to a decoder.',
    summaryFr: 'Préréglages pour ions piégés, non calibrés sur un appareil, et AutoDecoder, qui dirige chaque problème vers un décodeur.',
    symbols: 'IonQSuperionDecoder, IonQBeamDecoder, AutoDecoder',
  },
  {
    id: 'vendor_pasqal',
    name: 'vendor_pasqal · Neutral-Atom & Erasure Suite',
    tier: 'Commercial / Evaluation',
    summary: 'Tools for neutral-atom hardware: a noise model, a builder of detector error models for Rydberg gates, zoned schedules, error budgets, and beam search with erasures.',
    summaryFr: 'Outils pour atomes neutres : modèle de bruit, constructeur de modèles d’erreurs de détecteurs pour portes Rydberg, ordonnancements par zones, budgets d’erreur et recherche en faisceau avec effacements.',
    symbols: 'PasqalDecoder, ErasureBeamSearch, RydbergDemBuilder, RydbergDem, NeutralAtomNoiseModel, ZonedSchedule, ErrorBudget',
  },
  {
    id: 'ml',
    name: 'ml · Experimental Neural / GNN / RL Surfaces',
    tier: 'Commercial / Evaluation',
    summary: 'Experimental decoders that learn: neural and graph-network predecoders, a hybrid decoder and a reinforcement-learning decoder. No trained weights are included.',
    summaryFr: 'Décodeurs expérimentaux à apprentissage : prédécodeurs neuronaux et par réseau de graphes, décodeur hybride et décodeur par renforcement. Aucun poids entraîné n’est fourni.',
    symbols: 'NeuralPredecoder, GNNPredecoder, HybridDecoder, RLDecoder',
  },
  {
    id: 'servers',
    name: 'servers · Built-in MCP & gRPC Servers',
    tier: 'Commercial / Evaluation',
    summary: 'Decoding through the built-in MCP server (13 tools) and the gRPC service.',
    summaryFr: 'Décodage par le serveur MCP intégré (13 outils) et par le service gRPC.',
    symbols: 'run_mcp_server, start_grpc_server, run_grpc_server',
  },
  {
    id: 'fpga',
    name: 'fpga · FPGA Host Interface',
    tier: 'Commercial / Evaluation',
    summary: 'The host-side driver interface for decoding on an FPGA.',
    summaryFr: 'Interface de pilote, côté hôte, pour le décodage sur FPGA.',
    symbols: 'FpgaHost',
  },
  {
    id: 'commercial_use',
    name: 'commercial_use & c_abi_oem',
    tier: 'Commercial / Evaluation',
    summary: 'Rights recorded in the key, not features: use in a business, including a hosted service, and redistribution of the C interface (32 frozen symbols) inside a product.',
    summaryFr: 'Des droits inscrits dans la clé, et non des fonctions : usage en entreprise, y compris un service hébergé, et redistribution de l’interface C (32 symboles figés) dans un produit.',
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
