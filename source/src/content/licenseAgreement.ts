import type { LegalDoc } from '../lib/legal';

// Commercial Licence Agreement for QECTOR Mega v5.0.0 (with archived legacy v3 terms).
// Keep EN and FR in step.

export const AGREEMENT_VERSION = '2026-12';
export const AGREEMENT_EFFECTIVE_EN = '15 December 2026';
export const AGREEMENT_EFFECTIVE_FR = '15 décembre 2026';

export const licenseAgreementEn: LegalDoc = {
  lang: 'en',
  path: '/license-agreement',
  twin: '/fr/license-agreement',
  title: 'Commercial Licence Agreement',
  seoTitle: 'Commercial Licence Agreement · QECTOR Mega v5.0.0',
  description:
    'Commercial licence framework for QECTOR Mega v5.0.0 (proprietary compiled wheels, offline QM4 Ed25519 capability tokens, direct licensing via admin@qector.store), plus archived legacy QECTOR Decoder v3 (2026-11) terms.',
  badge: `Version ${AGREEMENT_VERSION} · Effective ${AGREEMENT_EFFECTIVE_EN} · Governing law: Québec`,
  intro:
    'QECTOR Mega v5.0.0 is proprietary closed-source software distributed as compiled wheels. Commercial, academic, evaluation, and OEM licences are issued directly via [admin@qector.store](mailto:admin@qector.store?subject=QECTOR%20Mega%20v5.0.0%20Licensing%20%26%20Evaluation). Archived legacy v3 terms remain below for existing v3 licensees.',
  version: `Version ${AGREEMENT_VERSION}, effective ${AGREEMENT_EFFECTIVE_EN}. Individual executed commercial, enterprise, or OEM agreements prevail over this summary.`,
  sections: [
    {
      id: 'parties',
      heading: '1. Parties and scope (QECTOR Mega v5.0.0)',
      accent: true,
      paras: [
        'This framework governs commercial, institutional, and evaluation licences granted by **Guillaume Lessard**, sole proprietor trading as **iD01t Productions**, 288 boul. des Ormeaux, Longueuil, Québec, Canada J4L 1J4 ("Licensor", "we"), to the licensee organisation ("Licensee", "you").',
        'QECTOR Mega v5.0.0 (`qector-mega`, SPDX: `LicenseRef-Qector-Proprietary`) is proprietary, closed-source software distributed solely as compiled binary wheels with published `SHA256SUMS` and SBOMs. Source code is not public and is not licensed unless expressly agreed in a separate written contract.',
      ],
    },
    {
      id: 'tiers',
      heading: '2. Capability-based licensing & QM4 offline tokens',
      paras: [
        'QECTOR Mega v5.0.0 uses capability-scoped offline Ed25519 tokens (`QM4..`) verified inside the compiled Rust core with zero network calls or telemetry. The `core` capability set (35 classes) operates without a key. The bundled `LICENSE` is a copyright notice. Contact the author for permission to use the software.',
        'Unlocking commercial rights or additional capabilities (`qldpc_advanced`, `accuracy_plus`, `streaming_realtime`, `gpu`, `vendor_ionq`, `vendor_pasqal`, `ml`, `servers`, `fpga`, `commercial_use`, `c_abi_oem`) requires a written licence order or agreement issued directly through [admin@qector.store](mailto:admin@qector.store).',
      ],
      table: {
        head: ['Tier', 'Scope'],
        rows: [
          ['Community', 'Local access to the `core` capability set (35 classes, 83 functions) without a key. Usage rights depend on your agreement.'],
          ['Evaluation / Academic', 'Time-bounded `QM4..` capability tokens for university labs, public research institutes, and hardware team evaluations.'],
          ['Pro / Team', 'Internal commercial R&D and production deployment with scoped capability grants and direct engineering support.'],
          ['Enterprise / OEM', 'Custom written agreement covering SaaS/hosted APIs, redistribution, hardware bundling, 32-symbol frozen C ABI linking, and SLAs.'],
        ],
      },
    },
    {
      id: 'restrictions',
      heading: '3. Restrictions',
      paras: ['Unless expressly authorised in a signed Enterprise or OEM agreement, you may not:'],
      bullets: [
        'redistribute, resell, sublicense, rent, or lend the compiled wheels, native libraries, or a `QM4..` licence token;',
        'embed `qector_mega` or its C ABI in a distributed product (OEM) or expose decoding to third parties as a hosted API or SaaS;',
        'share a licence token outside your licensed organisation or publish it in repositories, logs, or issue trackers;',
        'remove, bypass, patch, or tamper with offline licence verification, capability gates, or copyright notices;',
        'reverse engineer, decompile, or disassemble the compiled native extension, except to the extent mandatory applicable law permits despite this restriction.',
      ],
    },
    {
      id: 'offline',
      heading: '4. Offline verification, privacy, and revocation',
      paras: [
        'Tokens are resolved in order: `activate_license(key)` → `QECTOR_LICENSE_KEY` → `QECTOR_LICENSE_FILE` → `~/.config/qector/license.key`. Verification is strictly local and offline (air-gapped compatible).',
        'Your circuits, parity matrices, detector error models, syndromes, and corrections never leave your environment. Lost or misaddressed tokens are reissued at no cost upon verification via [admin@qector.store](mailto:admin@qector.store).',
      ],
    },
    {
      id: 'warranty',
      heading: '5. Warranty and limitation of liability',
      paras: [
        'Except as expressly stated in a signed Enterprise agreement, QECTOR Mega is provided **"as is"** without express or implied warranties of merchantability, fitness for a particular purpose, or non-infringement, to the maximum extent permitted by law. QECTOR Mega enforces algebraic residual faithfulness (`H c = s mod 2`) in its Rust core, but is scientific and engineering decoding software not certified for life-safety or safety-critical systems.',
        'To the extent permitted by law, total aggregate liability under any direct licence is capped at the fees paid by Licensee in the 12 months preceding the claim, excluding indirect, consequential, or punitive damages. Mandatory protections under Québec law (including bodily or moral injury, or intentional or gross fault) are not excluded.',
      ],
    },
    {
      id: 'law',
      heading: '6. Governing law and language',
      paras: [
        'This framework and any QECTOR Mega commercial licence (unless otherwise agreed in writing) are governed by the laws of Québec and the applicable federal laws of Canada, with jurisdiction in the judicial district of Montréal.',
        'A French version is available at [qector.store/fr/license-agreement](/fr/license-agreement) and was provided prior to this English version. The parties have expressly wished this agreement to be drawn up in English. Les parties ont expressément souhaité que la présente convention soit rédigée en anglais, après avoir pris connaissance de la version française.',
      ],
    },
    {
      id: 'legacy-v3',
      heading: '7. Legacy QECTOR Decoder v3 Archive (Version 2026-11)',
      paras: [
        '[Read the original November 2026 agreement](/docs/v3-2026-11-en.txt) · [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/)',
        '**Archived reference for existing v3 licensees only.** Self-serve Stripe checkout and fixed v3 tier pricing have been retired with the release of QECTOR Mega v5.0.0.',
        'Existing paid `qector-decoder-v3` (1.0.x) licences purchased under Version 2026-11 (effective 6 November 2026) remain valid for their paid term (or perpetual for 1.x releases in the case of legacy Pro Perpetual licences) under the original agreement in force on the date of purchase. Non-commercial use of archived `qector-decoder-v3` remains governed by PolyForm Noncommercial 1.0.0.',
        'For legacy v3 renewals, subscription cancellations, token reissues, or migration credit toward QECTOR Mega v5.0.0, email [admin@qector.store](mailto:admin@qector.store) with your receipt reference.',
      ],
    },
  ],
};

