// Prerender route data: single source of truth for static HTML shells, SEO meta,
// hreflang alternates, and JSON-LD structured data for QECTOR Mega v5.0.0.

import { FAQ_ITEMS, FAQ_ITEMS_FR } from './faqData';
import { blogPosts } from './blogData';
import {
  CLAUDE_PLUGIN_RELEASE,
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_PYTHON_RANGE,
  MEGA_RELEASE_DATE,
  MEGA_VERSION,
  MEGA_WHEELS_COUNT,
  MEGA_ZENODO_RECORDS,
  WORKBENCH_RELEASES,
} from './releases';
import { alternatesFor, legalToHtml, type LegalDoc } from './legal';
import { licenseAgreementEn, licenseAgreementFr } from '../content/licenseAgreement';
import { privacyEn, privacyFr } from '../content/privacy';
import { termsEn, termsFr, refundEn, refundFr } from '../content/terms';

export const LEGAL_DOCS: LegalDoc[] = [
  licenseAgreementEn,
  licenseAgreementFr,
  privacyEn,
  privacyFr,
  termsEn,
  termsFr,
  refundEn,
  refundFr,
];

function legalRoute(doc: LegalDoc): PrerenderRoute {
  return {
    path: doc.path,
    title: doc.seoTitle,
    description: doc.description,
    heading: doc.title,
    body: legalToHtml(doc),
    alternates: alternatesFor(doc).map((a) => [a.lang, a.href] as [string, string]),
  };
}

export const SITE_URL = 'https://qector.store';
export const SITE_NAME = 'QECTOR';
export const OG_IMAGE = 'https://qector.store/images/og-banner.png';
export const DECODER_VERSION = MEGA_VERSION;
export const PYPI_URL = MEGA_LINKS.pypiRoot;
export const GITHUB_URL = MEGA_LINKS.githubRepo;

export interface PrerenderRoute {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  heading: string;
  body: string;
  jsonLdExtra?: Record<string, unknown>[];
  alternates?: [string, string][];
  sourceFile?: string;
  published?: string;
}

const abs = (path: string) => `${SITE_URL}${path === '/' ? '/' : `${path}/`}`;
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const INSTALL_CMD = esc(`pip install ${MEGA_INSTALL_SPEC}`);

/* ---------- shared schema.org nodes ---------- */

const organizationNode = {
  '@type': 'Organization',
  '@id': 'https://qector.store/#organization',
  name: SITE_NAME,
  url: SITE_URL + '/',
  logo: `${SITE_URL}/images/logo.png`,
  email: MEGA_LINKS.email,
  foundingDate: '2012',
  founder: {
    '@type': 'Person',
    name: 'Guillaume Lessard',
    url: `${SITE_URL}/guillaume-lessard/`,
    identifier: '0009-0000-3465-3753',
  },
  location: {
    '@type': 'PostalAddress',
    addressLocality: 'Longueuil',
    addressRegion: 'QC',
    addressCountry: 'CA',
  },
  sameAs: [
    MEGA_LINKS.githubRepo,
    MEGA_LINKS.pypiRoot,
    MEGA_LINKS.bluesky,
    MEGA_LINKS.githubOrg,
    MEGA_LINKS.orcid,
    MEGA_LINKS.linkedin,
    MEGA_LINKS.legacyGithub,
  ],
};

const softwareNode = {
  '@type': 'SoftwareApplication',
  name: `QECTOR Mega v${MEGA_VERSION}`,
  description:
    'A proprietary Rust decoding engine for quantum error correction, used from Python: 65 classes and 83 functions. A correction is returned only if it reproduces the syndrome (0 unfaithful in 6.5 million test shots).',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Linux, macOS, Windows',
  programmingLanguage: 'Python, Rust',
  softwareVersion: MEGA_VERSION,
  datePublished: MEGA_RELEASE_DATE,
  url: SITE_URL + '/',
  downloadUrl: MEGA_LINKS.githubRelease,
  author: { '@type': 'Person', name: 'Guillaume Lessard', url: `${SITE_URL}/guillaume-lessard/` },
};

