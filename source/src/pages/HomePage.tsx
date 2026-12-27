import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Check, ExternalLink, KeyRound, Mail, Plus, Terminal } from 'lucide-react';
import HomeHero from '../components/HomeHero';
import SectionHeader from '../components/SectionHeader';
import MetricsBand, { type Metric } from '../components/MetricsBand';
import DecodePath from '../components/DecodePath';
import DecoderChooser from '../components/DecoderChooser';
import { CorrelatedMatchingChart, GrossCodeChart } from '../components/ResultCharts';
import CodeBlock from '../components/CodeBlock';
import CopyTextButton from '../components/CopyEmailButton';
import { FAQ_ITEMS, FAQ_ITEMS_FR } from '../lib/faqData';
import { MEGA_EVIDENCE_METRICS, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

import QUICKSTART_CODE from '../content/tutorial/step2.py?raw';

const QECSimulator = lazy(() => import('../components/QECSimulator'));
const RelatedArticles = lazy(() => import('../components/RelatedArticles'));

// Same figures as MEGA_EVIDENCE_METRICS (lib/releases.ts), in French.
const METRICS_FR: Metric[] = [
  {
    label: 'Réponses refusées par le contrôle',
    value: '0 / 6,5 M',
    sublabel: 'Corrections infidèles sur 6,5 millions de tirs décodés',
    detail: 'Sur 658 combinaisons de décodeur et de charge. 37 décodages ont fini par un refus typé.',
  },
  {
    label: 'Face à PyMatching 2.4.0',
    value: '1,58×',
    sublabel: 'Temps médian par tir plus court, mêmes tirs en échec',
    detail: 'Les deux décodeurs échouent sur les mêmes tirs aux 98 points d’essai, de la distance 3 à 99.',
  },
  {
    label: 'Face à ldpc 2.4.1',
    value: '0,6 à 9,7 %',
    sublabel: 'D’échecs en moins sur le code gross [[144, 12, 12]], bruit code-capacity',
    detail: 'Quatre réglages à trois niveaux de bruit, mêmes tirs pour les deux bibliothèques. Une seconde série, sur de nouveaux échantillons, concorde.',
  },
  {
    label: 'GPU face au CPU',
    value: '0 / 3,4 M',
    sublabel: 'Tirs où les deux ont rendu des corrections différentes',
    detail: 'Mesuré sur une Tesla T4. Les autres modèles de GPU n’ont pas été essayés.',
  },
];

// The Zenodo records are written in English; titles and scopes are translated here.
const RECORDS_FR: Record<string, { title: string; scope: string }> = {
  '10.5281/zenodo.25178874': {
    title: 'Livre blanc',
    scope: 'Ce que le moteur garantit et pourquoi : la règle de fidélité, les preuves, les résultats mesurés et leurs limites. 29 pages.',
  },
  '10.5281/zenodo.25176184': {
    title: 'Résultats d’essais de la version (révision 3)',
    scope: 'Toutes les mesures de la version : 6,5 millions de tirs, les 98 points d’appariement, le code gross et le GPU face au CPU. 78 pages.',
  },
  '10.5281/zenodo.25175013': {
    title: 'Manuel d’utilisation',
    scope: 'Comment utiliser la bibliothèque : les 65 classes et 83 fonctions, les erreurs typées, les adaptateurs sinter et Qiskit, et les clés de licence. 52 pages.',
  },
  '10.5281/zenodo.25180612': {
    title: 'Provenance signée des roues Linux',
    scope: 'Registres de compilation signés, nomenclatures logicielles et résultats bruts des cinq roues Linux.',
  },
  '10.5281/zenodo.25227313': {
    title: 'Roues Python pour Linux, Windows et macOS',
    scope: 'Les sept roues de la version avec leurs empreintes SHA-256. Les versions Windows et macOS ont été compilées après la signature Linux.',
  },
};

// What runs with no key and what a token adds (white paper p. 18 and Appendix B).
const FREE = {
  en: [
    'Exact matching: SparseBlossomDecoder and BlossomDecoder',
    'Union-Find, with batch decoding on a shared thread pool',
    'BP-OSD and BP+LSD up to order 4',
    'The Stim DEM front end, with correlated matching',
    'Soft output for post-selection',
    'CSS matching and the sinter plugin',
  ],
  fr: [
    'Appariement exact : SparseBlossomDecoder et BlossomDecoder',
    'Union-Find, avec décodage par lots sur un pool de fils partagé',
    'BP-OSD et BP+LSD jusqu’à l’ordre 4',
    'L’entrée DEM de Stim, avec appariement corrélé',
    'Sortie souple pour la post-sélection',
    'Appariement CSS et extension sinter',
  ],
};

const TOKEN: { id: string; en: string; fr: string }[] = [
  { id: 'qldpc_advanced', en: 'orders 5 to 8, Relay-BP, tensor network, beam search', fr: 'ordres 5 à 8, Relay-BP, réseau de tenseurs, recherche en faisceau' },
  { id: 'accuracy_plus', en: 'belief matching', fr: 'appariement par croyances' },
  { id: 'streaming_realtime', en: 'streaming and sliding-window decoding', fr: 'décodage en flux et par fenêtre glissante' },
  { id: 'gpu', en: 'CUDA and OpenCL kernels', fr: 'noyaux CUDA et OpenCL' },
  { id: 'servers', en: 'decoding through the MCP and gRPC servers', fr: 'décodage par les serveurs MCP et gRPC' },
  { id: 'vendor_ionq · vendor_pasqal · ml · fpga', en: 'presets, learned predecoders, FPGA host', fr: 'préréglages, prédécodeurs appris, hôte FPGA' },
  { id: 'commercial_use · c_abi_oem', en: 'rights recorded in the key: use in a business, redistribution of the C ABI', fr: 'droits inscrits dans la clé : usage en entreprise, redistribution de l’ABI C' },
];

// Stated limits of the measurements (white paper p. 18 and p. 25).
const LIMITS = {
  en: [
    'No threshold value is given for any decoder.',
    'All CPU measurements come from one Xeon model and all GPU measurements from one Tesla T4, on Linux.',
    'No independent group has reproduced the results.',
    'Building a matching decoder from a large model is slower than in PyMatching: 5.5 to 8.4 times at d ≥ 59.',
  ],
  fr: [
    'Aucune valeur de seuil n’est donnée, pour aucun décodeur.',
    'Toutes les mesures CPU viennent d’un seul modèle de Xeon et toutes les mesures GPU d’une seule Tesla T4, sous Linux.',
    'Aucun groupe indépendant n’a reproduit les résultats.',
    'Construire un décodeur par appariement à partir d’un grand modèle est plus lent qu’avec PyMatching : 5,5 à 8,4 fois à d ≥ 59.',
  ],
};

const FAQ_PICK = [0, 2, 4, 6];

/** The home page, in English at `/` and in French at `/fr`. */
export default function HomePage({ fr = false }: { fr?: boolean }) {
  const t = <T,>(en: T, french: T): T => (fr ? french : en);
  const faq = (fr ? FAQ_ITEMS_FR : FAQ_ITEMS).filter((_, index) => FAQ_PICK.includes(index));
  const pricing = fr ? '/fr/pricing' : '/pricing';
  const decoder = fr ? '/fr/decoder' : '/decoder';

  return (
    <>
      <HomeHero fr={fr} />

      <MetricsBand
        metrics={fr ? METRICS_FR : MEGA_EVIDENCE_METRICS}
        heading={t('Measured on release build r6', 'Mesuré sur la version r6')}
        detailed
        className="relative z-10 pb-4"
      />

      {/* 01 · How it works */}
      <section className="section-feature section-padding" aria-labelledby="home-how">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-how"
            index="01"
            eyebrow={t('How it works', 'Fonctionnement')}
            heading={t('One gate between every decoder and your code.', 'Une seule porte entre chaque décodeur et votre code.')}
            description={t(
              'Decoders differ in speed and accuracy. They share one rule, enforced in one place: a correction leaves the engine only if it reproduces the syndrome. That is why the rule holds for every decoder at once.',
              'Les décodeurs diffèrent en vitesse et en précision. Ils partagent une règle, appliquée en un seul endroit : une correction ne sort du moteur que si elle reproduit le syndrome. C’est pourquoi la règle vaut pour tous les décodeurs à la fois.',
            )}
          />
          <DecodePath fr={fr} />
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>{t('Faithful is not the same as correct.', 'Fidèle ne veut pas dire correct.')}</strong>{' '}
              {t(
                'A correction that reproduces the syndrome can still be a logical failure. The gate rules out one kind of silent error; accuracy is measured separately, decoder by decoder.',
                'Une correction qui reproduit le syndrome peut tout de même être un échec logique. La porte écarte un type d’erreur silencieuse ; la précision se mesure à part, décodeur par décodeur.',
              )}{' '}
              <Link to="/how-it-works" className="link-accent underline underline-offset-4 whitespace-nowrap">
                {t('How it works', 'Fonctionnement détaillé (en anglais)')}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 02 · Choose a decoder */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="home-choose">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-choose"
            index="02"
            eyebrow={t('Choose a decoder', 'Choisir un décodeur')}
            heading={t('Start from what you are decoding.', 'Partez de ce que vous décodez.')}
            description={t(
              'No single decoder suits every code. Pick your input to see the decoder to try first, what is proved about it, and what the release tests measured.',
              'Aucun décodeur ne convient à tous les codes. Choisissez votre entrée pour voir le décodeur à essayer en premier, ce qui est démontré à son sujet et ce que les essais ont mesuré.',
            )}
          />
          <DecoderChooser fr={fr} />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={decoder} className="btn-outline text-sm">
              {t('All 65 classes', 'Les 65 classes')}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/compare" className="btn-outline text-sm">
              {t('Compare with PyMatching and ldpc', 'Comparer avec PyMatching et ldpc')}
            </Link>
          </div>
        </div>
      </section>

      {/* 03 · Measured */}
      <section className="section-feature section-padding" aria-labelledby="home-measured">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-measured"
            index="03"
            eyebrow={t('Measured', 'Mesures')}
            heading={t('Results on the same shots as the reference.', 'Des résultats sur les mêmes tirs que la référence.')}
            description={t(
              'Every accuracy figure comes from the release tests of build r6, which pair each decoder with PyMatching 2.4.0, ldpc 2.4.1 or an exact oracle on identical shots.',
              'Chaque chiffre de précision vient des essais de la version r6, qui confrontent chaque décodeur à PyMatching 2.4.0, à ldpc 2.4.1 ou à un oracle exact sur des tirs identiques.',
            )}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CorrelatedMatchingChart fr={fr} />
            <GrossCodeChart fr={fr} noise="5 %" />
          </div>
          <div className="limits mt-4">
            <h3>{t('What these numbers do not claim', 'Ce que ces chiffres n’affirment pas')}</h3>
            <ul>
              {(fr ? LIMITS.fr : LIMITS.en).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/evidence" className="btn-cyan text-sm">
              {t('All measurements and reports', 'Toutes les mesures et les rapports')}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 04 · Try it */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="home-try">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-try"
            index="04"
            eyebrow={t('Try it', 'Essayer')}
            heading={t('Flip a qubit. Watch the decoder answer.', 'Vérifiez le contrat vous-même.')}
            description={t(
              'Toggle errors on a small planar code and run exact matching in your browser, or install the wheel and run the same check on your machine.',
              'Installez la roue, décodez un code à répétition de distance 5 et contrôlez que H·c = s (mod 2).',
            )}
          />
          <div className={fr ? 'max-w-3xl' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'}>
            {!fr && (
              <div className="lg:col-span-6">
                <Suspense
                  fallback={
                    <div className="card-surface min-h-[420px] flex items-center justify-center text-sm text-slate-400">
                      Loading interactive stabilizer simulator…
                    </div>
                  }
                >
                  <QECSimulator />
                </Suspense>
              </div>
            )}
            <div className={fr ? 'space-y-4' : 'lg:col-span-6 space-y-4'}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <span className="kicker">
                  <Terminal size={14} aria-hidden="true" />
                  {t('Python quickstart', 'Démarrage rapide Python')} (qector_mega {MEGA_VERSION})
                </span>
                <Link to="/getting-started" className="link-accent text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                  {t('Full 15-minute tutorial', 'Tutoriel complet de 15 minutes (en anglais)')} <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
              <CodeBlock code={QUICKSTART_CODE} language="python" filename="quickstart_v5.py" />
              <p className="text-sm text-slate-400 leading-relaxed">
                {fr ? (
                  <>
                    NumPy <code className="text-cyan-200">&gt;=1.24</code> est requis, avec des tableaux de syndromes{' '}
                    <code className="text-cyan-200">uint8</code>. Une liste Python lève une{' '}
                    <code className="text-cyan-200">TypeError</code>.
                  </>
                ) : (
                  <>
                    Needs NumPy <code className="text-cyan-200">&gt;=1.24</code> and <code className="text-cyan-200">uint8</code>{' '}
                    syndrome arrays. A Python list raises <code className="text-cyan-200">TypeError</code>.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Core without a key, extensions with a token */}
      <section className="section-feature section-padding" aria-labelledby="home-licence">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-licence"
            index="05"
            eyebrow={t('Core without a key, extensions with a token', 'Cœur sans clé, extensions avec jeton')}
            heading={t('35 classes run with no key. The rest unlock offline.', '35 classes sans clé. Le reste se déverrouille hors ligne.')}
            description={t(
              'A licence is a token signed with Ed25519 and checked against public keys compiled into the library. No network call is made, and the check runs once, when a decoder is built.',
              'Une licence est un jeton signé avec Ed25519, contrôlé à l’aide de clés publiques compilées dans la bibliothèque. Aucun appel réseau n’est fait, et le contrôle a lieu une seule fois, à la construction du décodeur.',
            )}
          />
          <div className="tiers">
            <div className="tier tier--free">
              <span className="badge-v5">{t('No key', 'Sans clé')}</span>
              <h3>{t('The core capability', 'La capacité « core »')}</h3>
              <p>
                {t(
                  'Installed from PyPI, it works at once, with no key and no network call. The same wheel holds everything else, locked.',
                  'Installée depuis PyPI, elle fonctionne aussitôt, sans clé ni appel réseau. La même roue contient tout le reste, verrouillé.',
                )}
              </p>
              <ul className="tier__list">
                {(fr ? FREE.fr : FREE.en).map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="tier__actions">
                <Link to="/installer" className="btn-cyan text-sm">
                  {t('Install', 'Installer')}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/getting-started" className="btn-outline text-sm">
                  {t('Getting started', 'Premiers pas (en anglais)')}
                </Link>
              </div>
            </div>
            <div className="tier tier--token">
              <span className="badge-legacy">{t('With a token', 'Avec un jeton')}</span>
              <h3>{t('Eleven further capabilities', 'Onze capacités supplémentaires')}</h3>
              <p>
                {t(
                  'A token names the capabilities it unlocks. A constructor without its capability refuses with a typed error.',
                  'Un jeton nomme les capacités qu’il déverrouille. Sans sa capacité, un constructeur refuse avec une erreur typée.',
                )}
              </p>
              <ul className="tier__list">
                {TOKEN.map((item) => (
                  <li key={item.id}>
                    <KeyRound size={16} aria-hidden="true" />
                    <span>
                      <code>{item.id}</code>: {fr ? item.fr : item.en}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="tier__actions">
                <Link to={pricing} className="btn-gold text-sm">
                  {t('Licensing and capabilities', 'Licences et capacités')}
                </Link>
                <a href={MEGA_LINKS.licensingMailto} className="btn-outline text-sm">
                  <Mail size={15} aria-hidden="true" />
                  {MEGA_LINKS.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Evidence */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="home-evidence">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-evidence"
            index="06"
            eyebrow={t('Evidence', 'Preuves')}
            heading={t('Five permanent records you can cite.', 'Cinq dépôts permanents, citables.')}
            description={t(
              'The white paper, the 78-page test report, the manual, the signed build provenance and the wheels are archived on Zenodo with open DOIs.',
              'Le livre blanc, le rapport d’essais de 78 pages, le manuel, la provenance signée et les roues sont archivés sur Zenodo avec des DOI ouverts. Les documents sont rédigés en anglais.',
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEGA_ZENODO_RECORDS.map((rec) => {
              const text = fr ? (RECORDS_FR[rec.doi] ?? rec) : rec;
              return (
                <a
                  key={rec.doi}
                  href={rec.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  hrefLang="en"
                  className="card-surface group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="badge-v5">{rec.date}</span>
                      <ExternalLink size={14} aria-hidden="true" className="text-slate-500 group-hover:text-cyan-300 transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2">{text.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{text.scope}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800/80 font-mono text-xs text-cyan-300">doi:{rec.doi}</div>
                </a>
              );
            })}
            <Link to="/evidence" className="card-surface group flex flex-col justify-between border-dashed">
              <div>
                <span className="kicker mb-3">{t('Registry', 'Registre')}</span>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2">
                  {t('Evidence and reports', 'Preuves et rapports')}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {t(
                    'The verification table, the documented limits, a BibTeX citation and the archived v3 records.',
                    'Tableau de vérification r6, limites documentées, citation BibTeX et archives v3 (page en anglais).',
                  )}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/80 text-sm font-semibold text-cyan-300 inline-flex items-center gap-1.5">
                {t('Open the registry', 'Ouvrir le registre')} <ArrowRight size={14} aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 07 · Questions */}
      <section className="section-feature section-padding" aria-labelledby="home-faq">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="home-faq"
            index="07"
            eyebrow={t('Questions', 'Questions')}
            heading={t('Before you install.', 'Avant d’installer.')}
            description={t(
              'How the software is distributed, what runs with no key, and where GPU support is available.',
              'Comment le logiciel est distribué, ce qui fonctionne sans clé et où le GPU est pris en charge.',
            )}
          />
          <div className="faq2 max-w-4xl">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">
            {t('More answers on the', 'D’autres réponses sur la page')}{' '}
            <Link to={pricing} className="link-accent underline underline-offset-4">
              {t('licensing page', 'des licences')}
            </Link>
            .
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <RelatedArticles
          index="08"
          ids={[
            '01QecFoundations', '16DecoderSelection', '27ShotsAndConfidence',
            '25SyndromeAudit', '21QectorMegaV5Architecture', '26PairedDecoderBenchmarks',
          ]}
          heading={t('Learn the subject, not only the product.', 'Comprendre le sujet, pas seulement le produit.')}
          description={t(
            'The field notes run in reading order, from a first parity check to the tests behind the release. Three good places to start.',
            'Les articles, en anglais, suivent un ordre de lecture : du premier contrôle de parité aux tests de la version. Trois points de départ.',
          )}
          fr={fr}
        />
      </Suspense>

      {/* Call to action */}
      <section className="section-band section-padding">
        <div className="max-w-5xl mx-auto card-featured text-center">
          <span className="eyebrow-pill-gold mb-4">{t('Commercial and evaluation licences', 'Licences commerciales et d’évaluation')}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-50 mb-4">
            {t('Need more than the core?', 'Besoin de plus que le cœur ?')}
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            {t(
              'Tell us your platform and what you want to decode: higher-order qLDPC, streaming, GPU kernels or the 32-symbol C ABI. A licence is scoped to the capabilities you need.',
              'Indiquez votre plateforme et ce que vous voulez décoder : qLDPC d’ordre supérieur, flux continu, noyaux GPU ou ABI C de 32 symboles. Une licence est limitée aux capacités dont vous avez besoin.',
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan">
              <Mail size={17} aria-hidden="true" />
              {t('Email', 'Écrire à')} {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <Link to={pricing} className="btn-outline">
              {t('Licensing and capabilities', 'Licences et capacités')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
