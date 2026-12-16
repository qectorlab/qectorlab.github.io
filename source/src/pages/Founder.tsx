import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { ExternalLink, Mail } from 'lucide-react';

export default function Founder() {
  return (
    <>
      <SEO
        title="Guillaume Lessard · Founder & Lead Engineer, QECTOR"
        description="Guillaume Lessard (ORCID 0009-0000-3465-3753), founder and lead engineer of QECTOR / iD01t Productions. Creator of QECTOR Mega v5.0.0 quantum error correction engine in Rust and Python."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/guillaume-lessard-224.webp 224w, /images/guillaume-lessard.webp 400w"
                sizes="(min-width: 640px) 256px, 224px"
              />
              <img
                src="/images/guillaume-lessard.jpg"
                alt="Guillaume Lessard, founder and lead engineer of QECTOR"
                width={400}
                height={400}
                fetchPriority="high"
                className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl object-cover border border-cyan-300/30 shadow-[0_20px_50px_rgba(2,6,23,0.9)]"
              />
            </picture>
          </div>
          <div className="md:col-span-8">
            <span className="eyebrow-pill mb-4">Founder &amp; Lead Engineer · Longueuil, Québec</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-slate-50">
              <NeuralReveal text="Guillaume Lessard" triggerOnView={false} />
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Founder of iD01t Productions (established 2012) and author of{' '}
              <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong>, a ~272,000-line Rust and Python
              quantum error correction decoding engine with type-enforced residual faithfulness, f64 GPU parity,
              overflow-free qLDPC BP-OSD/LSD, and offline Ed25519 licensing.
            </p>
            <div className="flex flex-wrap gap-2.5 text-xs font-mono">
              <a href={MEGA_LINKS.orcid} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-3.5 text-xs">
                ORCID 0009-0000-3465-3753 <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-3.5 text-xs">
                GitHub · qector-mega <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-3.5 text-xs">
                Bluesky <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-3.5 text-xs">
                LinkedIn <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan !py-2 !px-3.5 text-xs">
                <Mail size={13} aria-hidden="true" /> admin@qector.store
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Published QECTOR Mega v{MEGA_VERSION} Works (Zenodo)</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {MEGA_ZENODO_RECORDS.map((r) => (
                <li key={r.doi} className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-800/70 last:border-0">
                  <span>
                    <strong className="text-slate-100">{r.title}</strong> ({r.date}) · {r.scope}
                  </span>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-cyan-300 hover:underline shrink-0">
                    doi:{r.doi}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400">
              See all evidence, limits, and legacy v3 records on <Link to="/evidence" className="link-accent">/evidence/</Link>.
            </p>
          </div>

          <div className="card-surface">
            <h2 className="text-xl font-bold text-slate-100 mb-2">Book an Engineering or Licensing Call</h2>
            <p className="text-sm text-slate-400 mb-5">
              Speak directly with the author about QECTOR Mega v{MEGA_VERSION} evaluations, hardware integration, or C ABI OEM licensing.
            </p>
            <a href={MEGA_LINKS.callMailto} className="btn-outline">Request a call by email</a>
          </div>
        </div>
      </section>
    </>
  );
}
