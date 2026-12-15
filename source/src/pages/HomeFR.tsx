import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import ReleaseHero from '../components/ReleaseHero';

import {
  MEGA_VERSION,
} from '../lib/releases';
import { ArrowRight, FileText, Mail, ShieldCheck } from 'lucide-react';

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
        description="QECTOR Mega v5.0.0 · Moteur Rust/Python de correction d’erreurs quantiques avec fidélité algébrique vérifiée (0/6,5 M), 65 classes, parité GPU f64 et licences Ed25519 QM4 hors ligne."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />

      <ReleaseHero fr />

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
