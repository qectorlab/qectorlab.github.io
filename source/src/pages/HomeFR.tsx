import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import ReleaseHero from '../components/ReleaseHero';
import SectionHeader from '../components/SectionHeader';
import MetricsBand, { type Metric } from '../components/MetricsBand';
import CodeBlock from '../components/CodeBlock';
import CopyTextButton from '../components/CopyEmailButton';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileText,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';

import QUICKSTART_CODE from '../content/tutorial/step2.py?raw';

// Same figures as MEGA_EVIDENCE_METRICS (lib/releases.ts), in French.
const METRICS_FR: Metric[] = [
  {
    label: 'Fidélité au syndrome',
    value: '0 / 6,5 M',
    sublabel: 'Corrections infidèles sur 658 lignes décodeur-matrice',
    detail: 'Les essais ont compté 37 refus typés comme des échecs.',
  },
  {
    label: 'Sparse Blossom face à PyMatching',
    value: '1,58×',
    sublabel: 'Accélération médiane par tir face à PyMatching 2.4.0',
    detail: 'Les deux décodeurs échouent sur les mêmes tirs aux 98 points d’essai, de la distance 3 à 99.',
  },
  {
    label: 'Code qLDPC Gross [[144,12,12]]',
    value: '12 / 12',
    sublabel: 'Victoires appariées face à ldpc 2.4.1 (z\u00a0=\u00a0-3,30 à -8,00)',
    detail: 'Une seconde exécution, sur de nouveaux échantillons, a reproduit les 12 victoires.',
  },
  {
    label: 'Tesla T4 · parité f64',
    value: '0 / 3,4 M',
    sublabel: 'Tirs discordants face au BP-OSD f64 sur CPU (r6)',
    detail: 'Les 14 contrôles GPU ont réussi sur la Tesla T4. Les autres modèles de GPU étaient hors du périmètre d’essai.',
  },
];

const CAPABILITIES_FR = [
  {
    icon: ShieldCheck,
    tag: 'Système de types Rust',
    title: 'Fidélité au syndrome imposée par les types',
    desc: 'Chaque décodeur fait passer une UnverifiedCorrection par un contrôle de parité GF(2) interne avant de renvoyer une Correction. Sur 6,5 M de tirs décodés (658 lignes décodeur-matrice), aucune correction infidèle n’est sortie.',
    proof: '0 / 6 500 000 infidèles · 37 refus typés',
  },
  {
    icon: Zap,
    tag: 'Appariement exact et corrélé',
    title: 'Sparse Blossom et MWPM corrélé',
    desc: 'Même taux d’erreur logique que PyMatching 2.4.0, tir pour tir, sur les 98 points de bruit de circuit (d\u00a0=\u00a03 à 99, jusqu’à 970 200 détecteurs), avec une latence médiane 1,58× plus faible et de 1/6 à 1/3 de la mémoire PSS en multifil.',
    proof: 'Accélération de 1,08 à 8,94× par tir · parité 98/98',
  },
  {
    icon: Layers,
    tag: 'qLDPC et hypergraphes',
    title: 'BP-OSD et BP-LSD sans débordement',
    desc: 'Devance ldpc 2.4.1 dans 12 comparaisons appariées sur 12 sur le code Gross [[144,12,12]] (résultat reproduit 12/12 lors d’une seconde exécution), grâce à φ(x) = -ln tanh(x/2) tabulée, qui élimine le débordement de tanh en binary64.',
    proof: '12/12 victoires appariées · z\u00a0=\u00a0-3,30 à -8,00',
  },
  {
    icon: Cpu,
    tag: 'CUDA f64 et flux continu',
    title: 'Parité GPU au bit près, sortie souple et temps réel',
    desc: 'Sur Tesla T4 (r6), le BP-OSD CUDA f64 concorde avec le CPU f64 : 0 tir discordant sur 3,4 M. S’y ajoutent SoftOutputDecoder (écart complémentaire), SpaceTime et Streaming 3D, un serveur MCP de 13 outils, gRPC et une ABI C de 32 symboles.',
    proof: '0 / 3,4 M tirs GPU/CPU discordants · 14/14 contrôles',
  },
];