const techArticleNode = (headline: string, description: string) => ({
  '@type': 'TechArticle',
  headline,
  description,
  author: { '@type': 'Person', name: 'Guillaume Lessard' },
  publisher: { '@id': 'https://qector.store/#organization' },
});

const wrap = (inner: string) => `
<main id="prerendered" style="max-width:64rem;margin:0 auto;padding:7rem 1.5rem 4rem;font-family:Inter,system-ui,-apple-system,sans-serif;color:#e2e8f0;line-height:1.65;">
${inner}
</main>`;
const h1 = (text: string) => `<h1 style="font-size:2.25rem;font-weight:800;margin:0 0 1rem;color:#f1f5f9;">${text}</h1>`;
const h2 = (text: string) => `<h2 style="font-size:1.3rem;font-weight:700;margin:1.75rem 0 0.75rem;color:#69ecd0;">${text}</h2>`;
const p = (text: string) => `<p style="font-size:1.05rem;color:#b6c2d2;margin:0 0 1.25rem;">${text}</p>`;
const ul = (items: string[]) => `<ul style="margin:0 0 1.25rem;padding-left:1.25rem;color:#b6c2d2;">${items.map((i) => `<li style="margin-bottom:0.4rem;">${i}</li>`).join('')}</ul>`;
const pre = (code: string) => `<pre style="background:#0b1329;border:1px solid #1e2a45;border-radius:0.75rem;padding:1rem;font-family:'JetBrains Mono',monospace;font-size:0.85rem;color:#69ecd0;overflow-x:auto;margin:0 0 1.25rem;">${code}</pre>`;

const NAV_LINKS = [
  ['/', 'Home'],
  ['/decoder', `Mega v${MEGA_VERSION}`],
  ['/installer', 'Install'],
  ['/evidence', 'Evidence'],
  ['/docs', 'Docs'],
  ['/blog', 'Blog'],
  ['/pricing', 'Licensing & Contact'],
  ['/contact', 'Contact'],
];
const nav = () =>
  `<nav style="margin-top:2.5rem;padding-top:1.25rem;border-top:1px solid #1e2a45;font-size:0.9rem;">${NAV_LINKS.map(
    ([href, label]) => `<a href="${href}" style="color:#69ecd0;margin-right:1rem;text-decoration:none;">${label}</a>`,
  ).join('')}</nav>`;
const page = (inner: string) => wrap(inner + nav());

