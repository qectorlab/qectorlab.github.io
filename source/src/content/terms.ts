import type { LegalDoc } from '../lib/legal';

// Website and software terms of use, plus direct-licensing & legacy v3 refund policy, EN + FR.

const UPDATED_EN = '15 December 2026';
const UPDATED_FR = '15 décembre 2026';

const SELLER_EN =
  'QECTOR software and licences are published by **Guillaume Lessard**, sole proprietor trading as **iD01t Productions**, 288 boul. des Ormeaux, Longueuil, Québec, Canada J4L 1J4. Contact: [admin@qector.store](mailto:admin@qector.store).';
const SELLER_FR =
  'Le logiciel et les licences QECTOR sont publiés par **Guillaume Lessard**, entrepreneur individuel faisant affaire sous le nom **iD01t Productions**, 288, boul. des Ormeaux, Longueuil (Québec) Canada J4L 1J4. Contact : [admin@qector.store](mailto:admin@qector.store).';

export const termsEn: LegalDoc = {
  lang: 'en',
  path: '/terms',
  twin: '/fr/terms',
  title: 'Terms of Use',
  seoTitle: 'Terms of Use · QECTOR',
  description:
    'Terms of use for qector.store and QECTOR Mega v5.0.0: proprietary compiled wheels, offline QM4 licensing, acceptable use, warranty, liability, and Québec governing law.',
  badge: `Governing law: Québec, Canada · Updated ${UPDATED_EN}`,
  intro:
    'These terms cover qector.store and Community use of QECTOR Mega v5.0.0. Commercial, institutional, and OEM licences are governed by the [Commercial Licence Agreement](/license-agreement) and your executed order.',
  version: `Last updated ${UPDATED_EN}.`,
  sections: [
    {
      id: 'seller',
      heading: '1. Publisher and contact',
      accent: true,
      paras: [
        SELLER_EN,
        'Commercial licensing for QECTOR Mega v5.0.0 is arranged directly via [admin@qector.store](mailto:admin@qector.store?subject=QECTOR%20Mega%20v5.0.0%20Licensing%20%26%20Evaluation).',
      ],
    },
    {
      id: 'licences',
      heading: '2. Software licences',
      bullets: [
        '**QECTOR Mega v5.0.0 (`qector-mega`):** proprietary, closed-source compiled wheels (`SPDX: LicenseRef-Qector-Proprietary`). The `core` capability set (35 classes) runs without a key. The bundled `LICENSE` is a copyright notice. Contact the author for permission to use the software. Commercial rights and gated capabilities require a direct licence via [admin@qector.store](mailto:admin@qector.store).',
        '**Legacy QECTOR Decoder v3 (`qector-decoder-v3`):** archived v3 releases remain governed by PolyForm Noncommercial 1.0.0 (non-commercial) or their original Version 2026-11 commercial agreement.',
        'Third-party open-source crates listed in each wheel’s `THIRD_PARTY_NOTICES.txt` and CycloneDX SBOM remain governed by their respective licences.',
      ],
    },
    {
      id: 'use',
      heading: '3. Acceptable use',
      paras: ['You will not:'],
      bullets: [
        'bypass offline licence verification or use a `QM4..` token not issued to your organisation;',
        'redistribute compiled wheels or expose decoding as a hosted service without written authorisation;',
        'attack, overload, or probe qector.store outside coordinated disclosure under our [Security policy](/security);',
        'use QECTOR software in breach of applicable Canadian or local export control and sanctions laws.',
      ],
    },
    {
      id: 'content',
      heading: '4. Website content and Zenodo deposits',
      paras: [
        'Text, graphics, and the QECTOR name and logo belong to Guillaume Lessard. Published Zenodo white papers, user manuals, test reports, and provenance bundles follow the licence recorded on each DOI record.',
      ],
    },
    {
      id: 'warranty',
      heading: '5. No warranty and limitation of liability',
      paras: [
        'The website and Community-tier software are provided **"as is"**, without warranty of any kind, to the extent allowed by law. QECTOR Mega is scientific and engineering decoding software, not a certified safety-critical system.',
        'To the extent allowed by law, we are not liable for indirect, consequential, or punitive damages, or lost profits or data. Nothing limits liability for bodily or moral injury, intentional or gross fault, or mandatory Québec statutory rights.',
      ],
    },
    {
      id: 'law',
      heading: '6. Governing law and language',
      paras: [
        'These terms are governed by the laws of Québec and applicable federal laws of Canada; the courts of the judicial district of Montréal have jurisdiction.',
        'A [French version](/fr/terms) is available. Where you chose the English version, you expressly wished it to apply.',
      ],
    },
  ],
};

