import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CodeBlock from '../components/CodeBlock';
import {
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_PYTHON_RANGE_FR,
  MEGA_VERSION,
  MEGA_WHEELS_COUNT,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { Download, Mail } from 'lucide-react';

export default function DecoderFR() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Moteur QEC Rust/Python`}
        description="QECTOR Mega v5.0.0 : 65 classes, 83 fonctions, 12 capacités hors ligne, fidélité algébrique vérifiée (0/6,5 M), SparseBlossom, BP-OSD/LSD sans débordement, parité GPU f64 et ABI C."
        lang="fr"
        alternates={[
          { lang: 'en', href: 'https://qector.store/decoder/' },
          { lang: 'fr', href: 'https://qector.store/fr/decoder/' },
          { lang: 'x-default', href: 'https://qector.store/decoder/' },
        ]}
      />

      <section className="pt-14 pb-16 md:py-24 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">qector_mega v{MEGA_VERSION} · ~272 000 lignes de Rust</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text={`QECTOR Mega v${MEGA_VERSION}`} triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-8">
            Moteur propriétaire de correction d’erreurs quantiques pour Python ({MEGA_WHEELS_COUNT} roues précompilées,
            Python {MEGA_PYTHON_RANGE_FR}, aucune distribution source). Le noyau Rust impose{' '}
            <code className="font-mono text-cyan-200">H·c = s (mod 2)</code> par le système de types : 0 correction
            infidèle sur 6,5 millions de tirs.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              <Download size={16} aria-hidden="true" />
              Roues v{MEGA_VERSION} &amp; SHA256SUMS
            </a>
            <a href={MEGA_LINKS.licensingMailto} className="btn-gold text-sm">
              <Mail size={16} aria-hidden="true" />
              Licences commerciales
            </a>
            <Link to="/decoder" hrefLang="en" className="btn-outline text-sm">
              English technical page
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="card-surface">
              <h2 className="text-xl font-bold text-cyan-200 mb-2">Matching exact &amp; corrélé</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                <code className="text-cyan-200">SparseBlossomDecoder</code> égale PyMatching 2.4.0 sur 98/98 points de
                bruit de circuit (d&nbsp;=&nbsp;3–99) avec une accélération médiane de 1,58× (1,08–8,94×). Le matching corrélé
                réduit les échecs de 5,2× à 15,4× à p=0,5 %.
              </p>
            </div>
            <div className="card-surface">
              <h2 className="text-xl font-bold text-cyan-200 mb-2">qLDPC BP-OSD / BP-LSD sans débordement</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                12/12 victoires appariées contre <code className="text-cyan-200">ldpc 2.4.1</code> sur le code Gross
                [[144,12,12]] grâce à φ(x) = -ln tanh(x/2) tabulé, évitant le débordement binary64 de tanh.
              </p>
            </div>
            <div className="card-surface">
              <h2 className="text-xl font-bold text-cyan-200 mb-2">Parité GPU f64 (Tesla T4 r6)</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                <code className="text-cyan-200">CUDABpOsdDecoder</code> (f64, tables φ CPU) affiche 0/3,4 M tirs
                discordants face au CPU; <code className="text-cyan-200">CUDABatchDecoder</code> (Union-Find) est
                identique bit à bit au CPU (roues Linux complètes).
              </p>
            </div>
            <div className="card-surface">
              <h2 className="text-xl font-bold text-cyan-200 mb-2">Sortie souple, streaming &amp; ABI C</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                <code className="text-cyan-200">SoftOutputDecoder</code>, fenêtres glissantes{' '}
                <code className="text-cyan-200">StreamingDecoder</code>, adaptateurs Sinter (8 décodeurs) et Qiskit,
                serveur MCP natif (13 outils), gRPC et ABI C figée de 32 symboles.
              </p>
            </div>
          </div>

          <CodeBlock code={`pip install ${MEGA_INSTALL_SPEC}`} language="bash" filename="install.sh" />

          <div className="mt-8 card-surface text-sm text-slate-300 space-y-2">
            <div className="font-semibold text-slate-100">Documentation officielle Zenodo v{MEGA_VERSION}</div>
            <p>
              <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline mr-4">
                Livre blanc ({MEGA_ZENODO_RECORDS[0].doi})
              </a>
              <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline mr-4">
                Manuel utilisateur ({MEGA_ZENODO_RECORDS[2].doi})
              </a>
              <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                Rapport de tests 78 p. ({MEGA_ZENODO_RECORDS[1].doi})
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
