export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'How is QECTOR Mega v5.0.0 licensed and distributed?',
    a: 'QECTOR Mega v5.0.0 is proprietary, closed-source software (SPDX: LicenseRef-Qector-Proprietary) distributed exclusively as 7 prebuilt binary wheels for Linux x86_64, Windows x64, and macOS ARM64 with published SHA256SUMS and CycloneDX SBOMs. The core capability set (35 classes) runs without a licence key; advanced capabilities and commercial rights are licensed directly via admin@qector.store.',
  },
  {
    q: 'Why is there no self-serve checkout or price list on /pricing/?',
    a: 'With QECTOR Mega v5.0.0, licensing shifted from legacy v3 distance-capped Stripe tiers to capability-scoped offline Ed25519 (QM4) tokens tailored to each team’s deployment scope (R&D, academic evaluation, GPU/qLDPC, streaming, or C ABI OEM). Email admin@qector.store with your organization, target platforms, and intended use for a quote or evaluation token.',
  },
  {
    q: 'Does licence verification require internet access or phone home?',
    a: 'Never. QECTOR Mega v5.0.0 verifies QM4.. tokens completely offline inside the compiled Rust core using Ed25519. There is no licence server, no activation callback, and no telemetry. It runs natively on air-gapped clusters and cryogenic control hosts.',
  },
  {
    q: 'How do I activate a QM4 licence token?',
    a: 'Pass the token via activate_license(key), set the QECTOR_LICENSE_KEY or QECTOR_LICENSE_FILE environment variable, or place it in ~/.config/qector/license.key. Inspect the active tier and unlocked capabilities offline with license_info().',
  },
  {
    q: 'What is included without a licence key (Community core tier)?',
    a: '35 classes and all 83 top-level functions work out of the box with no key: SparseBlossomDecoder, BlossomDecoder, UnionFindDecoder, FastUnionFindDecoder, BatchDecoder, CPUBatchDecoder, DemDecoder, CssMatchingDecoder, SoftOutputDecoder, BPOSDDecoder and BpLsdDecoder (orders 0–4), LookupTableDecoder, HybridCascadeDecoder, TwoStageDecoder, AmbiguityClusterDecoder, ErasureBpOsdDecoder, code generators, and Sinter/Qiskit adapters.',
  },
  {
    q: 'What happens to existing QECTOR Decoder v3 customers?',
    a: 'Existing paid qector-decoder-v3 (1.0.x) licences remain governed by their original terms and tokens. Legacy v3 wheels, documentation, and PolyForm / Version 2026-11 commercial terms remain archived on this site. Contact admin@qector.store for renewals, token reissue, or migration to QECTOR Mega v5.0.0.',
  },
  {
    q: 'Which platforms include CUDA and OpenCL GPU support?',
    a: 'The 5 Linux manylinux_2_35_x86_64 wheels (CPython 3.9–3.13) are compiled with --features full, including CUDA, OpenCL, MCP, gRPC, and FPGA host modules. The macOS ARM64 and Windows x64 cp39-abi3 wheels provide the full CPU decoder suite, Sinter/Qiskit adapters, and MCP server.',
  },
];

export const FAQ_ITEMS_FR: FaqItem[] = [
  {
    q: 'Comment QECTOR Mega v5.0.0 est-il distribué et concédé sous licence ?',
    a: 'QECTOR Mega v5.0.0 est un logiciel propriétaire à code fermé (SPDX : LicenseRef-Qector-Proprietary) distribué uniquement sous forme de 7 roues binaires précompilées pour Linux x86_64, Windows x64 et macOS ARM64, accompagnées de SHA256SUMS et de nomenclatures CycloneDX SBOM. Le socle core (35 classes) fonctionne sans clé; les capacités avancées et droits commerciaux s’obtiennent directement via admin@qector.store.',
  },
  {
    q: 'Pourquoi n’y a-t-il plus de paiement libre-service Stripe sur /pricing/ ?',
    a: 'À compter de QECTOR Mega v5.0.0, la tarification passe des anciens paliers v3 à des jetons Ed25519 hors ligne (QM4) adaptés aux capacités requises par chaque équipe (R&D, évaluation académique, GPU/qLDPC, streaming ou OEM/ABI C). Écrivez à admin@qector.store avec votre organisation, vos plateformes cibles et votre usage prévu.',
  },
  {
    q: 'La vérification de licence nécessite-t-elle un accès réseau ?',
    a: 'Jamais. QECTOR Mega v5.0.0 vérifie les jetons QM4.. entièrement hors ligne dans le noyau Rust compilé via Ed25519. Aucun serveur de licence, aucun appel sortant et aucune télémétrie : fonctionnement natif sur machines isolées (air-gapped).',
  },
  {
    q: 'Comment activer un jeton de licence QM4 ?',
    a: 'Utilisez activate_license(key), définissez la variable QECTOR_LICENSE_KEY ou QECTOR_LICENSE_FILE, ou enregistrez le jeton dans ~/.config/qector/license.key. Vérifiez l’état hors ligne avec license_info().',
  },
  {
    q: 'Qu’est-ce qui fonctionne sans clé de licence (palier Community core) ?',
    a: '35 classes et les 83 fonctions de premier niveau fonctionnent sans clé : SparseBlossomDecoder, BlossomDecoder, UnionFindDecoder, FastUnionFindDecoder, BatchDecoder, CPUBatchDecoder, DemDecoder, CssMatchingDecoder, SoftOutputDecoder, BPOSDDecoder et BpLsdDecoder (ordres 0–4), LookupTableDecoder, HybridCascadeDecoder, TwoStageDecoder, AmbiguityClusterDecoder, ErasureBpOsdDecoder, générateurs de codes et adaptateurs Sinter/Qiskit.',
  },
  {
    q: 'Qu’advient-il des clients existants de QECTOR Decoder v3 ?',
    a: 'Les licences payantes existantes de qector-decoder-v3 (1.0.x) demeurent régies par leurs conditions d’origine. Les roues, la documentation et les conditions archivées de la version v3 restent accessibles dans les sections d’archives. Écrivez à admin@qector.store pour un renouvellement, une réémission ou une migration vers v5.0.0.',
  },
  {
    q: 'Quelles plateformes incluent la prise en charge GPU CUDA et OpenCL ?',
    a: 'Les 5 roues Linux manylinux_2_35_x86_64 (CPython 3.9 à 3.13) sont compilées avec --features full : CUDA, OpenCL, MCP, gRPC et hôte FPGA. Les roues cp39-abi3 pour macOS ARM64 et Windows x64 fournissent la suite complète de décodeurs CPU, les adaptateurs Sinter et Qiskit et le serveur MCP.',
  },
];