export const termsFr: LegalDoc = {
  lang: 'fr',
  path: '/fr/terms',
  twin: '/terms',
  title: 'Conditions d’utilisation',
  seoTitle: 'Conditions d’utilisation · QECTOR',
  description:
    'Conditions d’utilisation de qector.store et de QECTOR Mega v5.0.0 : roues compilées propriétaires, jetons QM4 hors ligne, usage acceptable, garantie, responsabilité et droit québécois.',
  badge: `Droit applicable : Québec, Canada · Mise à jour le ${UPDATED_FR}`,
  intro:
    'Ces conditions couvrent qector.store et l’usage Community de QECTOR Mega v5.0.0. Les licences commerciales, institutionnelles et OEM sont régies par le [Contrat de licence commerciale](/fr/license-agreement).',
  version: `Dernière mise à jour : ${UPDATED_FR}.`,
  sections: [
    {
      id: 'seller',
      heading: '1. Éditeur et contact',
      accent: true,
      paras: [
        SELLER_FR,
        'Les licences commerciales QECTOR Mega v5.0.0 sont conclues directement via [admin@qector.store](mailto:admin@qector.store?subject=QECTOR%20Mega%20v5.0.0%20Licensing%20%26%20Evaluation).',
      ],
    },
    {
      id: 'licences',
      heading: '2. Licences du logiciel',
      bullets: [
        '**QECTOR Mega v5.0.0 (`qector-mega`) :** roues binaires propriétaires à code fermé (`SPDX : LicenseRef-Qector-Proprietary`). Le socle `core` (35 classes) fonctionne sans clé. Le fichier `LICENSE` contient un avis de droit d’auteur. Demandez les conditions d’utilisation à l’auteur. Les droits commerciaux et capacités avancées exigent une licence directe via [admin@qector.store](mailto:admin@qector.store).',
        '**Archive QECTOR Decoder v3 (`qector-decoder-v3`) :** les versions v3 archivées restent régies par PolyForm Noncommercial 1.0.0 ou leur contrat commercial d’origine (2026-11).',
        'Les bibliothèques open source listées dans `THIRD_PARTY_NOTICES.txt` et le SBOM CycloneDX de chaque roue restent régies par leurs licences respectives.',
      ],
    },
    {
      id: 'use',
      heading: '3. Usage acceptable',
      paras: ['Vous vous engagez à ne pas :'],
      bullets: [
        'contourner la vérification hors ligne ou utiliser un jeton `QM4..` non émis à votre organisation;',
        'redistribuer les roues compilées ou offrir un service hébergé sans autorisation écrite;',
        'attaquer ou sonder qector.store hors divulgation coordonnée selon notre [politique de sécurité](/security);',
        'utiliser le logiciel en violation des lois applicables sur le contrôle des exportations ou les sanctions.',
      ],
    },
    {
      id: 'content',
      heading: '4. Contenu du site et dépôts Zenodo',
      paras: [
        'Les textes, visuels, le nom et le logo QECTOR appartiennent à Guillaume Lessard. Les documents publiés sur Zenodo suivent la licence indiquée sur chaque notice DOI.',
      ],
    },
    {
      id: 'warranty',
      heading: '5. Absence de garantie et limitation de responsabilité',
      paras: [
        'Le site et le logiciel en palier Community sont fournis **« tels quels »**, sans garantie, dans la mesure permise par la loi. QECTOR Mega est un logiciel scientifique et d’ingénierie, non certifié pour un usage critique pour la sécurité.',
        'Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages indirects, consécutifs ou punitifs, sous réserve des règles impératives du droit québécois.',
      ],
    },
    {
      id: 'law',
      heading: '6. Droit applicable et langue',
      paras: [
        'Les présentes conditions sont régies par les lois du Québec et les lois fédérales du Canada applicables; les tribunaux du district judiciaire de Montréal sont compétents.',
        'La présente version française est la version de référence; une [version anglaise](/terms) est aussi offerte.',
      ],
    },
  ],
};

