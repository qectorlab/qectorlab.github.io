import type { LegalDoc } from '../lib/legal';

// Privacy policy written for Québec's Act respecting the protection of personal
// information in the private sector (Law 25) and Canada's PIPEDA.

const UPDATED_EN = '15 December 2026';
const UPDATED_FR = '15 décembre 2026';

export const privacyEn: LegalDoc = {
  lang: 'en',
  path: '/privacy',
  twin: '/fr/privacy',
  title: 'Privacy Policy',
  seoTitle: 'Privacy Policy · QECTOR',
  description:
    'How QECTOR collects, uses, stores and protects personal information under Québec Law 25. QECTOR Mega v5.0.0 collects zero telemetry and verifies QM4 licence tokens completely offline.',
  badge: `Zero software telemetry · Offline QM4 verification · Updated ${UPDATED_EN}`,
  intro:
    'QECTOR collects only the minimal business information needed to handle direct licensing inquiries and support. QECTOR Mega v5.0.0 sends nothing to us: licence verification runs completely offline.',
  version: `Last updated ${UPDATED_EN}.`,
  sections: [
    {
      id: 'responsible',
      heading: '1. Who is responsible',
      accent: true,
      paras: [
        'QECTOR is operated by **Guillaume Lessard**, sole proprietor trading as iD01t Productions, 288 boul. des Ormeaux, Longueuil, Québec, Canada J4L 1J4.',
        'Guillaume Lessard is the **person in charge of the protection of personal information**. Contact: [admin@qector.store](mailto:admin@qector.store), subject line "Privacy".',
      ],
    },
    {
      id: 'software',
      heading: '2. The software collects nothing',
      paras: [
        'The `qector-mega` (v5.0.0) wheels, as well as the legacy `qector-decoder-v3`, Claude plugin, and Workbench distributions, run locally on your hardware. They send zero telemetry, usage counts, circuits, parity matrices, syndromes, or corrections to QECTOR.',
        'Licence tokens (`QM4..` for Mega v5.0.0; legacy `v2.` for v3) are verified offline using Ed25519 inside the compiled Rust core with no licence server and no outbound network call.',
      ],
    },
    {
      id: 'collected',
      heading: '3. What we collect, and why',
      table: {
        head: ['Information', 'Purpose'],
        rows: [
          ['**Direct licensing & invoices:** contact name, organisation, business e-mail, billing details, scope of licence', 'Prepare quotes, issue signed `QM4..` licence tokens, deliver invoices/tax receipts, and meet statutory tax retention.'],
          ['**Support & inquiries:** e-mails sent to `admin@qector.store` or bookings scheduled through Calendly', 'Respond to technical, academic, and commercial inquiries.'],
          ['**Legacy v3 billing records:** historical Stripe checkout and token records from prior `qector-decoder-v3` orders', 'Maintain support, renewals, revocations, and statutory 6-year tax records for legacy customers.'],
          ['**Website delivery logs:** IP address, user agent, and requested URLs in hosting provider logs; cookieless aggregate page statistics (Cloudflare Web Analytics)', 'Deliver qector.store reliably and protect against abuse.'],
        ],
      },
      paras: ['We do not sell or rent personal information, run advertising trackers, or make automated decisions about you.'],
    },
    {
      id: 'providers',
      heading: '4. Service providers and transfers outside Québec',
      paras: [
        'We rely on a small set of infrastructure providers. Some process or store data **outside Québec and Canada** (primarily the United States), after adequacy assessment:',
      ],
      table: {
        head: ['Provider', 'Use, and location'],
        rows: [
          ['[Cloudflare](https://www.cloudflare.com/privacypolicy/)', 'Edge security headers, cookieless Web Analytics, and legacy v3 licence records; global network / United States.'],
          ['[GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)', 'Static website hosting (GitHub Pages) and release distribution; United States.'],
          ['[Google](https://policies.google.com/privacy)', 'Direct licensing and support e-mail; United States.'],
          ['[Calendly](https://calendly.com/privacy)', 'Optional call scheduling on the Contact and Founder pages (loaded lazily on scroll); United States.'],
          ['[Stripe](https://stripe.com/privacy)', 'Historical billing records and invoicing where applicable; United States and Ireland.'],
        ],
      },
    },
    {
      id: 'cookies',
      heading: '5. Cookies and external requests',
      paras: [
        'qector.store sets no first-party cookies and loads no third-party ad or payment scripts. Fonts are self-hosted on qector.store. The Calendly widget is loaded only when scrolled into view on the Contact and Founder pages. The footer and Status page query `pypi.org` for the latest `qector-mega` release metadata.',
      ],
    },
    {
      id: 'retention',
      heading: '6. Retention and security',
      bullets: [
        '**Licensing and tax records:** kept for the life of the licence plus 6 years after the relevant tax year, as required by Québec and Canadian tax law.',
        '**General e-mails and bookings:** kept up to 3 years after the last exchange.',
        '**Signing keys:** Ed25519 private signing keys never leave controlled offline/protected systems. We maintain a Law 25 confidentiality incident register.',
      ],
    },
    {
      id: 'rights',
      heading: '7. Your rights',
      paras: [
        'Under Québec Law 25 and PIPEDA, you may request access, correction, portability, deletion where permitted by law, or withdrawal of consent by writing to [admin@qector.store](mailto:admin@qector.store). We respond free of charge within 30 days. You may also contact the [Commission d’accès à l’information du Québec](https://www.cai.gouv.qc.ca/).',
      ],
    },
  ],
};

