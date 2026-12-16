import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CopyTextButton from '../components/CopyEmailButton';
import { CAPABILITY_GROUPS, INQUIRY_CHECKLIST_FR, LICENSING } from '../lib/pricing';
import { FAQ_ITEMS_FR } from '../lib/faqData';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { CheckCircle2, Download, ExternalLink, FileText, Mail, ShieldCheck } from 'lucide-react';

export default function PricingFR() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Licences commerciales et accès`}
        description="Licences commerciales et accès à QECTOR Mega v5.0.0 : roues binaires Rust/Python propriétaires pour Linux, Windows et macOS, jetons Ed25519 QM4 hors ligne. Contactez admin@qector.store."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/pricing/' },
          { lang: 'fr', href: 'https://qector.store/fr/pricing/' },
          { lang: 'x-default', href: 'https://qector.store/pricing/' },
        ]}
      />

      <section className="relative pt-14 pb-16 md:py-24">
        <div className="max-w-5xl mx-auto section-padding text-center">
          <span className="eyebrow-pill mb-6">QECTOR Mega v{MEGA_VERSION} · Roues propriétaires · Licences QM4 hors ligne</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-6 text-slate-50">
            <NeuralReveal
              text="Licences commerciales et accès"
              triggerOnView={false}
              className="text-slate-50"
            />
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Logiciel propriétaire à code fermé (<code className="font-mono text-cyan-200">{LICENSING.licenseSpdx}</code>)
            distribué sous forme de 7 roues binaires Rust/Python précompilées pour Linux, Windows et macOS avec{' '}
            <code className="font-mono text-cyan-200">SHA256SUMS</code> publiés. Toutes les licences commerciales,
            académiques, d’évaluation et OEM sont délivrées directement par l’ingénierie.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-5">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-base">
              <Mail size={18} aria-hidden="true" />
              Contacter {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} copiedLabel="Copié" />
          </div>
          <p className="text-xs text-slate-400">
            Adresse en texte clair : <code className="font-mono text-cyan-200 select-all">{MEGA_LINKS.email}</code> ·{' '}
            <Link to="/pricing" hrefLang="en" className="text-cyan-300 underline underline-offset-4">
              English version
            </Link>
          </p>
        </div>
      </section>

      <section className="section-padding pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-7 card-featured">
            <h2 className="text-2xl font-bold text-slate-50 mb-4">Informations à inclure dans votre demande</h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              Le paiement libre-service v3 a été remplacé par une licence directe par capacités avec jetons hors ligne{' '}
              <code className="font-mono text-gold-300">QM4..</code> :
            </p>
            <ul className="space-y-3 mb-6">
              {INQUIRY_CHECKLIST_FR.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 size={16} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              Ouvrir le courriel pré-rempli
            </a>
          </div>

          <div className="lg:col-span-5 card-surface space-y-3">
            <h2 className="text-xl font-bold text-slate-100 mb-2">Liens de vérification directs</h2>
            <a
              href={MEGA_LINKS.githubRelease}
              target="_blank"
              rel="noopener noreferrer"
              className="tile flex items-center justify-between gap-3 !p-3.5 text-sm text-slate-100"
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <Download size={16} className="text-cyan-300" aria-hidden="true" />
                Roues v{MEGA_VERSION} &amp; SHA256SUMS
              </span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={MEGA_ZENODO_RECORDS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="tile flex items-center justify-between gap-3 !p-3.5 text-sm text-slate-100"
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <FileText size={16} className="text-cyan-300" aria-hidden="true" />
                Livre blanc v{MEGA_VERSION} (Zenodo)
              </span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={MEGA_ZENODO_RECORDS[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="tile flex items-center justify-between gap-3 !p-3.5 text-sm text-slate-100"
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <ShieldCheck size={16} className="text-gold-300" aria-hidden="true" />
                Rapport de tests (78 pages)
              </span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Capabilities summary */}
        <div className="max-w-6xl mx-auto mb-14">
          <h2 className="text-2xl font-bold text-slate-100 mb-5">12 capacités contrôlées hors ligne</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAPABILITY_GROUPS.map((cap) => (
              <div key={cap.id} className="card-surface !p-5 md:last:col-span-2">
                <div className="flex flex-col-reverse items-start gap-2 mb-2.5">
                  <h3 className="font-mono text-sm font-bold text-cyan-200 [overflow-wrap:anywhere]">{cap.name}</h3>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      cap.id === 'core'
                        ? 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10'
                        : 'text-gold-300 border-gold-400/30 bg-gold-400/10'
                    }`}
                  >
                    {cap.id === 'core' ? 'Community · inclus sans clé' : 'Commercial ou évaluation · jeton QM4'}
                  </span>
                </div>
                <p className="text-[13px] text-slate-300 leading-relaxed mb-2.5">{cap.summaryFr}</p>
                <p className="text-[11px] font-mono text-slate-400 leading-relaxed break-words">{cap.symbols}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ FR */}
        <div className="max-w-4xl mx-auto space-y-3 mb-12">
          <h2 className="text-2xl font-bold text-slate-100 mb-4">Questions fréquentes</h2>
          {FAQ_ITEMS_FR.map((item) => (
            <details key={item.q} className="faq-item card-surface !p-5 group">
              <summary className="font-semibold text-slate-100 text-sm sm:text-base flex items-center justify-between gap-4">
                <span>{item.q}</span>
                <span className="text-cyan-300 font-mono text-lg shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 pt-3 border-t border-slate-800/80 text-sm text-slate-300 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        {/* Legacy Notice */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-slate-800 bg-slate-950/70 p-5 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-200">Avis d’archive (QECTOR Decoder v3) :</strong> Les licences payantes
          existantes de <code className="font-mono text-slate-300">qector-decoder-v3</code> demeurent régies par leurs
          conditions d’origine (archivées sur{' '}
          <Link to="/fr/license" className="text-cyan-300 underline underline-offset-4">/fr/license/</Link> et{' '}
          <Link to="/fr/license-agreement" className="text-cyan-300 underline underline-offset-4">/fr/license-agreement/</Link>).
          Écrivez à <a href={MEGA_LINKS.mailto} className="text-cyan-300 underline underline-offset-4">admin@qector.store</a> pour
          tout renouvellement, réémission ou migration vers QECTOR Mega v{MEGA_VERSION}.
        </div>
      </section>
    </>
  );
}