// The Zenodo records are written in English; titles and scopes are translated here.
const RECORDS_FR: Record<string, { title: string; scope: string }> = {
  '10.5281/zenodo.25178874': {
    title: 'Livre blanc technique',
    scope: 'Architecture, contrat de fidélité imposé par les types, résultats mesurés et limites de portée (29 p.)',
  },
  '10.5281/zenodo.25176184': {
    title: 'Résultats d’essais de la version (révision 3)',
    scope: 'Rapport de vérification r6 de 78 pages : 6,5 M de tirs, 98 points d’appariement, code Gross qLDPC, parité GPU f64 sur Tesla T4',
  },
  '10.5281/zenodo.25175013': {
    title: 'Manuel d’utilisation',
    scope: 'Référence API complète (65 classes, 83 fonctions), erreurs typées, adaptateurs Sinter et Qiskit, licences QM4 hors ligne (52 p.)',
  },
  '10.5281/zenodo.25180612': {
    title: 'Provenance Linux signée et SBOM',
    scope: 'Manifestes signés, SBOM CycloneDX et résultats bruts pour les cinq roues Linux r6 uniquement.',
  },
  '10.5281/zenodo.25227313': {
    title: 'Roues Python pour Linux, Windows et macOS',
    scope: 'Les sept roues de la version et SHA256SUMS. Les deux versions CPU portables sont postérieures à la signature Linux.',
  },
};