export const PRERENDER_ROUTES: PrerenderRoute[] = [
  {
    path: '/',
    alternates: [
      ['en', 'https://qector.store/'],
      ['fr', 'https://qector.store/fr/'],
      ['x-default', 'https://qector.store/'],
    ],
    title: `QECTOR Mega v${MEGA_VERSION} · Quantum error correction decoders for Python`,
    description:
      'A Rust decoding engine for quantum error correction, used from Python. A correction is returned only if it reproduces the syndrome: 0 unfaithful in 6.5 million test shots.',
    heading: `QECTOR Mega v${MEGA_VERSION}`,
    body: page(
      h1(`QECTOR Mega v${MEGA_VERSION}`) +
        p(
          `Proprietary Rust/Python QEC decoding engine (~272,000 lines Rust, ${MEGA_WHEELS_COUNT} prebuilt wheels for Linux, Windows, and macOS, 65 classes, 83 functions, 32-symbol frozen C ABI). Type-enforced residual faithfulness (0 unfaithful across 6.5M shots), 98/98 PyMatching parity (1.58x median speedup), 0.6 to 9.7 % fewer failures than ldpc 2.4.1 on the gross code under code-capacity noise, and 0/3.4M Tesla T4 GPU f64 discordances.`,
        ) +
        pre(INSTALL_CMD),
    ),
    jsonLdExtra: [{ '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/' }, softwareNode],
  },
  {
    path: '/fr',
    alternates: [
      ['en', 'https://qector.store/'],
      ['fr', 'https://qector.store/fr/'],
      ['x-default', 'https://qector.store/'],
    ],
    title: `QECTOR Mega v${MEGA_VERSION} · Décodeurs de correction d’erreurs quantiques pour Python`,
    description:
      'Un moteur de décodage en Rust pour la correction d’erreurs quantiques, utilisé depuis Python. Une correction n’est renvoyée que si elle reproduit le syndrome : 0 infidèle sur 6,5 millions de tirs.',
    heading: `QECTOR Mega v${MEGA_VERSION}`,
    body: page(
      h1(`QECTOR Mega v${MEGA_VERSION}`) +
        p('Moteur Rust/Python de correction d’erreurs quantiques (7 roues précompilées, 65 classes, 83 fonctions, fidélité H·c = s imposée en Rust, licences QM4 hors ligne via admin@qector.store).'),
    ),
  },
  {
    path: '/decoder',
    alternates: [
      ['en', 'https://qector.store/decoder/'],
      ['fr', 'https://qector.store/fr/decoder/'],
      ['x-default', 'https://qector.store/decoder/'],
    ],
    title: `The decoding engine · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'What QECTOR Mega v5.0.0 contains: matching, Union-Find, BP-OSD, soft output, streaming and GPU decoders in 65 classes, what each family is for, and the limits of the release.',
    heading: `QECTOR Mega v${MEGA_VERSION}`,
    body: page(
      h1(`QECTOR Mega v${MEGA_VERSION}`) +
        p(`65 classes (35 in keyless Community core, 30 gated across 12 capabilities), 83 functions, 32-symbol frozen C ABI, ${MEGA_WHEELS_COUNT} prebuilt wheels (Python ${MEGA_PYTHON_RANGE}).`),
    ),
    jsonLdExtra: [{ ...softwareNode, url: abs('/decoder') }],
  },
  {
    path: '/fr/decoder',
    alternates: [
      ['en', 'https://qector.store/decoder/'],
      ['fr', 'https://qector.store/fr/decoder/'],
      ['x-default', 'https://qector.store/decoder/'],
    ],
    title: `Le moteur de décodage · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Ce que contient QECTOR Mega v5.0.0 : appariement, Union-Find, BP-OSD, sortie souple, flux et GPU en 65 classes, l’usage de chaque famille et les limites de la version.',
    heading: `QECTOR Mega v${MEGA_VERSION}`,
    body: page(h1(`QECTOR Mega v${MEGA_VERSION}`) + p('65 classes, 83 fonctions, 7 roues binaires propriétaires, parité GPU f64 et licences QM4 hors ligne.')),
  },
  {
    path: '/pricing',
    alternates: [
      ['en', 'https://qector.store/pricing/'],
      ['fr', 'https://qector.store/fr/pricing/'],
      ['x-default', 'https://qector.store/pricing/'],
    ],
    title: `Licensing · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'How licensing works for QECTOR Mega v5.0.0: 35 classes run with no key, a signed offline token unlocks the rest, and terms are agreed by email at admin@qector.store.',
    heading: `QECTOR Mega v${MEGA_VERSION} · Commercial Licensing & Access`,
    body: page(
      h1(`QECTOR Mega v${MEGA_VERSION} · Commercial Licensing & Access`) +
        p(
          'Proprietary, closed-source compiled Rust/Python wheels for Linux, Windows, and macOS with published SHA256SUMS and verification scripts. Commercial, academic, evaluation, and OEM licences are issued directly via admin@qector.store with offline Ed25519 QM4 tokens.',
        ) +
        ul([
          `Primary contact: <a href="${MEGA_LINKS.licensingMailto}" style="color:#69ecd0;">admin@qector.store</a>`,
          `Download v${MEGA_VERSION} Wheels &amp; SHA256SUMS: <a href="${MEGA_LINKS.githubRelease}" style="color:#69ecd0;">GitHub Release v${MEGA_VERSION}</a>`,
          `White Paper: <a href="${MEGA_ZENODO_RECORDS[0].url}" style="color:#69ecd0;">doi:${MEGA_ZENODO_RECORDS[0].doi}</a>`,
          `78-Page Test Results Report: <a href="${MEGA_ZENODO_RECORDS[1].url}" style="color:#69ecd0;">doi:${MEGA_ZENODO_RECORDS[1].doi}</a>`,
        ]),
    ),
    jsonLdExtra: [
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  },
  {
    path: '/fr/pricing',
    alternates: [
      ['en', 'https://qector.store/pricing/'],
      ['fr', 'https://qector.store/fr/pricing/'],
      ['x-default', 'https://qector.store/pricing/'],
    ],
    title: `Licences · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Le fonctionnement des licences de QECTOR Mega v5.0.0 : 35 classes sans clé, un jeton signé vérifié hors ligne pour le reste, et des conditions convenues par courriel à admin@qector.store.',
    heading: `QECTOR Mega v${MEGA_VERSION} · Licences commerciales & Accès`,
    body: page(
      h1(`QECTOR Mega v${MEGA_VERSION} · Licences commerciales & Accès`) +
        p('Roues compilées propriétaires pour Linux, Windows et macOS. Toutes les licences commerciales, académiques et OEM sont délivrées directement via admin@qector.store.'),
    ),
    jsonLdExtra: [
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS_FR.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  },
  {
    path: '/evidence',
    title: `Evidence and reports · QECTOR Mega v${MEGA_VERSION}`,
    description:
      `Read the QECTOR Mega v${MEGA_VERSION} release tests, paired decoder benchmarks and NVIDIA Tesla T4 results, with links to the data and limits of each comparison.`,
    heading: `QECTOR Mega v${MEGA_VERSION} test results`,
    body: page(
      h1(`QECTOR Mega v${MEGA_VERSION} Evidence & Reports`) +
        ul(MEGA_ZENODO_RECORDS.map((r) => `<strong>${r.title}</strong>: <a href="${r.url}" style="color:#69ecd0;">doi:${r.doi}</a> (${r.date})`)),
    ),
    jsonLdExtra: [
      techArticleNode(
        `QECTOR Mega v${MEGA_VERSION} Evidence & Release Test Results`,
        'Five permanent Zenodo deposits and 78-page r6 verification report for QECTOR Mega v5.0.0.',
      ),
    ],
  },
  {
    path: '/installer',
    title: `Install QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Install qector-mega 5.0.0 with one pip command on Linux, Windows or macOS, check the result, verify the SHA-256 digest of the wheel, and fix the common installation errors.',
    heading: `Install QECTOR Mega v${MEGA_VERSION}`,
    body: page(h1(`Install QECTOR Mega v${MEGA_VERSION}`) + pre(INSTALL_CMD)),
  },
  {
    path: '/docs',
    title: `Documentation · QECTOR Mega v${MEGA_VERSION}`,
    description:
      `Install QECTOR Mega v${MEGA_VERSION}, run your first quantum error correction example and explore the Python API, decoder guides and release reports.`,
    heading: `QECTOR Mega v${MEGA_VERSION} documentation`,
    body: page(h1(`QECTOR Mega v${MEGA_VERSION} documentation`) + p('Manuals, Python API, tutorials and release reports.')),
  },
  {
    path: '/how-it-works',
    title: `How QECTOR Mega v${MEGA_VERSION} Works · Decode Path, Decoders and Limits`,
    description:
      'A plain-language guide to QECTOR Mega v5.0.0: the gate that checks every correction, how to choose a decoder, the eight typed errors, the stated limits and a glossary.',
    heading: 'What happens between a syndrome and a correction.',
    body: page(
      h1('What happens between a syndrome and a correction.') +
        p('A correction is returned only when it reproduces the syndrome; every other outcome is a typed error. This page explains the decode path, how to choose a decoder, the typed errors, the stated limits and the terms used on this site.'),
    ),
  },
  {
    path: '/manual',
    title: `User manual · QECTOR Mega v${MEGA_VERSION}`,
    description:
      `Use the QECTOR Mega v${MEGA_VERSION} Python API to prepare syndromes, decode batches, handle errors and interpret soft output. Includes the complete PDF manual.`,
    heading: `QECTOR Mega v${MEGA_VERSION} user manual`,
    body: page(h1(`QECTOR Mega v${MEGA_VERSION} User Manual`) + p('Web companion to DOI 10.5281/zenodo.25175013.')),
  },
  {
    path: '/technical-reference',
    title: `Technical reference and API index · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Six entry points, the environment variables, and a searchable index of the 159 public names in the qector-mega 5.0.0 wheels.',
    heading: 'Technical Reference',
    body: page(h1('Technical Reference') + p('159 public entries extracted from qector_mega 5.0.0 type stubs.')),
  },
  {
    path: '/getting-started',
    title: `Getting started · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'A 15-minute tutorial for QECTOR Mega v5.0.0 in five runnable scripts, each shown with the output it printed. No licence key is needed.',
    heading: 'Getting Started',
    body: page(h1('Getting Started') + p('Five runnable steps for qector_mega 5.0.0.')),
  },
  {
    path: '/compare',
    title: `QECTOR Mega v${MEGA_VERSION} compared with PyMatching, ldpc and fusion-blossom`,
    description:
      'QECTOR Mega v5.0.0 next to PyMatching 2.4.0, ldpc 2.4.1 and fusion-blossom: results on identical shots, where each library is the better choice, and the limits of the comparison.',
    heading: `How QECTOR Mega v${MEGA_VERSION} Compares`,
    body: page(h1(`How QECTOR Mega v${MEGA_VERSION} Compares`) + p('Candid r6 comparison against PyMatching 2.4.0, ldpc 2.4.1, and fusion-blossom.')),
  },
  {
    path: '/commercial',
    title: `Commercial and OEM licensing · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Using QECTOR Mega v5.0.0 in a business, in a hosted service or inside a product: the kinds of agreement, the records to review first, and what to send to admin@qector.store.',
    heading: 'Enterprise & OEM Licensing',
    body: page(h1('Enterprise & OEM Licensing') + p('Direct commercial, SaaS, and 32-symbol frozen C ABI OEM licensing via admin@qector.store.')),
  },
  {
    path: '/license',
    alternates: [
      ['en', 'https://qector.store/license/'],
      ['fr', 'https://qector.store/fr/license/'],
      ['x-default', 'https://qector.store/license/'],
    ],
    title: `Licence overview · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'What the QECTOR Mega v5.0.0 licence is: proprietary compiled wheels, what a key does and does not grant, where the key is read from, and the archived terms of the v3 line.',
    heading: `QECTOR Mega v${MEGA_VERSION} License`,
    body: page(h1(`QECTOR Mega v${MEGA_VERSION} License`) + p('Proprietary closed-source wheels-only licensing via admin@qector.store; legacy v3 archive retained below.')),
  },
  {
    path: '/fr/license',
    alternates: [
      ['en', 'https://qector.store/license/'],
      ['fr', 'https://qector.store/fr/license/'],
      ['x-default', 'https://qector.store/license/'],
    ],
    title: `Licence · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'La licence de QECTOR Mega v5.0.0 : des roues compilées propriétaires, ce qu’une clé accorde ou non, où la clé est lue, et les conditions archivées de la série v3.',
    heading: `Licence QECTOR Mega v${MEGA_VERSION}`,
    body: page(h1(`Licence QECTOR Mega v${MEGA_VERSION}`) + p('Logiciel propriétaire en roues binaires, licences directes via admin@qector.store.')),
  },
  ...LEGAL_DOCS.map(legalRoute),
  {
    path: '/about',
    title: `About QECTOR Mega v${MEGA_VERSION}`,
    description:
      `Guillaume Lessard builds QECTOR Mega v${MEGA_VERSION}, a proprietary quantum error correction library for Python and Rust. Explore its design and release history.`,
    heading: `About QECTOR Mega v${MEGA_VERSION}`,
    body: page(h1(`About QECTOR Mega v${MEGA_VERSION}`) + p(`Built by Guillaume Lessard / iD01t Productions. Flagship release: QECTOR Mega v${MEGA_VERSION} (${MEGA_RELEASE_DATE}).`)),
  },
  {
    path: '/guillaume-lessard',
    title: 'Guillaume Lessard · Founder of QECTOR',
    description:
      'Guillaume Lessard (ORCID 0009-0000-3465-3753) is the author of QECTOR Mega, a Rust decoding engine for quantum error correction. Published records and contact details.',
    heading: 'Guillaume Lessard',
    body: page(h1('Guillaume Lessard') + p('Founder and lead engineer of QECTOR / iD01t Productions, Longueuil, Québec. ORCID 0009-0000-3465-3753.')),
    jsonLdExtra: [
      {
        '@type': 'Person',
        '@id': 'https://qector.store/guillaume-lessard#person',
        name: 'Guillaume Lessard',
        identifier: '0009-0000-3465-3753',
        jobTitle: 'Founder and Lead Engineer, QECTOR',
        image: 'https://qector.store/images/guillaume-lessard.jpg',
        url: 'https://qector.store/guillaume-lessard/',
        email: MEGA_LINKS.email,
        address: { '@type': 'PostalAddress', addressLocality: 'Longueuil', addressRegion: 'QC', addressCountry: 'CA' },
        worksFor: { '@type': 'Organization', name: 'iD01t Productions', foundingDate: '2012' },
        sameAs: [MEGA_LINKS.orcid, MEGA_LINKS.githubAuthor, MEGA_LINKS.githubRepo, MEGA_LINKS.pypiRoot, MEGA_LINKS.bluesky, MEGA_LINKS.linkedin],
      },
    ],
  },
  {
    path: '/changelog',
    title: `Changelog · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'What changed in each release: QECTOR Mega v5.0.0, published on 2026-12-15, and the archived releases of QECTOR Decoder v3.',
    heading: 'Changelog',
    body: page(h1('Changelog') + h2(`QECTOR Mega v${MEGA_VERSION} (${MEGA_RELEASE_DATE})`) + p('7 prebuilt wheels, 5 Zenodo DOIs, r6 verification.')),
  },
  {
    path: '/contact',
    title: 'Contact · QECTOR',
    description:
      'Write to admin@qector.store about licences, evaluation tokens, embedding rights or technical questions. The engineer who wrote the code answers, usually within one business day.',
    heading: 'Contact QECTOR',
    body: page(h1('Contact QECTOR') + p(`Direct engineering & commercial licensing contact: ${MEGA_LINKS.email}`)),
  },
  {
    path: '/security',
    title: `Security and provenance · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'How to verify what you install: SHA-256 digests for the seven wheels, signed provenance for the Linux builds, offline licence checks, no telemetry, and how to report a vulnerability.',
    heading: 'Security & Provenance',
    body: page(h1('Security & Provenance') + p('Zero telemetry, offline QM4 Ed25519 verification, 7-wheel SHA256SUMS, CycloneDX SBOMs.')),
  },
  {
    path: '/status',
    title: `Status · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Live checks of the qector-mega package on PyPI and of this site. The installed library works offline and depends on none of them.',
    heading: 'Service Status',
    body: page(h1('Service Status') + p('Live PyPI and static metadata checks. Installed software runs 100% offline.')),
  },
  {
    path: '/use-cases',
    title: `Use cases · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'Six jobs and the decoder for each: surface-code sweeps, qLDPC codes, post-selection, streaming, GPU batches and embedding, with the measured result and one limit to know first.',
    heading: 'Use Cases',
    body: page(h1('Use Cases') + p('Surface codes, qLDPC Gross codes, soft-output post-selection, streaming/FPGA, and 32-symbol C ABI OEM.')),
  },
  {
    path: '/mcp-server',
    title: `MCP and gRPC servers · QECTOR Mega v${MEGA_VERSION}`,
    description:
      'The MCP server with 13 tools and the gRPC service built into QECTOR Mega v5.0.0: how to start them, which tools answer without a licence, and what to know before exposing one.',
    heading: 'Native MCP & gRPC Servers',
    body: page(h1('Native MCP & gRPC Servers') + p('Built-in 13-tool MCP stdio server and gRPC decode service inside qector_mega 5.0.0.')),
  },
  {
    path: '/workbench',
    title: `QECTOR Workbench GUI (v${WORKBENCH_RELEASES.windows.version} · Targets Legacy v3) · QECTOR`,
    description:
      'QECTOR Workbench v1.0.7 portable desktop GUI for Windows x64 and Linux x64 with an 85-tool MCP server and bundled qector-decoder-v3 1.0.0 backend.',
    heading: 'QECTOR Workbench',
    body: page(h1('QECTOR Workbench') + p('Portable desktop GUI (v1.0.7) targeting legacy qector-decoder-v3 1.0.0.')),
  },
  {
    path: '/claude-plugin',
    title: `QECTOR Claude Plugin (v${CLAUDE_PLUGIN_RELEASE.version} · Targets Legacy v3) · QECTOR`,
    description:
      'Official QECTOR Claude Code and Claude Desktop plugin v2.0.2: air-gapped qector-secure MCP server (12 schema-validated tools), 28 skills, and 5 agents targeting qector-decoder-v3 1.0.1.',
    heading: 'QECTOR Claude Plugin',
    body: page(h1('QECTOR Claude Plugin') + p('Claude Code & Desktop plugin v2.0.2 targeting legacy qector-decoder-v3 1.0.1.')),
  },
  {
    path: '/success',
    title: 'Licensing Confirmation · QECTOR',
    description: 'Confirmation and support instructions for QECTOR licences.',
    noindex: true,
    heading: 'Thank You',
    body: page(h1('Thank You') + p('For QECTOR Mega v5.0.0 licensing or legacy v3 order support, contact admin@qector.store.')),
  },
  {
    path: '/blog',
    title: 'Field notes on quantum error correction · QECTOR',
    description:
      `${blogPosts.length} articles on decoding quantum error correction codes, in reading order, from a first parity check to the tests behind the release. Examples run on QECTOR Mega v${MEGA_VERSION}.`,
    heading: 'QEC Field Notes',
    body: page(h1('QEC Field Notes') + blogPosts.map((post) => `<a href="/blog/${post.id}">${post.title}</a>`).join('<br/>')),
    jsonLdExtra: [
      {
        '@type': 'Blog',
        name: 'QECTOR Blog',
        url: SITE_URL + '/blog/',
        description: `${blogPosts.length} articles on decoding quantum error correction codes, with examples run on QECTOR Mega v${MEGA_VERSION}.`,
        blogPost: blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: OG_IMAGE,
          url: abs(`/blog/${post.id}`),
          author: { '@type': 'Person', name: 'Guillaume Lessard', url: `${SITE_URL}/guillaume-lessard/` },
        })),
      },
    ],
  },
  ...blogPosts.map((post) => ({
    path: `/blog/${post.id}`,
    title: `${post.title} · QECTOR Blog`,
    description: post.description,
    heading: post.title,
    sourceFile: `public/blog/${post.filename}`,
    published: post.date,
    body: page(h1(post.title) + p(post.description)),
    jsonLdExtra: [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        author: { '@type': 'Person', name: 'Guillaume Lessard', url: `${SITE_URL}/guillaume-lessard/` },
        publisher: { '@id': 'https://qector.store/#organization' },
        image: OG_IMAGE,
        url: abs(`/blog/${post.id}`),
        mainEntityOfPage: abs(`/blog/${post.id}`),
        isPartOf: { '@type': 'Blog', name: 'QECTOR Blog', url: SITE_URL + '/blog/' },
      },
    ],
  })),
];

export const PRERENDER_ROUTE_MAP: Record<string, PrerenderRoute> = Object.fromEntries(
  PRERENDER_ROUTES.map((r) => [r.path, r]),
);

export function buildJsonLdGraph(route: PrerenderRoute): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${abs(route.path)}#webpage`,
      url: abs(route.path),
      name: route.title,
      description: route.description,
      inLanguage: route.path === '/fr' || route.path.startsWith('/fr/') ? 'fr' : 'en',
      isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/' },
    },
  ];

  if (route.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: route.heading, item: abs(route.path) },
      ],
    });
  }

  if (!route.jsonLdExtra?.some((n) => n['@type'] === 'Organization')) {
    graph.push(organizationNode);
  }

  if (route.jsonLdExtra) graph.push(...route.jsonLdExtra);

  return { '@context': 'https://schema.org', '@graph': graph };
}
