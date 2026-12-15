import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CopyTextButton from '../components/CopyEmailButton';
import { LICENSING } from '../lib/pricing';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { Mail } from 'lucide-react';

export default function LicenseFR() {
  return (
    <>
      <SEO
        title={`Licence · QECTOR Mega v${MEGA_VERSION}`}
        description="Aperçu de licence QECTOR Mega v5.0.0 : logiciel propriétaire en roues binaires (LicenseRef-Qector-Proprietary), jetons Ed25519 QM4 hors ligne via admin@qector.store, et archive PolyForm v3."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/license/' },
          { lang: 'fr', href: 'https://qector.store/fr/license/' },
          { lang: 'x-default', href: 'https://qector.store/license/' },
        ]}
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <span className="eyebrow-pill mb-5">SPDX : {LICENSING.licenseSpdx} · Roues binaires uniquement</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text={`Licence QECTOR Mega v${MEGA_VERSION}`} triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-6">
            QECTOR Mega v{MEGA_VERSION} (<code className="font-mono text-cyan-200">qector-mega</code>) est un logiciel
            propriétaire à code fermé distribué exclusivement sous forme de 7 roues binaires compilées avec{' '}
            <code className="font-mono text-cyan-200">SHA256SUMS</code> et SBOM CycloneDX. Les licences commerciales,
            académiques, d’évaluation et OEM sont délivrées directement par{' '}
            <a href={MEGA_LINKS.licensingMailto} className="link-accent">
              admin@qector.store
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              Contacter admin@qector.store
            </a>
            <CopyTextButton text={MEGA_LINKS.email} copiedLabel="Copié" />
            <Link to="/license" hrefLang="en" className="text-xs font-mono text-cyan-300 hover:underline px-2">
              English version
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="card-surface space-y-3 text-sm text-slate-300">
            <h2 className="text-xl font-bold text-slate-100">Modèle QECTOR Mega v{MEGA_VERSION}</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Le socle <code className="text-cyan-200">core</code> (35 classes, 83 fonctions) fonctionne localement sans clé. L’avis de droit d’auteur ne confère aucun droit d’utilisation. Demandez les conditions à l’auteur.</li>
              <li>Les 12 capacités commerciales et droits OEM/ABI C se déverrouillent hors ligne par jeton Ed25519 <code className="text-gold-300">QM4..</code> (<code className="text-cyan-200">~/.config/qector/license.key</code>).</li>
              <li>Aucune télémétrie, aucun serveur de licence, fonctionnement natif hors réseau (air-gapped).</li>
            </ul>
            <div className="flex flex-wrap gap-4 text-xs pt-2">
              <Link to="/fr/pricing" className="link-accent">Licences &amp; Capacités →</Link>
              <Link to="/fr/license-agreement" className="link-accent">Contrat de licence commerciale →</Link>
            </div>
          </div>

          <div className="card-surface border-gold-400/25 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-100">Archive QECTOR Decoder v3</h2>
              <span className="badge-legacy">Archive v3</span>
            </div>
            <p>
              Les anciennes versions <code className="text-slate-200">qector-decoder-v3</code> (1.0.x) demeurent régies
              par la licence{' '}
              <a
                href="https://polyformproject.org/licenses/noncommercial/1.0.0"
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                PolyForm Noncommercial 1.0.0
              </a>{' '}
              pour l’usage non commercial, et par le contrat Version 2026-11 pour les licences commerciales v3 existantes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