export default function HomeFR() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Décodage QEC vérifié pour Python`}
        description="QECTOR Mega v5.0.0 · Moteur Rust/Python de correction d’erreurs quantiques avec fidélité algébrique vérifiée (0/6,5 M), 65 classes, parité GPU f64 et licences Ed25519 QM4 hors ligne."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />

      <ReleaseHero fr />

      <MetricsBand
        metrics={METRICS_FR}
        heading="Résultats d’essais vérifiés de la version r6"
        detailed
        className="relative z-10 pb-6"
      />

      {/* Capacités du moteur */}
      <section className="section-feature section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Architecture et preuves"
            heading="Un noyau Rust compilé. Douze capacités."
            description="Conçu pour les équipes matérielles quantiques, la recherche qLDPC et les chaînes de tolérance aux fautes à haut débit. Chaque affirmation est bornée par le rapport de résultats d’essais de 78 pages."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {CAPABILITIES_FR.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface flex flex-col justify-between">
                  <div>
                    <div className="kicker mb-4">
                      <Icon size={16} aria-hidden="true" />
                      {item.tag}
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-2.5">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-emerald-300">
                    <CheckCircle2 size={14} className="shrink-0" aria-hidden="true" />
                    <span>{item.proof}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card-featured max-w-5xl mx-auto">
            <div className="kicker mb-3">
              <Lock size={14} aria-hidden="true" />
              Roues compilées propriétaires · aucune télémétrie · Ed25519 hors ligne
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-50 leading-tight mb-4">
              35 classes du socle fonctionnent sans clé. Les capacités commerciales se déverrouillent hors ligne.
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Installez la même roue précompilée depuis PyPI ou GitHub Releases. La capacité{' '}
              <code className="font-mono text-cyan-200">core</code> du palier Community fonctionne en local sans clé
              de licence (SparseBlossom, Blossom, Union-Find, BP-OSD et BP-LSD d’ordres 0 à 4, SoftOutput, DEM, Sinter,
              Qiskit). Les jetons commerciaux <code className="font-mono text-gold-300">QM4..</code> déverrouillent le
              qLDPC d’ordre supérieur, le Belief-Matching, le décodage en flux continu, le GPU CUDA/OpenCL, les
              préréglages fournisseurs, les serveurs MCP et gRPC natifs, l’hôte FPGA et l’ABI C figée de 32 symboles,
              le tout vérifié hors ligne, sans aucun appel réseau.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/fr/decoder" className="btn-cyan text-sm">
                Explorer le moteur
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/fr/pricing" className="btn-outline text-sm">
                Licences et capacités
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Démarrage rapide */}
      <section className="section-band section-padding border-y border-slate-800/70 bg-[#070d18]">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="Vérification pratique"
            heading="Vérifiez le contrat de syndrome vous-même"
            description="Installez la roue, décodez un code à répétition de distance 5 et contrôlez que H·c = s (mod 2)."
          />

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span className="kicker">
              <Terminal size={14} aria-hidden="true" />
              Démarrage rapide Python (qector_mega {MEGA_VERSION})
            </span>
            <Link to="/getting-started" hrefLang="en" className="link-accent text-xs font-semibold inline-flex items-center gap-1">
              Tutoriel complet de 15 minutes (en anglais) <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <CodeBlock code={`pip install qector-mega==${MEGA_VERSION}`} language="bash" />
          <CodeBlock code={QUICKSTART_CODE.trim()} language="python" filename="quickstart_v5.py" />
          <div className="card-surface !p-5 space-y-2.5">
            <div className="font-semibold text-slate-100">Entrées strictes et erreurs typées</div>
            <p className="text-sm text-slate-400 leading-relaxed">
              NumPy <code className="text-cyan-200">&gt;=1.24</code> est requis, avec des tableaux de syndromes{' '}
              <code className="text-cyan-200">uint8</code> explicites (une liste Python lève{' '}
              <code className="text-cyan-200">TypeError</code>). Tout échec natif lève une sous-classe typée de{' '}
              <code className="text-gold-300">NativeError(ValueError)</code> : aucune mauvaise correction n’est
              renvoyée en silence.
            </p>
          </div>
        </div>
      </section>

      {/* Dépôts Zenodo */}
      <section className="section-feature section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Preuves archivées de façon permanente"
            heading={`Cinq dépôts DOI Zenodo pour la v${MEGA_VERSION}`}
            description="Architecture, mesures, signatures d’API et empreintes des roues compilées sont archivées avec des DOI ouverts et des SBOM CycloneDX. Les documents sont rédigés en anglais."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {MEGA_ZENODO_RECORDS.map((rec) => {
              const text = RECORDS_FR[rec.doi] ?? { title: rec.title, scope: rec.scope };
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
                      <ExternalLink
                        size={14}
                        aria-hidden="true"
                        className="text-slate-500 group-hover:text-cyan-300 transition-colors"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2">
                      {text.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{text.scope}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800/80 font-mono text-xs text-cyan-300">
                    doi:{rec.doi}
                  </div>
                </a>
              );
            })}
            <Link to="/evidence" hrefLang="en" className="card-surface group flex flex-col justify-between border-dashed">
              <div>
                <div className="kicker mb-3">
                  <FileText size={15} aria-hidden="true" />
                  Registre
                </div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2">
                  Preuves et rapports
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Tableau de vérification r6, limites documentées, citation BibTeX et archives v3 (page en anglais).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1">
                Ouvrir le registre <ArrowRight size={14} aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Licences */}
      <section className="section-band section-padding">
        <div className="max-w-5xl mx-auto card-featured text-center">
          <span className="eyebrow-pill-gold mb-4">Licences commerciales et d’évaluation directes</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-50 mb-4">
            Déployez QECTOR Mega v{MEGA_VERSION} dans votre environnement
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Évaluez dès maintenant les 35 classes du socle <code className="font-mono text-cyan-200">core</code> depuis
            PyPI ou GitHub Releases. Pour un déploiement commercial, le qLDPC d’ordre supérieur, la parité GPU CUDA, le
            flux continu en temps réel ou l’intégration OEM de l’ABI C de 32 symboles, écrivez directement à
            l’ingénierie.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan">
              <Mail size={17} aria-hidden="true" />
              Écrire à {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} copiedLabel="Copié" />
            <Link to="/fr/pricing" className="btn-outline">
              Licences et capacités
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
