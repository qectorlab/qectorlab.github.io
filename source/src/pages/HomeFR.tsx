import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CopyTextButton from '../components/CopyEmailButton';
import {
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_RELEASE_DATE,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { ArrowRight, Download, FileText, Mail, ShieldCheck } from 'lucide-react';

const METRICS_FR = [
  { label: 'Fidélité au syndrome', value: '0 / 6,5 M', desc: 'Aucune correction infidèle sur 658 lignes décodeur-matrice.' },
  { label: 'Sparse Blossom vs PyMatching', value: '1,58×', desc: 'Latence médiane réduite (1,08–8,94×), parité LER 98/98.' },
  { label: 'Code qLDPC Gross [[144,12,12]]', value: '12 / 12', desc: 'Victoires appariées contre ldpc 2.4.1 (reproduites 12/12).' },
  { label: 'Parité GPU f64 (Tesla T4)', value: '0 / 3,4 M', desc: 'Zéro tir discordant face au CPU f64 BP-OSD (build r6).' },
];

export default function HomeFR() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Décodage QEC vérifié pour Python`}
        description="QECTOR Mega v5.0.0 — Moteur Rust/Python de correction d’erreurs quantiques avec fidélité algébrique vérifiée (0/6,5 M), 65 classes, parité GPU f64 et licences Ed25519 QM4 hors ligne."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />

      <section className="relative min-h-[82vh] flex items-center overflow-hidden pt-10 pb-20 md:py-24">
        <picture className="absolute inset-0 w-full h-full pointer-events-none select-none">
          <source type="image/avif" srcSet="/images/hero-bg-640.avif 640w, /images/hero-bg-1200.avif 1200w" sizes="100vw" />
          <source type="image/webp" srcSet="/images/hero-bg-640.webp 640w, /images/hero-bg.webp 1200w" sizes="100vw" />
          <img
            src="/images/hero-bg.png"
            alt=""
            aria-hidden="true"
            width={1200}
            height={675}
            className="w-full h-full object-cover object-right opacity-85"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-[#020617]/35 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full section-padding">
          <div className="max-w-3xl">
            <span className="eyebrow-pill mb-6">
              QECTOR Mega v{MEGA_VERSION} · Publié le {MEGA_RELEASE_DATE}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] mb-6 text-slate-50">
              <NeuralReveal text="Décodage QEC pour Python." triggerOnView={false} className="block text-slate-50" />
              <span className="text-gradient-cyan block mt-1">Vérifié en Rust. Prêt pour l’échelle.</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> réunit ~272 000 lignes de Rust
              (65 classes, 83 fonctions, ABI C figée de 32 symboles) dans 7 roues binaires propriétaires pour Linux,
              Windows et macOS. Chaque correction retournée satisfait{' '}
              <code className="font-mono text-cyan-200">H·c = s (mod 2)</code> dans le système de types Rust, avec
              rapport de tests de 78 pages et 5 dépôts DOI Zenodo.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm sm:text-base">
                <Download size={17} aria-hidden="true" />
                Roues v{MEGA_VERSION} &amp; SHA256
              </a>
              <a href={MEGA_LINKS.licensingMailto} className="btn-gold text-sm sm:text-base">
                <Mail size={17} aria-hidden="true" />
                Licences commerciales
              </a>
              <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm sm:text-base">
                <FileText size={17} aria-hidden="true" />
                Livre blanc Zenodo
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyTextButton text={`pip install ${MEGA_INSTALL_SPEC}`} copiedLabel="Copié" className="bg-[#060e22]/90 border-cyan-300/30 text-cyan-200" />
              <Link to="/" hrefLang="en" className="text-xs font-mono text-cyan-300 hover:underline px-2">
                English version →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {METRICS_FR.map((m) => (
            <div key={m.label} className="card-surface">
              <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-2">{m.label}</div>
              <div className="text-3xl font-extrabold text-slate-50 metric-num mb-1.5">{m.value}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/fr/decoder" className="card-surface group">
            <ShieldCheck size={20} className="text-cyan-300 mb-3" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-100 group-hover:text-cyan-200 mb-2">Moteur Mega v{MEGA_VERSION}</h2>
            <p className="text-sm text-slate-400 mb-4">
              Architecture, 12 capacités, 65 classes, résultats mesurés contre PyMatching 2.4.0 et ldpc 2.4.1.
            </p>
            <span className="text-xs font-semibold text-cyan-300 inline-flex items-center gap-1">
              Découvrir <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>

          <Link to="/fr/pricing" className="card-surface group">
            <Mail size={20} className="text-gold-300 mb-3" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-100 group-hover:text-gold-200 mb-2">Licences &amp; Contact</h2>
            <p className="text-sm text-slate-400 mb-4">
              Socle core gratuit sans clé; licences commerciales, académiques et OEM délivrées hors ligne via admin@qector.store.
            </p>
            <span className="text-xs font-semibold text-gold-300 inline-flex items-center gap-1">
              Consulter <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>

          <Link to="/evidence" className="card-surface group">
            <FileText size={20} className="text-cyan-300 mb-3" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-100 group-hover:text-cyan-200 mb-2">Preuves &amp; Zenodo</h2>
            <p className="text-sm text-slate-400 mb-4">
              Suite complète de 5 dépôts DOI Zenodo, rapport de 78 pages, provenance signée et SBOM CycloneDX.
            </p>
            <span className="text-xs font-semibold text-cyan-300 inline-flex items-center gap-1">
              Ouvrir le registre <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