export const refundEn: LegalDoc = {
  lang: 'en',
  path: '/refund',
  twin: '/fr/refund',
  title: 'Billing & Refund Policy',
  seoTitle: 'Billing & Refund Policy · QECTOR',
  description:
    'Billing, direct-licensing invoice terms for QECTOR Mega v5.0.0, token delivery support, and legacy v3 refund policy reference.',
  badge: `Direct licensing for Mega v5.0.0 · Updated ${UPDATED_EN}`,
  intro:
    'QECTOR Mega v5.0.0 licences are scoped and invoiced directly via [admin@qector.store](mailto:admin@qector.store) rather than self-serve checkout. This page covers billing support, delivery faults, and legacy v3 orders.',
  sections: [
    {
      id: 'mega-billing',
      heading: 'QECTOR Mega v5.0.0 direct licensing',
      accent: true,
      paras: [
        'Commercial, academic, evaluation, and OEM licences for QECTOR Mega v5.0.0 are governed by the written quote or agreement executed with your organisation. Because teams can evaluate the full `core` suite locally and request time-bounded evaluation `QM4..` tokens before purchasing, refund and cancellation terms are specified explicitly in each written agreement.',
      ],
    },
    {
      id: 'delivery',
      heading: 'Token delivery & verification faults',
      paras: [
        'If an issued `QM4..` token does not arrive, fails offline verification on a supported wheel, or carries an incorrect organisation/capability claim, email [admin@qector.store](mailto:admin@qector.store) with your invoice reference. We correct and reissue the token at no cost.',
      ],
    },
    {
      id: 'legacy-v3',
      heading: 'Legacy QECTOR Decoder v3 orders',
      paras: [
        'Self-serve Stripe checkout for legacy `qector-decoder-v3` plans has been retired. Existing legacy v3 subscribers may contact [admin@qector.store](mailto:admin@qector.store) at any time for cancellations, duplicate-charge refunds, token reissues, or migration credit toward QECTOR Mega v5.0.0.',
      ],
    },
    {
      id: 'statutory',
      heading: 'Statutory rights & seller contact',
      paras: [
        'Nothing in this policy limits non-waivable statutory rights under applicable law, including the Québec Consumer Protection Act where applicable.',
        SELLER_EN,
      ],
    },
  ],
};

export const refundFr: LegalDoc = {
  lang: 'fr',
  path: '/fr/refund',
  twin: '/refund',
  title: 'Politique de facturation et remboursement',
  seoTitle: 'Politique de facturation et remboursement · QECTOR',
  description:
    'Conditions de facturation directe pour QECTOR Mega v5.0.0, support de livraison des jetons QM4 et référence pour les commandes archivées v3.',
  badge: `Licence directe Mega v5.0.0 · Mise à jour le ${UPDATED_FR}`,
  intro:
    'Les licences QECTOR Mega v5.0.0 sont établies directement via [admin@qector.store](mailto:admin@qector.store) sans paiement libre-service. Cette page précise le support de livraison et les dossiers archivés v3.',
  sections: [
    {
      id: 'mega-billing',
      heading: 'Licences directes QECTOR Mega v5.0.0',
      accent: true,
      paras: [
        'Les licences commerciales, académiques, d’évaluation et OEM de QECTOR Mega v5.0.0 sont régies par le devis ou contrat écrit conclu avec votre organisation. Les équipes peuvent évaluer le socle `core` localement et demander un jeton d’évaluation `QM4..` avant tout achat.',
      ],
    },
    {
      id: 'delivery',
      heading: 'Livraison et vérification des jetons',
      paras: [
        'Si un jeton `QM4..` n’arrive pas, échoue à la vérification hors ligne sur une roue prise en charge ou comporte une erreur de capacité, écrivez à [admin@qector.store](mailto:admin@qector.store) avec votre référence de facture : nous le corrigeons et le réémettons sans frais.',
      ],
    },
    {
      id: 'legacy-v3',
      heading: 'Commandes archivées QECTOR Decoder v3',
      paras: [
        'Le paiement libre-service Stripe pour les anciens forfaits `qector-decoder-v3` est retiré. Les abonnés v3 existants peuvent écrire en tout temps à [admin@qector.store](mailto:admin@qector.store) pour résilier, corriger un doublon, réémettre un jeton ou migrer vers QECTOR Mega v5.0.0.',
      ],
    },
    {
      id: 'statutory',
      heading: 'Droits prévus par la loi et éditeur',
      paras: [
        'Rien dans cette politique ne limite les droits d’ordre public applicables, y compris la Loi sur la protection du consommateur du Québec lorsqu’elle s’applique.',
        SELLER_FR,
      ],
    },
  ],
};