export const licenseAgreementFr: LegalDoc = {
  lang: 'fr',
  path: '/fr/license-agreement',
  twin: '/license-agreement',
  title: 'Contrat de licence commerciale',
  seoTitle: 'Contrat de licence commerciale · QECTOR Mega v5.0.0',
  description:
    'Cadre de licence commerciale pour QECTOR Mega v5.0.0 (roues binaires propriétaires, jetons Ed25519 QM4 hors ligne, licences directes via admin@qector.store) et archive des conditions v3 (2026-11).',
  badge: `Version ${AGREEMENT_VERSION} · En vigueur le ${AGREEMENT_EFFECTIVE_FR} · Droit applicable : Québec`,
  intro:
    'QECTOR Mega v5.0.0 est un logiciel propriétaire à code fermé distribué uniquement sous forme de roues compilées. Les licences commerciales, académiques, d’évaluation et OEM sont délivrées directement via [admin@qector.store](mailto:admin@qector.store?subject=QECTOR%20Mega%20v5.0.0%20Licensing%20%26%20Evaluation). Les conditions archivées de la v3 figurent ci-dessous.',
  version: `Version ${AGREEMENT_VERSION}, en vigueur le ${AGREEMENT_EFFECTIVE_FR}. Tout contrat commercial, Entreprise ou OEM signé individuellement prévaut sur le présent cadre.`,
  sections: [
    {
      id: 'parties',
      heading: '1. Parties et portée (QECTOR Mega v5.0.0)',
      accent: true,
      paras: [
        'Le présent cadre régit les licences commerciales, institutionnelles et d’évaluation accordées par **Guillaume Lessard**, entrepreneur individuel faisant affaire sous le nom **iD01t Productions**, 288, boul. des Ormeaux, Longueuil (Québec) Canada J4L 1J4 (le « Concédant », « nous »), à l’organisation licenciée (« Licencié », « vous »).',
        'QECTOR Mega v5.0.0 (`qector-mega`, SPDX : `LicenseRef-Qector-Proprietary`) est un logiciel propriétaire à code fermé distribué exclusivement sous forme de roues binaires compilées avec `SHA256SUMS` et SBOM publiés. Le code source n’est pas public.',
      ],
    },
    {
      id: 'tiers',
      heading: '2. Licences par capacités et jetons QM4 hors ligne',
      paras: [
        'QECTOR Mega v5.0.0 utilise des jetons Ed25519 hors ligne (`QM4..`) vérifiés dans le noyau Rust sans appel réseau ni télémétrie. Le socle `core` (35 classes) fonctionne sans clé. Le fichier `LICENSE` contient un avis de droit d’auteur. Demandez les conditions d’utilisation à l’auteur.',
        'L’accès aux droits commerciaux ou aux capacités avancées (`qldpc_advanced`, `accuracy_plus`, `streaming_realtime`, `gpu`, `vendor_ionq`, `vendor_pasqal`, `ml`, `servers`, `fpga`, `commercial_use`, `c_abi_oem`) fait l’objet d’une licence directe via [admin@qector.store](mailto:admin@qector.store).',
      ],
      table: {
        head: ['Palier', 'Portée'],
        rows: [
          ['Community', 'Accès local au socle `core` (35 classes, 83 fonctions) sans clé. Les droits dépendent de votre contrat.'],
          ['Évaluation / Académique', 'Jetons `QM4..` temporaires pour laboratoires universitaires, centres publics et évaluations matérielles.'],
          ['Pro / Team', 'R&D commerciale interne et déploiement en production avec capacités ciblées et support direct.'],
          ['Entreprise / OEM', 'Contrat écrit sur mesure couvrant SaaS/API hébergée, redistribution, intégration matérielle, ABI C figée (32 symboles) et SLA.'],
        ],
      },
    },
    {
      id: 'restrictions',
      heading: '3. Restrictions',
      paras: ['Sauf autorisation écrite dans un contrat Entreprise ou OEM signé, vous ne pouvez pas :'],
      bullets: [
        'redistribuer, revendre, sous-licencier, louer ou prêter les roues compilées, les bibliothèques natives ou un jeton `QM4..`;',
        'intégrer `qector_mega` ou son ABI C dans un produit distribué (OEM) ni offrir le décodage comme service hébergé ou SaaS;',
        'partager un jeton hors de votre organisation licenciée ni le publier;',
        'contourner ou altérer la vérification hors ligne, les portes de capacités ou les avis de propriété;',
        'décompiler ou faire de l’ingénierie inverse de l’extension compilée, sauf dans la mesure permise par la loi impérative.',
      ],
    },
    {
      id: 'offline',
      heading: '4. Vérification hors ligne, confidentialité et réémission',
      paras: [
        'Ordre de résolution des clés : `activate_license(key)` → `QECTOR_LICENSE_KEY` → `QECTOR_LICENSE_FILE` → `~/.config/qector/license.key`. Vérification entièrement locale et hors ligne (compatible air-gapped).',
        'Vos circuits, matrices, modèles d’erreurs, syndromes et corrections ne quittent jamais votre environnement. Un jeton perdu ou mal adressé est réémis sans frais via [admin@qector.store](mailto:admin@qector.store).',
      ],
    },
    {
      id: 'warranty',
      heading: '5. Garantie et limitation de responsabilité',
      paras: [
        'Sauf stipulation contraire d’un contrat Entreprise signé, QECTOR Mega est fourni **« tel quel »**, sans garantie expresse ou implicite, dans la mesure permise par la loi. Le noyau Rust impose la fidélité algébrique au syndrome (`H c = s mod 2`), mais le logiciel n’est pas certifié pour un usage critique pour la sécurité.',
        'Dans la mesure permise par la loi, la responsabilité totale est limitée aux frais payés au cours des 12 mois précédant la réclamation, sans responsabilité pour les dommages indirects ou punitifs, sous réserve des règles impératives du droit québécois.',
      ],
    },
    {
      id: 'law',
      heading: '6. Droit applicable et langue',
      paras: [
        'Le présent cadre est régi par les lois du Québec et les lois fédérales du Canada applicables; les tribunaux du district judiciaire de Montréal sont compétents.',
        'La présente version française est la version de référence remise avant la [version anglaise](/license-agreement).',
      ],
    },
    {
      id: 'legacy-v3',
      heading: '7. Archive QECTOR Decoder v3 (Version 2026-11)',
      paras: [
        '[Lire le contrat original de novembre 2026](/docs/v3-2026-11-fr.txt) · [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/)',
        '**Archive réservée aux licenciés v3 existants.** Le paiement libre-service Stripe et la grille tarifaire v3 ont été retirés avec QECTOR Mega v5.0.0.',
        'Les licences payantes `qector-decoder-v3` (1.0.x) achetées sous la version 2026-11 (6 novembre 2026) demeurent régies par les conditions en vigueur à la date d’achat. L’usage non commercial archivé de `qector-decoder-v3` reste régi par PolyForm Noncommercial 1.0.0.',
        'Pour tout renouvellement v3, réémission de jeton ou migration vers QECTOR Mega v5.0.0, écrivez à [admin@qector.store](mailto:admin@qector.store) avec votre référence.',
      ],
    },
  ],
};
