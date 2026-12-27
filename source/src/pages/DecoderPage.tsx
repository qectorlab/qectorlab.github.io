import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import RelatedArticles from '../components/RelatedArticles';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import DecodePath from '../components/DecodePath';
import DecoderChooser from '../components/DecoderChooser';
import MetricsBand from '../components/MetricsBand';
import type { Metric } from '../components/MetricsBand';
import CodeBlock from '../components/CodeBlock';
import {
  MEGA_EVIDENCE_METRICS,
  MEGA_INSTALL_SPEC,
  MEGA_PYTHON_RANGE,
  MEGA_PYTHON_RANGE_FR,
  MEGA_VERSION,
  MEGA_WHEELS_COUNT,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { ArrowRight, Download, Mail } from 'lucide-react';

// Figures: white paper (doi:10.5281/zenodo.25178874) and release test results
// (doi:10.5281/zenodo.25176184). Capabilities: user manual, section 8 and Appendix C.

// Same figures as MEGA_EVIDENCE_METRICS (lib/releases.ts), in French.
const METRICS_FR: Metric[] = [
  { label: 'Réponses refusées par le contrôle', value: '0 / 6,5 M', sublabel: 'Corrections infidèles sur 6,5 millions de tirs décodés' },
  { label: 'Face à PyMatching 2.4.0', value: '1,58×', sublabel: 'Temps médian par tir plus court, mêmes tirs en échec' },
  { label: 'Face à ldpc 2.4.1', value: '0,6 à 9,7 %', sublabel: 'D’échecs en moins sur le code gross [[144, 12, 12]], bruit code-capacity' },
  { label: 'GPU face au CPU', value: '0 / 3,4 M', sublabel: 'Tirs où les deux ont rendu des corrections différentes' },
];

interface Family {
  classes: string;
  capability: { en: string; fr: string };
  title: { en: string; fr: string };
  text: { en: string; fr: string };
  /** "measured" for a result of the release tests, "know" for a limit to read first. */
  kind: 'measured' | 'know';
  fact: { en: string; fr: string };
}

const NO_KEY = { en: 'core, no key', fr: 'core, sans clé' };

const CORE_FAMILIES: Family[] = [
  {
    classes: 'SparseBlossomDecoder, BlossomDecoder',
    capability: NO_KEY,
    title: { en: 'Exact matching for surface codes', fr: 'Appariement exact pour les codes de surface' },
    text: {
      en: 'Finds a minimum-weight correction on a detector graph, the standard method for surface codes. In the release tests it fails exactly the shots PyMatching 2.4.0 fails, at 98 of 98 points from distance 3 to 99.',
      fr: 'Trouve une correction de poids minimal sur un graphe de détecteurs : la méthode de référence pour les codes de surface. Aux essais, il échoue exactement sur les tirs où PyMatching 2.4.0 échoue, aux 98 points, de la distance 3 à 99.',
    },
    kind: 'measured',
    fact: {
      en: 'Median time per shot 1.08 to 8.94 times lower than PyMatching (median 1.58).',
      fr: 'Temps médian par tir 1,08 à 8,94 fois plus court que PyMatching (médiane 1,58).',
    },
  },
  {
    classes: 'DemDecoder',
    capability: NO_KEY,
    title: { en: 'Straight from a Stim error model', fr: 'Directement depuis un modèle d’erreurs Stim' },
    text: {
      en: 'Reads the detector error model that Stim prints and builds the decoder from it. With enable_correlations=True it uses the link between X-type and Z-type checks, which plain matching ignores.',
      fr: 'Lit le modèle d’erreurs de détecteurs que Stim produit et construit le décodeur. Avec enable_correlations=True, il exploite le lien entre les contrôles de type X et de type Z, que l’appariement simple ignore.',
    },
    kind: 'measured',
    fact: {
      en: '7 failures in 100,000 shots at d = 21, p = 0.5 %, against 108 for plain matching. Tied with PyMatching’s correlated mode.',
      fr: '7 échecs sur 100 000 tirs à d = 21, p = 0,5 %, contre 108 pour l’appariement simple. À égalité avec le mode corrélé de PyMatching.',
    },
  },
  {
    classes: 'BPOSDDecoder, BpLsdDecoder',
    capability: { en: 'core to order 4, then qldpc_advanced', fr: 'core jusqu’à l’ordre 4, puis qldpc_advanced' },
    title: { en: 'Codes that matching cannot handle', fr: 'Les codes hors de portée de l’appariement' },
    text: {
      en: 'For qLDPC codes, where one error can trip more than two checks. Belief propagation proposes an answer, then OSD or LSD completes it, so a correction comes back whenever one exists.',
      fr: 'Pour les codes qLDPC, où une erreur peut déclencher plus de deux contrôles. La propagation de croyances propose une réponse, puis OSD ou LSD la complète : une correction est renvoyée dès qu’il en existe une.',
    },
    kind: 'measured',
    fact: {
      en: 'Fewer failures than ldpc 2.4.1 in 12 of 12 comparisons on the [[144, 12, 12]] gross code.',
      fr: 'Moins d’échecs que ldpc 2.4.1 dans 12 comparaisons sur 12, sur le code gross [[144, 12, 12]].',
    },
  },
  {
    classes: 'SoftOutputDecoder',
    capability: NO_KEY,
    title: { en: 'A confidence score with each answer', fr: 'Un score de confiance avec chaque réponse' },
    text: {
      en: 'Returns the matching correction and its complementary gap: how much heavier the best correction of the opposite logical class is. Discard the low-gap shots to keep the confident ones.',
      fr: 'Renvoie la correction par appariement et son écart complémentaire : le surpoids de la meilleure correction de la classe logique opposée. Écartez les tirs à faible écart pour garder les plus sûrs.',
    },
    kind: 'measured',
    fact: {
      en: 'At d = 11, p = 0.3 %, discarding 1 % of shots lowers the logical error rate from 2.5e-4 to 5e-6.',
      fr: 'À d = 11, p = 0,3 %, écarter 1 % des tirs fait passer le taux d’erreur logique de 2,5e-4 à 5e-6.',
    },
  },
  {
    classes: 'UnionFindDecoder, FastUnionFindDecoder, BatchDecoder',
    capability: NO_KEY,
    title: { en: 'Fast and simple, in batches', fr: 'Rapide et simple, par lots' },
    text: {
      en: 'Union-Find grows clusters around the checks that fired and peels a correction out of them. It is approximate but quick. The batch classes spread shots over a thread pool, and the result does not depend on the number of threads.',
      fr: 'Union-Find fait croître des amas autour des contrôles déclenchés, puis en extrait une correction. La méthode est approchée mais rapide. Les classes par lots répartissent les tirs sur plusieurs fils d’exécution, et le résultat ne dépend pas de leur nombre.',
    },
    kind: 'know',
    fact: {
      en: 'On full circuit-level models it runs at 0.01 to 0.27 times PyMatching’s speed. Use sparse blossom there.',
      fr: 'Sur des modèles complets de bruit de circuit, il tourne à 0,01 à 0,27 fois la vitesse de PyMatching. Préférez sparse blossom dans ce cas.',
    },
  },
  {
    classes: 'CUDABpOsdDecoder, CUDABatchDecoder',
    capability: { en: 'gpu, Linux wheels', fr: 'gpu, roues Linux' },
    title: { en: 'The same answers on a GPU', fr: 'Les mêmes réponses sur GPU' },
    text: {
      en: 'The CUDA decoders run BP-OSD and Union-Find on an NVIDIA GPU. They are built to return the corrections the CPU decoders return, so moving a workload to the GPU does not change its results.',
      fr: 'Les décodeurs CUDA exécutent BP-OSD et Union-Find sur un GPU NVIDIA. Ils sont conçus pour rendre les corrections que rendent les décodeurs CPU : passer une charge sur GPU ne change pas ses résultats.',
    },
    kind: 'measured',
    fact: {
      en: '0 differing shots in 3.4 million on one Tesla T4. Slower than eight CPU threads at 3 of 6 measured points.',
      fr: '0 tir divergent sur 3,4 millions, sur une Tesla T4. Plus lents que huit fils CPU à 3 des 6 points mesurés.',
    },
  },
];

const TOKEN_FAMILIES: Family[] = [
  {
    classes: 'StreamingDecoder, SlidingWindowDecoder, SpaceTimeDecoder, MultiBlockTick',
    capability: { en: 'streaming_realtime', fr: 'streaming_realtime' },
    title: { en: 'Decode rounds as they arrive', fr: 'Décoder les rondes à mesure qu’elles arrivent' },
    text: {
      en: 'Windowed decoders commit the early part of a correction and carry the rest forward, instead of waiting for the whole history.',
      fr: 'Les décodeurs à fenêtre valident le début d’une correction et reportent le reste, au lieu d’attendre tout l’historique.',
    },
    kind: 'measured',
    fact: {
      en: '−6 to +13 failures per 10,000 shots against matching on the full history.',
      fr: '−6 à +13 échecs par 10 000 tirs face à l’appariement sur tout l’historique.',
    },
  },
  {
    classes: 'RelayBpDecoder, TensorNetworkDecoder, BeamSearchDecoder',
    capability: { en: 'qldpc_advanced', fr: 'qldpc_advanced' },
    title: { en: 'Deeper searches for qLDPC and small codes', fr: 'Recherches plus poussées, qLDPC et petits codes' },
    text: {
      en: 'Relay-BP, beam search, and a tensor-network decoder that matched exhaustive maximum-likelihood decoding on the L = 3 toric code, outside equal-weight ties.',
      fr: 'Relay-BP, recherche en faisceau et un décodeur par réseau de tenseurs qui a égalé le décodage exhaustif à maximum de vraisemblance sur le code torique L = 3, hors égalités de poids.',
    },
    kind: 'know',
    fact: {
      en: 'Beam search does poorly on qLDPC codes. Start with BP-OSD.',
      fr: 'La recherche en faisceau réussit mal sur les codes qLDPC. Commencez par BP-OSD.',
    },
  },
  {
    classes: 'IonQSuperionDecoder, PasqalDecoder, FpgaHost, run_mcp_server',
    capability: { en: 'vendor_ionq, vendor_pasqal, fpga, servers, ml', fr: 'vendor_ionq, vendor_pasqal, fpga, servers, ml' },
    title: { en: 'Hardware presets, servers and experiments', fr: 'Préréglages matériels, serveurs et essais' },
    text: {
      en: 'Presets for trapped-ion and neutral-atom hardware, the MCP and gRPC servers, the FPGA host interface, and experimental decoders that learn.',
      fr: 'Préréglages pour ions piégés et atomes neutres, serveurs MCP et gRPC, interface hôte FPGA et décodeurs à apprentissage expérimentaux.',
    },
    kind: 'know',
    fact: {
      en: 'The presets are not calibrated on a device, and no trained weights are included.',
      fr: 'Les préréglages ne sont pas calibrés sur un appareil, et aucun poids entraîné n’est fourni.',
    },
  },
];

const LIMITS = {
  en: [
    'No threshold value is claimed for any decoder.',
    'Every figure comes from one host: an Intel Xeon at 2.00 GHz with one NVIDIA Tesla T4. No outside group has reproduced them yet.',
    'Building a matching decoder from a large model is slower than in PyMatching: 5.5 to 8.4 times at d ≥ 59, with 4.1 to 4.4 times the peak memory at d = 21 to 51.',
    'Union-Find is slow on full circuit-level models: 0.01 to 0.27 times PyMatching’s speed.',
    'The complementary gap ranks shots but is not a calibrated probability: between 4 and 14 nats, the observed failure rate was 1.4 to 7.6 times the predicted one.',
    'The first stage of HybridCascadeDecoder accepts almost no shots at d ≥ 7, and beam search does poorly on qLDPC codes.',
    'The IonQ and Pasqal presets are not calibrated on a device. The learned decoders are experimental and ship without trained weights.',
  ],
  fr: [
    'Aucune valeur de seuil n’est avancée, pour aucun décodeur.',
    'Tous les chiffres viennent d’une seule machine : un Intel Xeon à 2,00 GHz avec une NVIDIA Tesla T4. Aucun groupe extérieur ne les a encore reproduits.',
    'Construire un décodeur par appariement à partir d’un grand modèle est plus lent qu’avec PyMatching : 5,5 à 8,4 fois à d ≥ 59, avec 4,1 à 4,4 fois la mémoire de pointe à d = 21 à 51.',
    'Union-Find est lent sur les modèles complets de bruit de circuit : 0,01 à 0,27 fois la vitesse de PyMatching.',
    'L’écart complémentaire classe les tirs, mais ce n’est pas une probabilité calibrée : entre 4 et 14 nats, le taux d’échec observé valait 1,4 à 7,6 fois le taux prédit.',
    'Le premier étage de HybridCascadeDecoder n’accepte presque aucun tir à d ≥ 7, et la recherche en faisceau réussit mal sur les codes qLDPC.',
    'Les préréglages IonQ et Pasqal ne sont pas calibrés sur un appareil. Les décodeurs à apprentissage sont expérimentaux et livrés sans poids entraînés.',
  ],
};

function FamilyCard({ family, fr }: { family: Family; fr: boolean }) {
  const lang = fr ? 'fr' : 'en';
  const label = family.kind === 'measured' ? (fr ? 'Mesuré' : 'Measured') : fr ? 'À savoir' : 'Know first';
  return (
    <article className="concept family">
      <span className="family__classes">{family.classes}</span>
      <h3>{family.title[lang]}</h3>
      <p>{family.text[lang]}</p>
      <dl className="family__facts">
        <div>
          <dt className={family.kind === 'know' ? 'family__know' : undefined}>{label}</dt>
          <dd>{family.fact[lang]}</dd>
        </div>
        <div>
          <dt>{fr ? 'Capacité' : 'Capability'}</dt>
          <dd>
            <code>{family.capability[lang]}</code>
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function DecoderPage({ fr = false }: { fr?: boolean }) {
  const t = (en: string, french: string) => (fr ? french : en);
  const lang = fr ? 'fr' : 'en';
  const python = fr ? MEGA_PYTHON_RANGE_FR : MEGA_PYTHON_RANGE;
  const [whitePaper, testReport, manual] = MEGA_ZENODO_RECORDS;

  const specs: { item: string; details: ReactNode }[] = [
    {
      item: t('Written in', 'Écrit en'),
      details: fr ? (
        <>
          Environ 272 000 lignes de Rust, avec des liaisons Python (<code>import qector_mega</code>) et une interface C
          de 32 symboles, figée pour toute la série 5.x.
        </>
      ) : (
        <>
          About 272,000 lines of Rust, with Python bindings (<code>import qector_mega</code>) and a C interface of 32
          symbols, frozen across 5.x.
        </>
      ),
    },
    {
      item: t('Public names', 'Noms publics'),
      details: t(
        '65 classes, 35 of them usable with no key; 11 exception types; 83 functions.',
        '65 classes, dont 35 utilisables sans clé; 11 types d’exceptions; 83 fonctions.',
      ),
    },
    {
      item: t('Wheels', 'Roues'),
      details: t(
        `${MEGA_WHEELS_COUNT} compiled wheels and no source distribution: five for Linux x86_64 with every feature, one for Windows x64 and one for macOS on Apple silicon with the CPU decoders.`,
        `${MEGA_WHEELS_COUNT} roues compilées, sans distribution source : cinq pour Linux x86_64 avec toutes les fonctions, une pour Windows x64 et une pour macOS sur puce Apple avec les décodeurs CPU.`,
      ),
    },
    {
      item: t('Requires', 'Prérequis'),
      details: fr ? (
        <>
          CPython {python} et NumPy 1.24 ou plus récent. Les syndromes sont des tableaux <code>uint8</code>.
        </>
      ) : (
        <>
          CPython {python} and NumPy 1.24 or later. Syndromes are <code>uint8</code> arrays.
        </>
      ),
    },
    {
      item: t('Works with', 'Fonctionne avec'),
      details: fr ? (
        <>
          Les modèles d’erreurs de détecteurs de Stim, sinter (8 noms de décodeurs fournis par{' '}
          <code>qector_decoders()</code>), Qiskit, un serveur MCP de 13 outils et gRPC.
        </>
      ) : (
        <>
          Stim detector error models, sinter (8 decoder names from <code>qector_decoders()</code>), Qiskit, an MCP
          server with 13 tools, and gRPC.
        </>
      ),
    },
    {
      item: t('Licence', 'Licence'),
      details: fr ? (
        <>
          Propriétaire (<code>LicenseRef-Qector-Proprietary</code>). Les clés sont des jetons <code>QM4..</code>{' '}
          vérifiés hors ligne par Ed25519. La bibliothèque n’envoie aucune télémétrie et ne contacte aucun serveur de
          licences.
        </>
      ) : (
        <>
          Proprietary (<code>LicenseRef-Qector-Proprietary</code>). Keys are <code>QM4..</code> tokens verified offline
          with Ed25519. The library sends no telemetry and contacts no licence server.
        </>
      ),
    },
    {
      item: t('Documents', 'Documents'),
      details: (
        <>
          <a href={whitePaper.url} target="_blank" rel="noopener noreferrer" className="link-accent">
            {t('White paper, 29 pages', 'Livre blanc, 29 pages')}
          </a>
          {' · '}
          <a href={manual.url} target="_blank" rel="noopener noreferrer" className="link-accent">
            {t('User manual, 52 pages', 'Manuel d’utilisation, 52 pages')}
          </a>
          {' · '}
          <a href={testReport.url} target="_blank" rel="noopener noreferrer" className="link-accent">
            {t('Test results, 78 pages', 'Résultats d’essais, 78 pages')}
          </a>
          {fr ? ' (en anglais)' : ''}
        </>
      ),
    },
  ];

  return (
    <>
      <PageHero
        narrow
        eyebrow={t(`The engine · qector_mega ${MEGA_VERSION}`, `Le moteur · qector_mega ${MEGA_VERSION}`)}
        title={t('One engine, 65 classes, one rule.', 'Un moteur, 65 classes, une règle.')}
        lead={t(
          'QECTOR Mega is a library of decoders for quantum error correction, written in Rust and used from Python. It covers matching, Union-Find, BP-OSD and BP+LSD, soft output, streaming and GPU batches. Every decoder returns a correction only when it reproduces the syndrome; otherwise the call raises a typed error.',
          'QECTOR Mega est une bibliothèque de décodeurs pour la correction d’erreurs quantiques, écrite en Rust et utilisée depuis Python. Elle couvre l’appariement, Union-Find, BP-OSD et BP+LSD, la sortie souple, le décodage en flux et les lots sur GPU. Chaque décodeur ne renvoie une correction que si elle reproduit le syndrome; sinon, l’appel lève une erreur typée.',
        )}
        actions={
          <>
            <Link to="/installer" className="btn-cyan text-sm">
              <Download size={16} aria-hidden="true" />
              {t(`Install ${MEGA_VERSION}`, `Installer la version ${MEGA_VERSION}`)}
            </Link>
            <Link to="/getting-started" className="btn-outline text-sm">
              {t('Run the tutorial', 'Suivre le tutoriel (en anglais)')}
            </Link>
            <Link to={fr ? '/fr/pricing' : '/pricing'} className="btn-outline text-sm">
              <Mail size={15} aria-hidden="true" />
              {t('Licensing', 'Licences')}
            </Link>
          </>
        }
        facts={[
          { label: t('Classes', 'Classes'), value: t('65, of which 35 need no key', '65, dont 35 sans clé') },
          { label: t('Platforms', 'Plateformes'), value: 'Linux, Windows, macOS' },
          { label: 'Python', value: `CPython ${python}` },
          { label: t('Rule', 'Règle'), value: t('H·c = s, or a typed error', 'H·c = s, ou une erreur typée') },
        ]}
      />

      <MetricsBand
        metrics={fr ? METRICS_FR : MEGA_EVIDENCE_METRICS}
        heading={t('Measured on release build r6', 'Mesuré sur la version r6')}
        narrow
        className="pb-6"
      />

      {/* 01 · Decode path */}
      <section className="section-feature section-padding" aria-labelledby="decoder-path">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-path"
            index="01"
            eyebrow={t('How a decode runs', 'Déroulement d’un décodage')}
            heading={t('One gate between every decoder and your code.', 'Une seule porte entre chaque décodeur et votre code.')}
            description={t(
              'Every decoder writes its proposal into a buffer it cannot return. Only the gate turns that buffer into a correction, and only when it reproduces the syndrome.',
              'Chaque décodeur écrit sa proposition dans un tampon qu’il ne peut pas renvoyer. Seule la porte en fait une correction, et seulement si elle reproduit le syndrome.',
            )}
          />
          <DecodePath fr={fr} />
        </div>
      </section>

      {/* 02 · Chooser */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="decoder-choose">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-choose"
            index="02"
            eyebrow={t('Choose a decoder', 'Choisir un décodeur')}
            heading={t('Start from what you are decoding.', 'Partez de ce que vous décodez.')}
            description={t(
              'Pick your input to see the decoder to try first, what is proved about it, and what the release tests measured.',
              'Choisissez votre entrée pour voir le décodeur à essayer en premier, ce qui est démontré à son sujet et ce que les essais ont mesuré.',
            )}
          />
          <DecoderChooser fr={fr} />
          <p className="mt-6 text-sm text-slate-400">
            {t('Every family, with its guarantee and its licence capability, is listed in ', 'Chaque famille, avec sa garantie et sa capacité de licence, figure dans ')}
            <Link to="/how-it-works#decoders" className="link-accent">
              {t('How it works', 'Fonctionnement (en anglais)')}
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 03 · Families */}
      <section className="section-feature section-padding" aria-labelledby="decoder-families">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-families"
            index="03"
            eyebrow={t('Decoder families', 'Familles de décodeurs')}
            heading={t('What each family is for.', 'À quoi sert chaque famille.')}
            description={t(
              'Six families cover most work. Each card says what the family does, one result or limit from the release tests, and the licence capability it needs.',
              'Six familles couvrent l’essentiel. Chaque fiche dit ce que fait la famille, donne un résultat ou une limite tirés des essais, et la capacité de licence requise.',
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CORE_FAMILIES.map((family) => (
              <FamilyCard key={family.classes} family={family} fr={fr} />
            ))}
          </div>

          <h3 className="sub-head mt-12">{t('Three more, each behind a licence token', 'Trois autres, chacune derrière un jeton de licence')}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {TOKEN_FAMILIES.map((family) => (
              <FamilyCard key={family.classes} family={family} fr={fr} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 · What you install */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="decoder-specs">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-specs"
            index="04"
            eyebrow={t('Specifications', 'Caractéristiques')}
            heading={t('What you install.', 'Ce que vous installez.')}
            description={t(
              'One pip command installs a compiled wheel. No compiler, no account and no licence key are needed for the core.',
              'Une seule commande pip installe une roue compilée. Le cœur ne demande ni compilateur, ni compte, ni clé de licence.',
            )}
          />
          <CodeBlock code={`pip install ${MEGA_INSTALL_SPEC}`} language="bash" />
          <div
            className="data-table data-table--stack mt-5"
            tabIndex={0}
            role="region"
            aria-label={t(`Specifications of QECTOR Mega ${MEGA_VERSION}`, `Caractéristiques de QECTOR Mega ${MEGA_VERSION}`)}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">{t('Item', 'Élément')}</th>
                  <th scope="col">{t('Details', 'Détails')}</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((spec) => (
                  <tr key={spec.item}>
                    <th scope="row">{spec.item}</th>
                    <td data-label={t('Details', 'Détails')}>{spec.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 05 · Limits */}
      <section className="section-feature section-padding pb-20" aria-labelledby="decoder-limits">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-limits"
            index="05"
            eyebrow={t('Stated limits', 'Limites déclarées')}
            heading={t('What version 5.0.0 does not claim.', 'Ce que la version 5.0.0 n’affirme pas.')}
            description={t(
              'These limits are published in the white paper and the test results, next to the figures above.',
              'Ces limites sont publiées dans le livre blanc et les résultats d’essais, à côté des chiffres ci-dessus.',
            )}
          />
          <div className="tier">
            <span className="badge-legacy">{t('Not claimed', 'Non affirmé')}</span>
            <ul className="limits-list">
              {LIMITS[lang].map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/evidence" className="btn-outline text-sm">
              {t('All measurements and reports', 'Mesures et rapports (en anglais)')}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/compare" className="btn-outline text-sm">
              {t('Compared with PyMatching and ldpc', 'Comparaison avec PyMatching et ldpc (en anglais)')}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedArticles
        index="06"
        ids={[
          '16DecoderSelection', '03SparseBlossomEventDriven', '05BpOsdQldpc',
          '24SparseBlossomSoftOutput', '22QldpcGrossCodeOverflow', '26PairedDecoderBenchmarks',
        ]}
        fr={fr}
      />
    </>
  );
}