export const privacyFr: LegalDoc = {
  lang: 'fr',
  path: '/fr/privacy',
  twin: '/privacy',
  title: 'Politique de confidentialité',
  seoTitle: 'Politique de confidentialité · QECTOR',
  description:
    'Comment QECTOR recueille, utilise, conserve et protège les renseignements personnels selon la Loi 25 du Québec. QECTOR Mega v5.0.0 ne recueille aucune télémétrie et vérifie les jetons QM4 hors ligne.',
  badge: `Zéro télémétrie logicielle · Vérification QM4 hors ligne · Mise à jour le ${UPDATED_FR}`,
  intro:
    'QECTOR ne recueille que le minimum nécessaire pour traiter vos demandes de licence directe et de support. QECTOR Mega v5.0.0 ne nous transmet rien : la vérification de licence s’effectue entièrement hors ligne.',
  version: `Dernière mise à jour : ${UPDATED_FR}.`,
  sections: [
    {
      id: 'responsible',
      heading: '1. Responsable',
      accent: true,
      paras: [
        'QECTOR est exploité par **Guillaume Lessard**, entrepreneur individuel faisant affaire sous le nom iD01t Productions, 288, boul. des Ormeaux, Longueuil (Québec) Canada J4L 1J4.',
        'Guillaume Lessard est le **responsable de la protection des renseignements personnels**. Contact : [admin@qector.store](mailto:admin@qector.store), objet « Confidentialité ».',
      ],
    },
    {
      id: 'software',
      heading: '2. Le logiciel ne recueille rien',
      paras: [
        'Les roues `qector-mega` (v5.0.0), ainsi que les distributions archivées `qector-decoder-v3`, le plugiciel Claude et le Workbench, s’exécutent localement. Ils ne transmettent aucune télémétrie, aucun circuit, aucune matrice, aucun syndrome ni aucune correction.',
        'Les jetons de licence (`QM4..` pour Mega v5.0.0; `v2.` archivés pour v3) sont vérifiés hors ligne par Ed25519 dans le noyau Rust sans serveur de licence ni appel réseau.',
      ],
    },
    {
      id: 'collected',
      heading: '3. Renseignements recueillis et fins',
      table: {
        head: ['Renseignements', 'Fins'],
        rows: [
          ['**Licences directes et factures :** nom, organisation, courriel professionnel, coordonnées de facturation, portée de licence', 'Préparer les propositions, émettre les jetons `QM4..`, produire les factures et respecter les obligations fiscales.'],
          ['**Support et demandes :** courriels envoyés à `admin@qector.store` ou rendez-vous Calendly', 'Répondre aux demandes techniques, académiques et commerciales.'],
          ['**Dossiers archivés v3 :** dossiers historiques Stripe liés aux commandes antérieures de `qector-decoder-v3`', 'Assurer le support, les renouvellements, les révocations et la conservation fiscale obligatoire de 6 ans.'],
          ['**Journaux techniques du site :** adresse IP, navigateur, pages demandées; statistiques agrégées sans témoin (Cloudflare Web Analytics)', 'Diffuser qector.store de manière fiable et le protéger contre les abus.'],
        ],
      },
      paras: ['Nous ne vendons ni ne louons vos renseignements et n’utilisons aucun traceur publicitaire.'],
    },
    {
      id: 'providers',
      heading: '4. Fournisseurs et communication hors du Québec',
      paras: [
        'Certains fournisseurs techniques traitent ou conservent des données **hors du Québec et du Canada** (principalement aux États-Unis), après évaluation de protection adéquate :',
      ],
      table: {
        head: ['Fournisseur', 'Usage et lieu'],
        rows: [
          ['[Cloudflare](https://www.cloudflare.com/fr-fr/privacypolicy/)', 'En-têtes de sécurité, Web Analytics sans témoin et dossiers archivés v3; réseau mondial / États-Unis.'],
          ['[GitHub](https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement)', 'Hébergement statique (GitHub Pages) et distribution des versions; États-Unis.'],
          ['[Google](https://policies.google.com/privacy?hl=fr)', 'Courriels de licence directe et de support; États-Unis.'],
          ['[Calendly](https://calendly.com/privacy)', 'Prise de rendez-vous optionnelle sur Contact et Fondateur (chargée au défilement); États-Unis.'],
          ['[Stripe](https://stripe.com/fr-ca/privacy)', 'Archives de facturation et factures émises le cas échéant; États-Unis et Irlande.'],
        ],
      },
    },
    {
      id: 'cookies',
      heading: '5. Témoins et requêtes externes',
      paras: [
        'qector.store ne dépose aucun témoin propriétaire et ne charge aucun script publicitaire ni script de paiement. Les polices sont auto-hébergées. Calendly n’est chargé qu’à l’approche du module sur Contact et Fondateur. Le pied de page et la page Statut interrogent `pypi.org` pour la dernière version de `qector-mega`.',
      ],
    },
    {
      id: 'retention',
      heading: '6. Conservation et sécurité',
      bullets: [
        '**Dossiers de licence et fiscaux :** durée de la licence plus 6 ans après l’année d’imposition concernée.',
        '**Courriels et réservations :** jusqu’à 3 ans après le dernier échange.',
        '**Clés de signature :** les clés privées Ed25519 ne quittent jamais des systèmes contrôlés. Nous tenons un registre des incidents conformément à la Loi 25.',
      ],
    },
    {
      id: 'rights',
      heading: '7. Vos droits',
      paras: [
        'En vertu de la Loi 25 et de la LPRPDE, vous pouvez demander l’accès, la rectification, la portabilité ou la suppression de vos renseignements en écrivant à [admin@qector.store](mailto:admin@qector.store) (réponse gratuite sous 30 jours), ou vous adresser à la [Commission d’accès à l’information du Québec](https://www.cai.gouv.qc.ca/).',
      ],
    },
  ],
};
